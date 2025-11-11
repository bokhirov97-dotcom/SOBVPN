
import { Plan } from "../types";

// This is a mock service that simulates sending a notification to an admin.
// In a real application, this would make an HTTP request to your backend,
// which would then send a message via a service like Telegram.

export const sendPaymentNotification = async (username: string | null, plan: Plan): Promise<void> => {
  const message = `[TELEGRAM NOTIFICATION] Пользователь ${username || 'новый клиент'} запросил активацию плана "${plan.name}". Пожалуйста, подтвердите платеж.`;
  
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, 200); // Simulate network delay
  });
};
