
import { Plan } from './types';

export const SUBSCRIPTION_PLANS: Plan[] = [
  {
    id: 1,
    name: 'Пробный',
    durationDays: 7,
    price: 0,
    features: [
      '1 IP-адрес',
      '10 ГБ трафика',
      '1 устройство',
      'Сервер в Нидерландах',
      'Поддержка 24/7',
    ],
    dataLimitGb: 10,
  },
  {
    id: 2,
    name: 'Месяц',
    durationDays: 30,
    price: 100,
    pricePerMonth: 100,
    features: [
      '1 IP-адрес',
      'Безлимитный трафик',
      '5 устройств',
      'Сервер в Нидерландах',
      'Приоритетная поддержка',
    ],
    isPrimary: true,
    paymentLink: "https://pay.cloudtips.ru/p/e7fc05e5",
    dataLimitGb: -1, // -1 for unlimited
  },
  {
    id: 3,
    name: '3 Месяца',
    durationDays: 90,
    price: 250,
    pricePerMonth: 83,
    features: [
      '1 IP-адрес',
      'Безлимитный трафик',
      '5 устройств',
      'Сервер в Нидерландах',
      'Приоритетная поддержка',
    ],
    paymentLink: "https://pay.cloudtips.ru/p/564d88a1",
    dataLimitGb: -1, // -1 for unlimited
  },
];
