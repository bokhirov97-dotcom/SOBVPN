// This is a mock service that simulates a call to the Gemini API.
// In a real application, this would make an HTTP request.

export const getBranding = async (): Promise<{ name: string; slogan: string }> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        name: "SOB VPN",
        slogan: "Ваша цифровая крепость в Нидерландах. Быстро. Безопасно. Надежно."
      });
    }, 500); // Simulate network delay
  });
};