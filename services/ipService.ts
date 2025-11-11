
// This is a mock service to simulate checking if a user (by their IP, in theory)
// has already used the free trial. We use localStorage for this simulation.
// In a real application, this check would be done on the backend against a database.

const TRIAL_STORAGE_KEY = 'sob_vpn_trial_used';

/**
 * Checks if the user has already used the free trial.
 * @returns {Promise<boolean>} - True if the trial has been used, false otherwise.
 */
export const checkTrialUsage = async (): Promise<boolean> => {
  return new Promise(resolve => {
    setTimeout(() => {
      try {
        const trialUsed = window.localStorage.getItem(TRIAL_STORAGE_KEY);
        resolve(trialUsed === 'true');
      } catch (error) {
        console.error('Failed to read from localStorage', error);
        // Fail open: if we can't check, let them proceed.
        resolve(false);
      }
    }, 300); // Simulate a quick check
  });
};

/**
 * Marks the user as having used the free trial.
 */
export const markTrialAsUsed = async (): Promise<void> => {
  return new Promise(resolve => {
    setTimeout(() => {
      try {
        window.localStorage.setItem(TRIAL_STORAGE_KEY, 'true');
        console.log('User has been marked as having used the free trial.');
      } catch (error) {
        console.error('Failed to write to localStorage', error);
      }
      resolve();
    }, 100);
  });
};
