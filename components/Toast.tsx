
import React, { useState, useEffect } from 'react';
import { ToastType } from '../types';
import { SuccessIcon } from './icons/SuccessIcon';
import { ErrorIcon } from './icons/ErrorIcon';
import { InfoIcon } from './icons/InfoIcon';
import { XIcon } from './icons/XIcon';

interface ToastProps {
  message: string;
  type: ToastType;
  onRemove: () => void;
}

const icons = {
  success: <SuccessIcon className="h-6 w-6 text-green-400" />,
  error: <ErrorIcon className="h-6 w-6 text-red-400" />,
  info: <InfoIcon className="h-6 w-6 text-blue-400" />,
};

const Toast: React.FC<ToastProps> = ({ message, type, onRemove }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onRemove, 300); // Wait for exit animation
    }, 5000); // Auto-dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [onRemove]);

  const handleRemove = () => {
    setIsExiting(true);
    setTimeout(onRemove, 300);
  };

  const baseClasses = "max-w-sm w-full bg-slate-800/80 backdrop-blur-sm shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden transition-all duration-300 ease-in-out";
  const enterClasses = "transform ease-out translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2";
  const enterToClasses = "transform translate-y-0 opacity-100 sm:translate-x-0";
  const exitClasses = "transform ease-in opacity-0";

  const [animationClasses, setAnimationClasses] = useState(enterClasses);

  useEffect(() => {
    setAnimationClasses(enterToClasses);
  }, []);

  useEffect(() => {
    if (isExiting) {
      setAnimationClasses(exitClasses);
    }
  }, [isExiting]);

  return (
    <div className={`mt-4 ${baseClasses} ${animationClasses}`}>
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">{icons[type]}</div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-medium text-gray-100">{message}</p>
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              onClick={handleRemove}
              className="inline-flex text-gray-400 rounded-md hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500"
            >
              <span className="sr-only">Close</span>
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
