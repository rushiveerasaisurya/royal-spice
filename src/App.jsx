import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { RoyalLogo } from './components/Icons';
import { MenuBook } from './components/book/MenuBook';
import { fetchRoyalSpiceData } from './services/googleSheetsService';

function BookSkeleton() {
  return (
    <div className="container rs-container py-4">
      <div className="rs-skeleton-book mx-auto">
        <div className="rs-skeleton-box mb-3" style={{ height: '32px', width: '58%', margin: '0 auto' }} />
        <div className="rs-skeleton-box mb-4" style={{ height: '16px', width: '40%', margin: '0 auto' }} />
        <div className="d-flex flex-column gap-3">
          {[1, 2, 3, 4].map((index) => (
            <div key={index} className="rs-skeleton-card">
              <div className="flex-grow-1 d-flex flex-column gap-2 justify-content-center">
                <div className="d-flex justify-content-between gap-3">
                  <div className="rs-skeleton-box" style={{ height: '18px', width: '50%' }} />
                  <div className="rs-skeleton-box" style={{ height: '18px', width: '16%' }} />
                </div>
                <div className="rs-skeleton-box" style={{ height: '13px', width: '88%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [menuState, setMenuState] = useState({
    loading: true,
    restaurant: {
      name: 'ROYAL SPICE',
      tagline: 'Authentic Taste. Royal Flavours.',
      edition: 'The Royal Tasting Book',
      welcomeTitle: 'A Celebration of Royal Indian Spice',
      welcomeNote:
        'Slow-simmered gravies, aromatic aged basmati rice, and charcoal-kissed tandoor delicacies crafted fresh to order.',
      logo: '',
      address: '',
      phone: '',
      hours: '',
      mapsUrl: '',
      footerText: 'Thank you for dining with us!',
    },
    categories: [],
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadMenu() {
      const data = await fetchRoyalSpiceData();
      if (!isMounted) {
        return;
      }

      setMenuState({
        loading: false,
        restaurant: data.restaurant,
        categories: data.categories,
        error: data.error,
      });

      if (data.restaurant?.name) {
        document.title = `${data.restaurant.name} — Royal Menu Book`;
      }
    }

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="rs-page">
      {/* Compact Top Restaurant Masthead */}
      <header className="rs-top-masthead">
        <div className="container rs-chapter-container d-flex align-items-center justify-content-center gap-2">
          <RoyalLogo className="rs-masthead-logo" />
          <div className="text-start">
            <span className="rs-masthead-title d-block">{menuState.restaurant.name}</span>
            <span className="rs-masthead-tagline d-block">{menuState.restaurant.tagline}</span>
          </div>
        </div>
      </header>

      <main className="rs-book-main">
        {menuState.loading ? (
          <BookSkeleton />
        ) : (
          <MenuBook
            restaurant={menuState.restaurant}
            categories={menuState.categories}
          />
        )}
      </main>

      <Footer footerText={menuState.restaurant.footerText} />
    </div>
  );
}

export default App;
