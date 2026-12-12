import React from 'react';
import { ClockIcon, DirectionsIcon, LocationIcon, PhoneIcon } from '../Icons';

export function BookContactPage({ restaurant, pageNumber }) {
  const cleanPhoneHref = restaurant.phone
    ? `tel:${restaurant.phone.replace(/[^+\d]/g, '')}`
    : '';
  const formattedPage = String(pageNumber).padStart(2, '0');

  return (
    <div className="rs-paper-page rs-contact-page">
      <div className="rs-page-border">
        <div className="text-center flex-shrink-0">
          <div className="rs-page-eyebrow">Hospitality &amp; Directions</div>
          <h2 className="rs-page-heading mb-1">Visit &amp; Contact</h2>
          <div className="rs-ornament-divider rs-ornament-divider--compact mb-2" aria-hidden="true">
            <span className="rs-ornament-line" />
            <span className="rs-ornament-diamond" />
            <span className="rs-ornament-line" />
          </div>
        </div>

        <div className="rs-book-menu-scroll d-flex flex-column">
          <div className="rs-contact-rows">
            {restaurant.address && (
              <div className="rs-contact-row">
                <span className="rs-contact-icon" aria-hidden="true">
                  <LocationIcon />
                </span>
                <div>
                  <span className="rs-contact-label">Address</span>
                  <p className="rs-contact-value mb-0">{restaurant.address}</p>
                </div>
              </div>
            )}

            {restaurant.phone && (
              <div className="rs-contact-row">
                <span className="rs-contact-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <div>
                  <span className="rs-contact-label">Phone</span>
                  <a href={cleanPhoneHref} className="rs-contact-link">
                    {restaurant.phone}
                  </a>
                </div>
              </div>
            )}

            {restaurant.hours && (
              <div className="rs-contact-row">
                <span className="rs-contact-icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                <div>
                  <span className="rs-contact-label">Opening Hours</span>
                  <p className="rs-contact-value mb-0">{restaurant.hours}</p>
                </div>
              </div>
            )}
          </div>

          {restaurant.mapsUrl && (
            <div className="rs-maps-action">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rs-directions-btn"
              >
                <DirectionsIcon />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          )}

          <div className="rs-hospitality-note">
            <p className="mb-0">
              All dishes are freshly prepared to order. Kindly inform your host of your preferred
              spice level or any dietary requests.
            </p>
          </div>
        </div>

        <div className="rs-page-folio">
          <span>{restaurant.name}</span>
          <span>Page {formattedPage}</span>
        </div>
      </div>
    </div>
  );
}
