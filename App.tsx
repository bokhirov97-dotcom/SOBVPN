
import React, { useState, useEffect } from 'react';
import { Plan, MarzbanUser, ToastMessage, PendingPayment } from './types';
import { getBranding } from './services/brandingService';
import { login } from './services/authService';
import { createUser, addIpAddress, extendSubscription } from './services/marzbanService';
import { checkTrialUsage, markTrialAsUsed } from './services/ipService';
import { sendPaymentNotification } from './services/notificationService';
import Header from './components/Header';
import PricingPage from './components/PricingPage';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import ToastContainer from './components/ToastContainer';
import PaymentConfirmationPage from './components/PaymentConfirmationPage';

interface Branding {
  name: string;
  slogan: string;
}

interface UserSession {
  plan: Plan;
  marzbanUser: MarzbanUser;
}

const App: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const item = window.localStorage.getItem('userSession');
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Failed to parse session from localStorage', error);
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('isAuthenticated') === 'true';
    } catch (error) {
      console.error('Failed to read auth state from localStorage', error);
      return false;
    }
  });
  
  const [pendingPayment, setPendingPayment] = useState<PendingPayment | null>(() => {
    try {
      const item = window.localStorage.getItem('pendingPayment');
      return item ? JSON.parse(item) : null;
    } catch (error) {
      return null;
    }
  });

  const [isWaitingForAdminApproval, setIsWaitingForAdminApproval] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('isWaitingForAdminApproval') === 'true';
    } catch (error) {
      return false;
    }
  });


  const [branding, setBranding] = useState<Branding | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prevToasts => [...prevToasts, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };

  useEffect(() => {
    const fetchBranding = async () => {
      setIsLoading(true);
      const brandingData = await getBranding();
      setBranding(brandingData);
      setIsLoading(false);
    };
    fetchBranding();
  }, []);
  
  useEffect(() => {
    try {
      window.localStorage.setItem('isAuthenticated', String(isAuthenticated));
      if (session) {
        window.localStorage.setItem('userSession', JSON.stringify(session));
        // Clear pending payment once session is active/restored
        window.localStorage.removeItem('pendingPayment');
        window.localStorage.removeItem('isWaitingForAdminApproval');
      } else {
        window.localStorage.removeItem('userSession');
      }
      
      if (pendingPayment) {
        window.localStorage.setItem('pendingPayment', JSON.stringify(pendingPayment));
        window.localStorage.setItem('isWaitingForAdminApproval', String(isWaitingForAdminApproval));
      } else {
        window.localStorage.removeItem('pendingPayment');
        window.localStorage.removeItem('isWaitingForAdminApproval');
      }

    } catch (error) {
      console.error('Failed to write to localStorage', error);
    }
  }, [isAuthenticated, session, pendingPayment, isWaitingForAdminApproval]);


  const handleSubscribe = async (plan: Plan) => {
    // FREE TRIAL: Instant activation
    if (plan.price === 0) {
      // Check if user is trying to get the free trial again
      if (plan.id === 1) { // Assuming 'Пробный' plan has id: 1
        const hasUsedTrial = await checkTrialUsage();
        if (hasUsedTrial) {
          addToast('Вы уже использовали этот тариф, пожалуйста, выберите другой', 'error');
          return;
        }
      }

      setIsLoading(true);
      try {
        const marzbanUserData = await createUser(plan);
        setSession({ plan, marzbanUser: marzbanUserData });
        if (plan.id === 1) {
          await markTrialAsUsed();
        }
        addToast(`Подписка "${plan.name}" успешно оформлена!`, 'success');
      } catch (error) {
        console.error("Failed to create Marzban user:", error);
        addToast('Не удалось оформить подписку. Попробуйте позже.', 'error');
      } finally {
        setIsLoading(false);
      }
      return;
    }
    
    // PAID PLAN: Go to manual payment confirmation flow
    setPendingPayment({ plan, type: 'new' });
  };

  const handleRenewSubscription = () => {
    if (!session) return;
    // FIX: The 'plan' object should be retrieved from the 'session' state.
    setPendingPayment({ plan: session.plan, type: 'renewal' });
  };
  
  const handleConfirmPayment = async () => {
    if (!pendingPayment) return;

    setIsWaitingForAdminApproval(true);
    await sendPaymentNotification(session?.marzbanUser.username ?? null, pendingPayment.plan);
    addToast('Запрос отправлен администратору. Ожидайте подтверждения.', 'info');

    // Simulate admin checking and confirming after 8 seconds
    setTimeout(async () => {
      setIsLoading(true);
      try {
        if (pendingPayment.type === 'new') {
          const marzbanUserData = await createUser(pendingPayment.plan);
          setSession({ plan: pendingPayment.plan, marzbanUser: marzbanUserData });
          addToast(`Подписка "${pendingPayment.plan.name}" успешно активирована!`, 'success');
        } else if (pendingPayment.type === 'renewal' && session) {
          const updatedMarzbanUser = await extendSubscription(session.marzbanUser, pendingPayment.plan);
          setSession({ ...session, marzbanUser: updatedMarzbanUser });
          addToast(`Подписка "${pendingPayment.plan.name}" успешно продлена!`, 'success');
        } else if (pendingPayment.type === 'renewal' && !session) {
          addToast('Ошибка сессии для продления. Пожалуйста, войдите снова.', 'error');
          handleLogout(); // Log out to fix state
        }
        
        setPendingPayment(null);
        setIsWaitingForAdminApproval(false);
      } catch (e) {
        addToast('Произошла ошибка при активации подписки.', 'error');
        setIsWaitingForAdminApproval(false);
      } finally {
        setIsLoading(false);
      }
    }, 8000);
  };
  
  const handleCancelPayment = () => {
    setPendingPayment(null);
    setIsWaitingForAdminApproval(false);
  };


  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    const success = await login(email, password);
    if (success) {
      setIsAuthenticated(true);
      // The session should be loaded from localStorage by the useState initializer
      // if it exists for this "logged in" user.
      addToast('Вход выполнен успешно!', 'success');
      return true;
    }
    addToast('Неверный email или пароль. Попробуйте снова.', 'error');
    return false;
  };

  const handleLogout = () => {
    setSession(null);
    setPendingPayment(null);
    setIsWaitingForAdminApproval(false);
    setIsAuthenticated(false);
    addToast('Вы вышли из системы.', 'info');
  };
  
  const handleShowPricing = () => {
    setSession(null); // This will render the pricing page
  };

  const handleAddIp = async () => {
    if (!session) return;
    // In a real app, this would trigger a payment flow for 50₽
    addToast('Симуляция: Добавление нового IP...', 'info');
    const updatedMarzbanUser = await addIpAddress(session.marzbanUser);
    setSession(prev => prev ? { ...prev, marzbanUser: updatedMarzbanUser } : null);
    addToast('Новый IP-адрес успешно добавлен!', 'success');
  };


  if (isLoading && !branding) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
      return (
        <>
          <ToastContainer toasts={toasts} onRemove={removeToast} />
          <LoginPage appName={branding?.name ?? "SOB VPN"} onLogin={handleLogin} />
        </>
      );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100 font-sans">
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-700/[0.05]"></div>
      <Header appName={branding!.name} isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        {pendingPayment ? (
          <PaymentConfirmationPage
            pendingPayment={pendingPayment}
            isWaitingForApproval={isWaitingForAdminApproval}
            onConfirm={handleConfirmPayment}
            onCancel={handleCancelPayment}
          />
        ) : session ? (
          <Dashboard 
            userSession={session} 
            onShowPricing={handleShowPricing}
            onAddIp={handleAddIp}
            onRenew={handleRenewSubscription}
            addToast={addToast}
          />
        ) : (
          <PricingPage slogan={branding!.slogan} onSubscribe={handleSubscribe} />
        )}
      </main>
    </div>
  );
};

export default App;