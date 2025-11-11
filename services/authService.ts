// This is a mock service that simulates a login API call.
// It will approve any email/password combination.
// In a real application, this would make an HTTP request to your backend.

export const login = async (email: string, password: string): Promise<boolean> => {
  console.log(`Attempting login for email: ${email}`);
  return new Promise(resolve => {
    setTimeout(() => {
      // Simulate success for any credentials
      resolve(true);
    }, 1000); // Simulate network delay
  });
};
