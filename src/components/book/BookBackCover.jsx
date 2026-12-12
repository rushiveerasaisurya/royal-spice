import React from 'react';
import { RoyalLogo } from '../Icons';

export function BookInterludePage({ restaurant, pageNumber }) {
  const formattedPage = String(pageNumber).padStart(2, '0');

  return (
    <div className="rs-paper-page rs-interlude-page">
      <div className="rs-page-border justify-content-between">
        <div className="rs-page-eyebrow text-center">From Our Kitchen</div>

        <div className="text-center px-2 my-auto">
          <RoyalLogo className="rs-interlude-logo mb-3" />
          <blockquote className="rs-quote-text mb-3">
            “True royal flavour begins with whole spices roasted slowly over gentle heat and
            patience.”
          </blockquote>
          <div className="rs-ornament-divider rs-ornament-divider--compact mb-3" aria-hidden="true">
            <span className="rs-ornament-line" />
            <span className="rs-ornament-diamond" />
            <span className="rs-ornament-line" />
          </div>
          <p className="rs-interlude-sub mb-0">
            Every biryani handi and curry is finished fresh for your table.
          </p>
        </div>

        <div className="rs-page-folio">
          <span>{restaurant.name}</span>
          <span>Page {formattedPage}</span>
        </div>
      </div>
    </div>
  );
}

export function BookBackCover({ restaurant, onReturnToCover }) {
  return (
    <div className="rs-book-cover rs-book-backcover">
      <div className="rs-cover-inner-frame">
        <span className="rs-corner rs-corner-tl" aria-hidden="true" />
        <span className="rs-corner rs-corner-tr" aria-hidden="true" />
        <span className="rs-corner rs-corner-bl" aria-hidden="true" />
        <span className="rs-corner rs-corner-br" aria-hidden="true" />

        <div className="rs-cover-content">
          <RoyalLogo className="rs-cover-emblem rs-backcover-emblem" />
          <h2 className="rs-backcover-thanks">
            {restaurant.footerText || 'Thank you for dining with us!'}
          </h2>
          <div className="rs-cover-divider" aria-hidden="true">
            <span className="rs-cover-line" />
            <span className="rs-cover-diamond" />
            <span className="rs-cover-line" />
          </div>
          <p className="rs-cover-tagline mb-1">{restaurant.name}</p>
          {restaurant.hours && <p className="rs-backcover-meta mb-3">{restaurant.hours}</p>}

          <button
            type="button"
            className="rs-open-book-cta rs-backcover-btn"
            onClick={onReturnToCover}
          >
            <span aria-hidden="true">↺</span>
            <span>Return to Cover</span>
          </button>
        </div>
      </div>
    </div>
  );
}
