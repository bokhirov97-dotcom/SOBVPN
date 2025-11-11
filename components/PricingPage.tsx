
import React from 'react';
import { Plan } from '../types';
import { SUBSCRIPTION_PLANS } from '../constants';
import PricingCard from './PricingCard';

interface PricingPageProps {
  slogan: string;
  onSubscribe: (plan: Plan) => void;
}

const PricingPage: React.FC<PricingPageProps> = ({ slogan, onSubscribe }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Выберите свой план
        </h2>
        <p className="mt-4 text-lg text-gray-400">
          {slogan}
        </p>
      </div>
      <div className="mt-12 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} onSelect={() => onSubscribe(plan)} />
        ))}
      </div>
    </div>
  );
};

export default PricingPage;
   