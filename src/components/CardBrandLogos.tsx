import React from 'react';
import { CardNetwork } from '../types';

interface CardBrandLogoProps {
  type: CardNetwork;
  className?: string;
}

export function CardBrandLogo({ type, className = 'h-7 w-auto' }: CardBrandLogoProps) {
  if (type === 'visa') {
    return (
      <svg
        viewBox="0 0 120 40"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Visa"
      >
        <rect x="1" y="1" width="118" height="38" rx="6" fill="#1434CB" />
        <path
          d="M47.8 29.5H41.4L45.4 10.5H51.8L47.8 29.5ZM74.6 11C73.3 10.5 71.3 10 68.8 10C62.5 10 58 13.3 58 18C58 21.5 61.1 23.4 63.5 24.6C65.9 25.8 66.7 26.6 66.7 27.6C66.7 29.2 64.7 29.9 62.9 29.9C60.4 29.9 59 29.5 56.9 28.6L56 28.2L55.1 33.7C56.7 34.4 59.5 35 62.5 35C69.2 35 73.6 31.7 73.7 26.7C73.7 23.9 72 21.8 68.3 20.1C66.1 19 64.7 18.2 64.7 17C64.7 15.9 66 14.8 68.7 14.8C70.9 14.8 72.5 15.3 73.7 15.8L74.3 16.1L74.6 11ZM91.4 10.5H86.4C84.8 10.5 83.7 11 83 12.6L73.3 29.5H80L81.3 25.8H89.5L90.3 29.5H96.2L91.4 10.5ZM83.2 21.1C83.7 19.7 85.8 14.2 85.8 14.2C85.8 14.2 86.3 12.8 86.7 11.9L87.1 14L88.6 21.1H83.2ZM36.7 10.5L30.4 23.5L29.7 20C28.5 16 24.9 11.7 20.8 9.6L26.6 29.5H33.4L43.5 10.5H36.7Z"
          fill="#FFFFFF"
        />
        <path
          d="M24.2 10.5H13.8L13.7 11C21.8 13.1 27.2 18.1 29.4 24.1L27.1 12.6C26.7 11 25.6 10.5 24.2 10.5Z"
          fill="#F7B600"
        />
      </svg>
    );
  }

  if (type === 'mastercard') {
    return (
      <svg
        viewBox="0 0 120 40"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Mastercard"
      >
        <rect x="1" y="1" width="118" height="38" rx="6" fill="#171422" stroke="#362A52" strokeWidth="1.2" />
        <circle cx="48" cy="20" r="11" fill="#EB001B" />
        <circle cx="72" cy="20" r="11" fill="#F79E1B" />
        <path
          d="M60 11.3C62.7 13.4 64.5 16.5 64.5 20C64.5 23.5 62.7 26.6 60 28.7C57.3 26.6 55.5 23.5 55.5 20C55.5 16.5 57.3 13.4 60 11.3Z"
          fill="#FF5F00"
        />
      </svg>
    );
  }

  if (type === 'amex') {
    return (
      <svg
        viewBox="0 0 120 40"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="American Express"
      >
        <rect x="1" y="1" width="118" height="38" rx="6" fill="#006FCF" />
        <text
          x="60"
          y="18.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
          letterSpacing="0.8"
        >
          AMERICAN
        </text>
        <text
          x="60"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
          letterSpacing="0.8"
        >
          EXPRESS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Discover"
    >
      <rect x="1" y="1" width="118" height="38" rx="6" fill="#161421" stroke="#362A52" strokeWidth="1.2" />
      <text
        x="16"
        y="24"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="1.2"
      >
        DISCOVER
      </text>
      <circle cx="95" cy="20" r="8" fill="#FF6000" />
      <path d="M84 37C95 37 107 32 118 22V37H84Z" fill="#FF6000" opacity="0.9" />
    </svg>
  );
}
