import React, { useState } from 'react';
import { RoyalLogo } from '../Icons';

export function BookCover({ restaurant, onOpenBook }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showCustomLogo = Boolean(restaurant.logo) && !logoFailed;

  return (
    <div
      className="rs-book-cover"
      onClick={onOpenBook}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenBook();
        }
      }}
      aria-label="Open Royal Spice Menu Book"
    >
      <div className="rs-cover-inner-frame">
        <span className="rs-corner rs-corner-tl" aria-hidden="true" />
        <span className="rs-corner rs-corner-tr" aria-hidden="true" />
        <span className="rs-corner rs-corner-bl" aria-hidden="true" />
        <span className="rs-corner rs-corner-br" aria-hidden="true" />

        <div className="rs-cover-content">
          <span className="rs-cover-edition">{restaurant.edition || 'The Royal Tasting Book'}</span>

          <div className="rs-cover-emblem-wrap">
            {showCustomLogo ? (
              <img
                src={restaurant.logo}
                alt={`${restaurant.name} logo`}
                className="rs-cover-custom-logo"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <RoyalLogo className="rs-cover-emblem" />
            )}
          </div>

          <h1 className="rs-cover-title">{restaurant.name}</h1>
          <p className="rs-cover-tagline">{restaurant.tagline}</p>

          <div className="rs-cover-divider" aria-hidden="true">
            <span className="rs-cover-line" />
            <span className="rs-cover-diamond" />
            <span className="rs-cover-line" />
          </div>

          <p className="rs-cover-subtitle">Authentic Non-Vegetarian Indian Kitchen</p>

          <span className="rs-open-book-cta">
            <span>Open Menu</span>
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </div>
  );
}
