
import React from 'react';
import { PendingPayment } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { WalletIcon } from './icons/WalletIcon';

interface PaymentConfirmationPageProps {
  pendingPayment: PendingPayment;
  isWaitingForApproval: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const PaymentConfirmationPage: React.FC<PaymentConfirmationPageProps> = ({
  pendingPayment,
  isWaitingForApproval,
  onConfirm,
  onCancel,
}) => {
  const { plan } = pendingPayment;

  if (isWaitingForApproval) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 lg:p-12 shadow-2xl">
          <ClockIcon className="h-16 w-16 text-blue-500 mx-auto animate-pulse" />
          <h2 className="text-3xl font-bold text-white mt-6">Подтверждение платежа</h2>
          <p className="text-gray-400 mt-4">
            Ваш платеж проверяется администратором. Это может занять некоторое время.
            Вы можете безопасно закрыть эту страницу, подписка активируется автоматически после подтверждения.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12">
       <h2 className="text-center text-3xl md:text-4xl font-bold mb-8 text-white tracking-tight">Подтверждение оплаты</h2>
       <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl space-y-6">
        <div>
          <p className="text-sm text-gray-400">Тарифный план</p>
          <p className="text-xl font-semibold text-white">{plan.name} ({plan.durationDays} дней)</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Сумма к оплате</p>
          <p className="text-3xl font-bold text-blue-400">{plan.price}₽</p>
        </div>
        <div className="border-t border-slate-700 pt-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-3"><WalletIcon className="w-6 h-6 text-green-400" />Реквизиты для оплаты</h3>
          <div className="mt-4 bg-slate-900 border border-slate-600 rounded-lg p-4 space-y-2">
              <p className="text-gray-300">Пожалуйста, переведите точную сумму по указанной ссылке.</p>
              <p className="text-sm text-gray-400">CloudTips (ссылка для оплаты):</p>
              <p className="font-mono text-cyan-300 break-all">{plan.paymentLink ?? 'Ссылка не указана'}</p>
              <p className="text-sm text-gray-400 mt-2">В комментарии к платежу <span className="font-bold text-yellow-400">ничего не указывайте</span>.</p>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-6 space-y-4">
            <button
              onClick={onConfirm}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500 transition-colors"
            >
              Я оплатил
            </button>
            <button
                onClick={onCancel}
                className="w-full flex justify-center py-2 px-4 border border-slate-600 rounded-md shadow-sm text-sm font-medium text-gray-300 bg-slate-700/50 hover:bg-slate-700 transition-colors"
            >
                Отменить
            </button>
        </div>
       </div>
    </div>
  );
};

export default PaymentConfirmationPage;
