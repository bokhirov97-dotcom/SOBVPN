
import React from 'react';
import { Plan } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface PricingCardProps {
  plan: Plan;
  onSelect: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, onSelect }) => {
  const cardBaseClasses = "relative flex flex-col rounded-2xl p-8 transition-transform transform hover:scale-105 group";
  const cardBgClasses = plan.isPrimary
    ? 'bg-slate-900'
    : 'bg-slate-800/50 backdrop-blur-sm';

  return (
    <div className={`${cardBaseClasses} ${cardBgClasses}`}>
       {plan.isPrimary && (
        <>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <div className="absolute inset-0 rounded-2xl border border-transparent [background:linear-gradient(120deg,theme(colors.slate.900),theme(colors.slate.900))_padding-box,linear-gradient(120deg,theme(colors.blue.500),theme(colors.cyan.400))_border-box]"></div>
        </>
      )}
       {!plan.isPrimary && (
         <div className="absolute inset-0 rounded-2xl border border-slate-700 group-hover:border-slate-500 transition-colors"></div>
       )}

      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
        {plan.isPrimary && (
          <p className="mt-1 text-sm font-medium text-blue-400">Самый популярный</p>
        )}
        <div className="mt-4 flex items-baseline text-white">
          {plan.price === 0 ? (
            <span className="text-5xl font-extrabold tracking-tight">Бесплатно</span>
          ) : (
            <>
              <span className="text-5xl font-extrabold tracking-tight">{plan.price}₽</span>
              {plan.pricePerMonth && <span className="ml-2 text-xl font-semibold text-gray-400">/ {plan.pricePerMonth}₽ в мес.</span>}
            </>
          )}
        </div>
        <p className="mt-1 text-gray-400">{plan.durationDays} дней доступа</p>
        
        <ul role="list" className="mt-8 space-y-4 flex-grow">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckIcon className="h-6 w-6 text-cyan-400 flex-shrink-0" />
              <span className="ml-3 text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
        
        <button
          onClick={onSelect}
          className="relative mt-10 block w-full rounded-md px-6 py-3 text-center font-semibold text-white shadow-md transition-colors bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600"
        >
          {plan.price === 0 ? 'Попробовать бесплатно' : 'Выбрать план'}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
