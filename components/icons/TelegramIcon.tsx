import React from 'react';

export const TelegramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    {...props}
  >
    <path fill="#229ED9" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.625 6.875L15 15.625c-.125.5-.438.625-.813.375l-3.5-2.563-1.688 1.625c-.188.188-.313.313-.625.313l.25-1.75 3.125-2.813c.188-.125-.063-.188-.313 0l-3.875 2.438-1.75.563c-.5 0-.5-.25-.125-.375l6.5-2.5c.438-.125.813.125.688.625z" />
  </svg>
);
