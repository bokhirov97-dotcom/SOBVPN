
import { Plan, MarzbanUser } from '../types';
import { v4 as uuidv4 } from 'uuid'; // A simple way to generate unique IDs

// This is a mock service that simulates calls to a Marzban panel API.
// In a real application, this would make HTTP requests to your backend,
// which in turn would communicate with the Marzban API.

// A simple polyfill for uuid if it's not available.
const generateUUID = (): string => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    // Fallback for environments without crypto.randomUUID
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}


export const createUser = async (plan: Plan): Promise<MarzbanUser> => {
  console.log(`Simulating Marzban user creation for plan: ${plan.name}`);

  return new Promise(resolve => {
    setTimeout(() => {
      const username = `user_${Math.random().toString(36).substring(2, 9)}`;
      const uniqueId = generateUUID();
      
      const subscriptionUrl = `vless://${uniqueId}@your.server.com:443?security=reality&sni=example.com#${encodeURIComponent(plan.name)}-${username}`;
      
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + plan.durationDays);

      const newUser: MarzbanUser = {
        username,
        subscriptionUrl,
        dataUsedGb: 0, // New user starts with 0 data used
        expiresAt: expiresAt.toISOString(),
        ips: ['185.105.237.10'], // Start with one default IP
      };
      
      console.log('Simulated Marzban user:', newUser);
      resolve(newUser);
    }, 1200); // Simulate network and processing delay
  });
};

export const addIpAddress = async (currentUser: MarzbanUser): Promise<MarzbanUser> => {
  console.log(`Simulating adding an IP for user: ${currentUser.username}`);

  return new Promise(resolve => {
      setTimeout(() => {
          // Generate a fake but realistic-looking IP in the same subnet
          const ipPrefix = currentUser.ips[0].substring(0, currentUser.ips[0].lastIndexOf('.'));
          const newIpSuffix = Math.floor(Math.random() * 254) + 1;
          const newIp = `${ipPrefix}.${newIpSuffix}`;
          
          // Avoid adding a duplicate IP
          if (currentUser.ips.includes(newIp)) {
              return addIpAddress(currentUser).then(resolve);
          }

          const updatedUser: MarzbanUser = {
              ...currentUser,
              ips: [...currentUser.ips, newIp],
          };

          console.log(`Added new IP. User is now:`, updatedUser);
          resolve(updatedUser);
      }, 500); // Simulate network delay
  });
};

export const extendSubscription = async (currentUser: MarzbanUser, plan: Plan): Promise<MarzbanUser> => {
    console.log(`Simulating subscription extension for user: ${currentUser.username} with plan: ${plan.name}`);

    return new Promise(resolve => {
        setTimeout(() => {
            const currentExpiry = new Date(currentUser.expiresAt);
            // If subscription has expired, renew from today. Otherwise, extend from expiry date.
            const renewalBaseDate = currentExpiry > new Date() ? currentExpiry : new Date();
            
            renewalBaseDate.setDate(renewalBaseDate.getDate() + plan.durationDays);

            const updatedUser: MarzbanUser = {
                ...currentUser,
                expiresAt: renewalBaseDate.toISOString(),
            };

            console.log(`Subscription extended. User is now:`, updatedUser);
            resolve(updatedUser);
        }, 800); // Simulate network delay
    });
};
