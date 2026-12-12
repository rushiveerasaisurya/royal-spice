import React from 'react';
import { MenuItemCard } from '../MenuItemCard';

export function BookMenuPage({ category, chapterLabel, pageNumber, restaurantName }) {
  const formattedPage = String(pageNumber).padStart(2, '0');

  return (
    <div className="rs-paper-page rs-menu-page">
      <div className="rs-page-border">
        <div className="rs-menu-page-head">
          <div className="rs-page-eyebrow">{chapterLabel}</div>
          <div className="rs-category-header mb-0">
            <h2 className="rs-category-title mb-0">{category.name}</h2>
            <span className="rs-category-line" aria-hidden="true" />
            <span className="rs-category-count">
              {category.items.length} {category.items.length === 1 ? 'dish' : 'dishes'}
            </span>
          </div>
        </div>

        <div className="rs-book-menu-scroll">
          <div className="rs-menu-list">
            {category.items.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="rs-page-folio">
          <span>{restaurantName}</span>
          <span>Page {formattedPage}</span>
        </div>
      </div>
    </div>
  );
}
