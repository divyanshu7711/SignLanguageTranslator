import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white shadow-md rounded-xl p-6 dark:bg-dark-card dark:text-dark-text ${className}`}>
      {children}
    </div>
  );
};

export default Card;