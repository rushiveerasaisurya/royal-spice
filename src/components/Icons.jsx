import React from 'react';

export function RoyalLogo({ className = '' }) {
  return (
    <svg
      className={className}
      width="58"
      height="58"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#681A21" stroke="#C5A15A" strokeWidth="2" />
      <circle cx="32" cy="32" r="24.5" stroke="#C5A15A" strokeWidth="0.9" strokeOpacity="0.6" />
      <path
        d="M18.5 39L21.5 23.5L28.5 30.5L32 19.5L35.5 30.5L42.5 23.5L45.5 39H18.5Z"
        fill="#C5A15A"
      />
      <circle cx="21.5" cy="21" r="1.6" fill="#FFF9F3" />
      <circle cx="32" cy="17" r="1.9" fill="#FFF9F3" />
      <circle cx="42.5" cy="21" r="1.6" fill="#FFF9F3" />
      <rect x="19.5" y="41.5" width="25" height="2.6" rx="1.3" fill="#FFF9F3" />
    </svg>
  );
}

export function NonVegIcon({ isNonVeg = true }) {
  return (
    <span
      className={`rs-diet-badge ${isNonVeg ? 'is-nonveg' : 'is-veg'}`}
      title={isNonVeg ? 'Non-Vegetarian' : 'Vegetarian'}
      aria-label={isNonVeg ? 'Non-Vegetarian' : 'Vegetarian'}
    >
      <span className="rs-diet-dot" />
    </span>
  );
}

export function LocationIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function DirectionsIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2 2 12l10 10 10-10L12 2Z" />
      <path d="M9 15v-3a1 1 0 0 1 1-1h5" />
      <path d="m13 8 3 3-3 3" />
    </svg>
  );
}
