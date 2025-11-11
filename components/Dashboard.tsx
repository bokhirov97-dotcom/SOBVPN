
import React, { useState } from 'react';
import { Plan, MarzbanUser } from '../types';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { QrCodeIcon } from './icons/QrCodeIcon';
import { DataUsageIcon } from './icons/DataUsageIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { RenewIcon } from './icons/RenewIcon';
import { UpgradeIcon } from './icons/UpgradeIcon';
import { IpAddressIcon } from './icons/IpAddressIcon';
import { PlusIcon } from './icons/PlusIcon';

interface DashboardProps {
  userSession: {
    plan: Plan;
    marzbanUser: MarzbanUser;
  };
  onShowPricing: () => void;
  onAddIp: () => void;
  onRenew: () => void;
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userSession, onShowPricing, onAddIp, onRenew, addToast }) => {
  const { plan, marzbanUser } = userSession;

  const handleCopy = () => {
    navigator.clipboard.writeText(marzbanUser.subscriptionUrl);
    addToast('Ссылка скопирована в буфер обмена!', 'success');
  };

  const getExpiryDate = (): string => {
    return new Date(marzbanUser.expiresAt).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const dataLimit = plan.dataLimitGb === -1 ? Infinity : plan.dataLimitGb;
  const dataUsed = marzbanUser.dataUsedGb;
  const usagePercentage = dataLimit === Infinity ? 0 : (dataUsed / dataLimit) * 100;
  const circumference = 2 * Math.PI * 45; // 2 * pi * radius
  const strokeDashoffset = circumference - (usagePercentage / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto">
       <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white tracking-tight">Личный кабинет</h2>
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 lg:p-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between">
                    <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 flex items-center justify-center">
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                                <circle className="text-slate-700" strokeWidth="6" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                                <circle className="text-green-500" strokeWidth="6" strokeDasharray="282.74" strokeDashoffset="0" strokeLinecap="round" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out' }} />
                            </svg>
                             <span className="text-lg font-bold text-green-400 z-10">Активна</span>
                        </div>
                        <div>
                             <h3 className="text-xl font-semibold text-white">Текущий план: {plan.name}</h3>
                             <p className="text-sm text-slate-400">Ваше соединение защищено</p>
                        </div>
                    </div>
                     <p className="text-sm text-slate-400 mt-4 sm:mt-0">Пользователь: <span className="font-medium text-slate-300">{marzbanUser.username}</span></p>
                </div>

                <div className="mt-8 border-t border-slate-700 pt-6">
                    <h4 className="text-lg font-semibold text-white mb-4">Данные для подключения</h4>
                    <div className="flex flex-col md:flex-row items-center gap-6">
                         <div className="flex-shrink-0 p-2 bg-white rounded-lg shadow-lg">
                            <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=128x128&data=${encodeURIComponent(marzbanUser.subscriptionUrl)}`}
                                alt="QR Code"
                                className="w-28 h-28"
                            />
                        </div>
                        <div className="flex-grow w-full">
                            <label htmlFor="sub-link" className="text-xs font-medium text-gray-400">Ссылка на подписку</label>
                            <div className="relative mt-1">
                                <input id="sub-link" type="text" readOnly value={marzbanUser.subscriptionUrl} className="w-full bg-slate-900 border border-slate-600 rounded-md py-2.5 px-3 text-gray-300 pr-12 truncate focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                                <button onClick={handleCopy} className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-white transition-colors" aria-label="Скопировать ссылку">
                                    <ClipboardIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 lg:p-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <IpAddressIcon className="w-8 h-8 text-purple-400" />
                        <h3 className="text-xl font-semibold text-white">Ваши IP-адреса</h3>
                    </div>
                    <button onClick={onAddIp} className="flex items-center gap-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                        <PlusIcon className="w-4 h-4" />
                        <span>+1 IP адрес <span className="hidden sm:inline">(50₽)</span></span>
                    </button>
                </div>
                 <ul className="mt-6 space-y-3">
                    {marzbanUser.ips.map((ip, index) => (
                         <li key={index} className="flex items-center justify-between bg-slate-900/50 p-3 rounded-md border border-slate-700">
                             <span className="font-mono text-gray-300">{ip}</span>
                             <span className="text-xs font-medium text-cyan-400 bg-cyan-900/50 px-2 py-1 rounded-full">Нидерланды</span>
                         </li>
                    ))}
                 </ul>
            </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 lg:p-8">
                <h3 className="text-xl font-semibold text-white mb-6">Статистика</h3>
                <div className="flex flex-col items-center">
                    <div className="relative w-40 h-40">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle className="text-slate-700" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                            <circle
                                className="text-blue-500"
                                strokeWidth="8"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="45" cx="50" cy="50"
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-white">{dataUsed.toFixed(1)} ГБ</span>
                            <span className="text-sm text-slate-400">из {dataLimit === Infinity ? '∞' : `${dataLimit} ГБ`}</span>
                        </div>
                    </div>
                </div>
                <div className="mt-6 border-t border-slate-700 pt-6 flex items-start">
                     <CalendarIcon className="w-7 h-7 text-cyan-400 mr-4 flex-shrink-0" />
                     <div>
                         <p className="text-sm text-slate-400">Подписка истекает</p>
                         <p className="text-lg font-semibold text-white mt-1">{getExpiryDate()}</p>
                     </div>
                </div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 lg:p-8">
                <h3 className="text-xl font-semibold text-white mb-6">Управление подпиской</h3>
                <div className="space-y-4">
                     <button onClick={onRenew} disabled={plan.price === 0} className={`w-full flex items-center justify-center gap-3 text-center py-3 px-4 border border-transparent rounded-md shadow-sm font-semibold text-white transition-colors ${plan.price === 0 ? 'bg-green-800 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}>
                        <RenewIcon className="w-5 h-5" />
                        Продлить подписку
                     </button>
                     <button onClick={onShowPricing} className="w-full flex items-center justify-center gap-3 text-center py-3 px-4 border border-slate-600 rounded-md shadow-sm font-semibold text-gray-300 bg-slate-700/50 hover:bg-slate-700 transition-colors">
                         <UpgradeIcon className="w-5 h-5" />
                         Сменить тариф
                     </button>
                </div>
            </div>
        </div>
       </div>
    </div>
  );
};

export default Dashboard;
