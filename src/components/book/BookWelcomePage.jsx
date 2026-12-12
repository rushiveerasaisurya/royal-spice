import React from 'react';
import { toRoman } from '../../utils/bookPages';

export function BookWelcomePage({ restaurant, categories, onJumpToPage }) {
  return (
    <div className="rs-paper-page rs-welcome-page">
      <div className="rs-page-border">
        <div className="rs-page-eyebrow text-center">Chef’s Foreword</div>
        <h2 className="rs-page-heading text-center mb-1">
          {restaurant.welcomeTitle || 'A Celebration of Royal Indian Spice'}
        </h2>

        <div className="rs-ornament-divider rs-ornament-divider--compact mb-2" aria-hidden="true">
          <span className="rs-ornament-line" />
          <span className="rs-ornament-diamond" />
          <span className="rs-ornament-line" />
        </div>

        <div className="rs-book-menu-scroll">
          <p className="rs-welcome-note text-center">
            {restaurant.welcomeNote ||
              'Slow-simmered gravies, aromatic aged basmati rice, and charcoal-kissed tandoor delicacies crafted fresh to order.'}
          </p>

          <div className="rs-hallmarks">
            <div className="rs-hallmark-pill">Fresh Ground Spices</div>
            <div className="rs-hallmark-pill">Charcoal Tandoor</div>
            <div className="rs-hallmark-pill">Dum Cooking</div>
          </div>

          <div className="rs-toc-block">
            <div className="rs-toc-header">
              <span>Inside This Menu</span>
            </div>

            <div className="rs-toc-list">
              {categories.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  className="rs-toc-row"
                  onClick={() => onJumpToPage(`cat-${cat.id}`)}
                >
                  <span className="rs-toc-chapter">{toRoman(idx)}.</span>
                  <span className="rs-toc-title">{cat.name}</span>
                  <span className="rs-toc-dots" aria-hidden="true" />
                  <span className="rs-toc-meta">
                    {cat.items.length} {cat.items.length === 1 ? 'dish' : 'dishes'}
                  </span>
                </button>
              ))}

              <button
                type="button"
                className="rs-toc-row"
                onClick={() => onJumpToPage('contact')}
              >
                <span className="rs-toc-chapter">{toRoman(categories.length)}.</span>
                <span className="rs-toc-title">Visit &amp; Contact</span>
                <span className="rs-toc-dots" aria-hidden="true" />
                <span className="rs-toc-meta">Info</span>
              </button>
            </div>
          </div>
        </div>

        <div className="rs-page-folio">
          <span>{restaurant.name}</span>
          <span>Page 01</span>
        </div>
      </div>
    </div>
  );
}
