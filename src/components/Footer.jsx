import React from 'react';

export function Footer({ footerText }) {
  return (
    <footer className="rs-footer text-center">
      <div className="container rs-container">
        <p className="rs-footer-message mb-0">
          {footerText || 'Thank you for dining with us!'}
        </p>
      </div>
    </footer>
  );
}
