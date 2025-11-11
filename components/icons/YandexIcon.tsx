import React from 'react';

export const YandexIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        {...props}
    >
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM9.5 16.5H7V7.5h2.5l3 5.25V7.5h2.5v9H12.5l-3-5.25v5.25z" clipRule="evenodd" fill="#FC3F1D" />
    </svg>
);
