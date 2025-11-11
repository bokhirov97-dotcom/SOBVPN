
import React, { useState } from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { GoogleIcon } from './icons/GoogleIcon';
import { YandexIcon } from './icons/YandexIcon';
import { TelegramIcon } from './icons/TelegramIcon';
import { ToastMessage } from '../types';

interface LoginPageProps {
    appName: string;
    onLogin: (email: string, password: string) => Promise<boolean>;
}

const LoginPage: React.FC<LoginPageProps> = ({ appName, onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    // The error state is now handled by the parent's toast system

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // The onLogin function now handles showing the error toast
        await onLogin(email, password);
        setIsLoading(false);
    };

    const handleSocialLogin = (provider: 'google' | 'yandex' | 'telegram') => {
        // Placeholder for real OAuth flow
        console.log(`Login with ${provider} clicked. Real implementation required.`);
        // This should also use the toast system in a real app
        alert(`Вход через ${provider} пока не настроен.`);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
             <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-700/[0.05]"></div>
            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <ShieldCheckIcon className="h-12 w-12 text-blue-500 mx-auto" />
                    <h1 className="text-3xl mt-4 font-bold tracking-tight text-white">{appName}</h1>
                    <p className="text-gray-400 mt-2">Вход в личный кабинет</p>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                                Email
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder-gray-500 transition-colors"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                                Пароль
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder-gray-500 transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                        
                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all group relative"
                            >
                                {isLoading ? (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : 'Войти'}
                            </button>
                        </div>
                    </form>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-slate-600" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-slate-800 text-gray-400">или</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                        <button onClick={() => handleSocialLogin('google')} className="w-full inline-flex items-center justify-center py-2.5 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700/50 text-sm font-medium text-gray-300 hover:bg-slate-700 transition-colors">
                            <GoogleIcon className="h-5 w-5 mr-3" />
                            Войти через Google
                        </button>
                         <button onClick={() => handleSocialLogin('yandex')} className="w-full inline-flex items-center justify-center py-2.5 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700/50 text-sm font-medium text-gray-300 hover:bg-slate-700 transition-colors">
                            <YandexIcon className="h-5 w-5 mr-3" />
                            Войти через Яндекс
                        </button>
                        <button onClick={() => handleSocialLogin('telegram')} className="w-full inline-flex items-center justify-center py-2.5 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700/50 text-sm font-medium text-gray-300 hover:bg-slate-700 transition-colors">
                            <TelegramIcon className="h-5 w-5 mr-3" />
                            Войти через Telegram
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default LoginPage;
