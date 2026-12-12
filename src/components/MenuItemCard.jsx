import React from 'react';
import { NonVegIcon } from './Icons';

function formatPriceInr(amount) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function MenuItemCard({ item }) {
  return (
    <article
      className={`rs-food-card ${!item.isAvailable ? 'is-unavailable' : ''}`}
      aria-label={item.name}
    >
      <div className="rs-food-body">
        <div className="rs-food-top">
          <div className="rs-food-title-group">
            <NonVegIcon isNonVeg={item.isNonVeg} />
            <h3 className="rs-food-name mb-0">{item.name}</h3>
          </div>
          <span className="rs-food-leader" aria-hidden="true" />
          <span className="rs-food-price">₹{formatPriceInr(item.price)}</span>
        </div>

        {item.description && (
          <p className="rs-food-desc">{item.description}</p>
        )}

        <div className="rs-food-meta">
          <span
            className={`rs-availability-badge ${
              item.isAvailable ? 'is-available' : 'is-sold-out'
            }`}
          >
            <span className="rs-status-dot" aria-hidden="true" />
            {item.isAvailable ? 'Available' : 'Currently Unavailable'}
          </span>
        </div>
      </div>
    </article>
  );
}
