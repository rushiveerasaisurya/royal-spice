import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildBookStructure } from '../../utils/bookPages';
import { BookBackCover, BookInterludePage } from './BookBackCover';
import { BookContactPage } from './BookContactPage';
import { BookCover } from './BookCover';
import { BookMenuPage } from './BookMenuPage';
import { BookWelcomePage } from './BookWelcomePage';

function BookPageContent({ page, restaurantName, onOpenBook, onJumpToPage, onReturnToCover }) {
  if (!page) {
    return null;
  }

  switch (page.type) {
    case 'cover':
      return <BookCover restaurant={page.restaurant} onOpenBook={onOpenBook} />;
    case 'welcome':
      return (
        <BookWelcomePage
          restaurant={page.restaurant}
          categories={page.categories}
          onJumpToPage={onJumpToPage}
        />
      );
    case 'category':
      return (
        <BookMenuPage
          category={page.category}
          chapterLabel={page.chapterLabel}
          pageNumber={page.pageNumber}
          restaurantName={restaurantName}
        />
      );
    case 'interlude':
      return <BookInterludePage restaurant={page.restaurant} pageNumber={page.pageNumber} />;
    case 'contact':
      return <BookContactPage restaurant={page.restaurant} pageNumber={page.pageNumber} />;
    case 'backcover':
      return <BookBackCover restaurant={page.restaurant} onReturnToCover={onReturnToCover} />;
    default:
      return null;
  }
}

export function MenuBook({ restaurant, categories }) {
  const { pages, leaves, navChapters } = useMemo(
    () => buildBookStructure(restaurant, categories),
    [restaurant, categories]
  );

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 920 : true
  );

  // Desktop state: number of turned double-sided leaves (0 = closed cover)
  const [flippedCount, setFlippedCount] = useState(0);
  const [prevFlippedCount, setPrevFlippedCount] = useState(0);

  // Mobile state: single active page index + outgoing 3D page animation
  const [mobilePageIdx, setMobilePageIdx] = useState(0);
  const [mobileTurn, setMobileTurn] = useState(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const mobileTimerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 920px)');
    const updateMatch = () => setIsDesktop(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    return () => {
      if (mobileTimerRef.current) {
        clearTimeout(mobileTimerRef.current);
      }
    };
  }, []);

  const goToDesktopLeaves = useCallback(
    (targetCount) => {
      const clamped = Math.max(0, Math.min(leaves.length, targetCount));
      setFlippedCount((current) => {
        setPrevFlippedCount(current);
        return clamped;
      });
    },
    [leaves.length]
  );

  const goToMobilePage = useCallback(
    (targetIdx) => {
      const clamped = Math.max(0, Math.min(pages.length - 1, targetIdx));
      if (clamped === mobilePageIdx) {
        return;
      }

      const direction = clamped > mobilePageIdx ? 'forward' : 'backward';
      const leavingPage = pages[mobilePageIdx];

      if (mobileTimerRef.current) {
        clearTimeout(mobileTimerRef.current);
      }

      setMobileTurn({
        direction,
        leavingPage,
        key: `${mobilePageIdx}-${clamped}-${Date.now()}`,
      });
      setMobilePageIdx(clamped);

      mobileTimerRef.current = setTimeout(() => {
        setMobileTurn(null);
      }, 540);
    },
    [mobilePageIdx, pages]
  );

  const handleOpenBook = useCallback(() => {
    if (isDesktop) {
      goToDesktopLeaves(1);
    } else {
      goToMobilePage(1);
    }
  }, [isDesktop, goToDesktopLeaves, goToMobilePage]);

  const handleReturnToCover = useCallback(() => {
    if (isDesktop) {
      goToDesktopLeaves(0);
    } else {
      goToMobilePage(0);
    }
  }, [isDesktop, goToDesktopLeaves, goToMobilePage]);

  const handleJumpToPageId = useCallback(
    (pageId) => {
      const chapter = navChapters.find((c) => c.id === pageId);
      if (!chapter) {
        return;
      }
      if (isDesktop) {
        goToDesktopLeaves(chapter.desktopFlippedCount);
      } else {
        goToMobilePage(chapter.mobilePageIndex);
      }
    },
    [navChapters, isDesktop, goToDesktopLeaves, goToMobilePage]
  );

  const handlePrev = useCallback(() => {
    if (isDesktop) {
      goToDesktopLeaves(flippedCount - 1);
    } else {
      goToMobilePage(mobilePageIdx - 1);
    }
  }, [isDesktop, flippedCount, mobilePageIdx, goToDesktopLeaves, goToMobilePage]);

  const handleNext = useCallback(() => {
    if (isDesktop) {
      goToDesktopLeaves(flippedCount + 1);
    } else {
      goToMobilePage(mobilePageIdx + 1);
    }
  }, [isDesktop, flippedCount, mobilePageIdx, goToDesktopLeaves, goToMobilePage]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  // Touch swipe handlers for mobile 3D page turning
  const handleTouchStart = (e) => {
    if (isDesktop || e.touches.length !== 1) {
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (isDesktop || e.changedTouches.length !== 1) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Determine active chapter bookmark
  const isChapterActive = (chapter) => {
    if (!isDesktop) {
      return mobilePageIdx === chapter.mobilePageIndex;
    }
    if (flippedCount === 0) {
      return chapter.id === 'cover';
    }
    if (flippedCount >= leaves.length) {
      return false;
    }
    const leftPage = leaves[flippedCount - 1]?.back;
    const rightPage = leaves[flippedCount]?.front;
    return leftPage?.id === chapter.id || rightPage?.id === chapter.id;
  };

  const desktopBookShift =
    flippedCount === 0
      ? 'is-closed-front'
      : flippedCount >= leaves.length
      ? 'is-closed-back'
      : 'is-open-spread';

  const canGoPrev = isDesktop ? flippedCount > 0 : mobilePageIdx > 0;
  const canGoNext = isDesktop ? flippedCount < leaves.length : mobilePageIdx < pages.length - 1;

  return (
    <div className="rs-book-experience">
      {/* Compact Ribbon Chapter Navigation */}
      <nav className="rs-chapter-bar" aria-label="Menu Book Chapters">
        <div className="container rs-chapter-container">
          <div className="rs-chapter-scroll">
            {navChapters.map((chapter) => {
              const active = isChapterActive(chapter);
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className={`rs-chapter-tab ${active ? 'is-active' : ''}`}
                  onClick={() => handleJumpToPageId(chapter.id)}
                >
                  {chapter.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3D Book Stage */}
      <div className="rs-book-stage-wrap">
        {isDesktop ? (
          <div className="rs-desktop-perspective">
            <div className={`rs-book-shell ${desktopBookShift}`}>
              {/* Subtle layered paper stack edges visible when book is open */}
              <div className="rs-book-stack-left" aria-hidden="true" />
              <div className="rs-book-stack-right" aria-hidden="true" />
              <div className="rs-book-center-spine" aria-hidden="true" />

              {leaves.map((leaf) => {
                const isFlipped = leaf.leafIndex < flippedCount;
                const zIndex = isFlipped ? leaf.leafIndex + 1 : leaves.length - leaf.leafIndex;

                // Stagger multi-page jump flips for natural cascading 3D ruffle
                const distance = Math.abs(flippedCount - prevFlippedCount);
                let delayMs = 0;
                if (distance > 1) {
                  if (flippedCount > prevFlippedCount && leaf.leafIndex >= prevFlippedCount && leaf.leafIndex < flippedCount) {
                    delayMs = (leaf.leafIndex - prevFlippedCount) * 75;
                  } else if (flippedCount < prevFlippedCount && leaf.leafIndex >= flippedCount && leaf.leafIndex < prevFlippedCount) {
                    delayMs = (prevFlippedCount - 1 - leaf.leafIndex) * 75;
                  }
                }

                return (
                  <div
                    key={leaf.leafIndex}
                    className={`rs-book-leaf ${isFlipped ? 'is-flipped' : ''}`}
                    style={{
                      zIndex,
                      transitionDelay: `${delayMs}ms, ${delayMs + 400}ms`,
                    }}
                  >
                    <div className="rs-leaf-face rs-leaf-front">
                      <BookPageContent
                        page={leaf.front}
                        restaurantName={restaurant.name}
                        onOpenBook={handleOpenBook}
                        onJumpToPage={handleJumpToPageId}
                        onReturnToCover={handleReturnToCover}
                      />
                      <div className="rs-spine-vignette rs-spine-vignette--left" aria-hidden="true" />
                      {leaf.front?.type !== 'cover' && leaf.leafIndex < leaves.length && (
                        <button
                          type="button"
                          className="rs-corner-peel rs-corner-peel--right"
                          onClick={handleNext}
                          aria-label="Turn to next page"
                          title="Next page"
                        >
                          <span aria-hidden="true">›</span>
                        </button>
                      )}
                    </div>

                    <div className="rs-leaf-face rs-leaf-back">
                      <BookPageContent
                        page={leaf.back}
                        restaurantName={restaurant.name}
                        onOpenBook={handleOpenBook}
                        onJumpToPage={handleJumpToPageId}
                        onReturnToCover={handleReturnToCover}
                      />
                      <div className="rs-spine-vignette rs-spine-vignette--right" aria-hidden="true" />
                      {leaf.back?.type !== 'backcover' && (
                        <button
                          type="button"
                          className="rs-corner-peel rs-corner-peel--left"
                          onClick={handlePrev}
                          aria-label="Turn to previous page"
                          title="Previous page"
                        >
                          <span aria-hidden="true">‹</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            className="rs-mobile-book-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="rs-mobile-book-frame">
              {/* Underneath incoming/current page */}
              <div className="rs-mobile-page-slot is-current">
                <BookPageContent
                  page={pages[mobilePageIdx]}
                  restaurantName={restaurant.name}
                  onOpenBook={handleOpenBook}
                  onJumpToPage={handleJumpToPageId}
                  onReturnToCover={handleReturnToCover}
                />
              </div>

              {/* Animated 3D turning sheet */}
              {mobileTurn && (
                <div
                  key={mobileTurn.key}
                  className={`rs-mobile-page-slot rs-mobile-turning is-${mobileTurn.direction}`}
                  aria-hidden="true"
                >
                  <BookPageContent
                    page={mobileTurn.leavingPage}
                    restaurantName={restaurant.name}
                    onOpenBook={handleOpenBook}
                    onJumpToPage={handleJumpToPageId}
                    onReturnToCover={handleReturnToCover}
                  />
                  <div className="rs-mobile-turn-shadow" />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Book Navigation Controls */}
      <div className="rs-book-controls">
        <button
          type="button"
          className="rs-page-btn"
          onClick={handlePrev}
          disabled={!canGoPrev}
        >
          <span aria-hidden="true">←</span>
          <span>Prev</span>
        </button>

        <div className="rs-page-indicator">
          {isDesktop ? (
            <span>
              {flippedCount === 0
                ? 'Front Cover'
                : flippedCount >= leaves.length
                ? 'Back Cover'
                : `Spread ${flippedCount} of ${leaves.length - 1}`}
            </span>
          ) : (
            <span>
              {mobilePageIdx === 0
                ? 'Front Cover'
                : mobilePageIdx === pages.length - 1
                ? 'Back Cover'
                : `Page ${mobilePageIdx} of ${pages.length - 2}`}
            </span>
          )}
        </div>

        <button
          type="button"
          className="rs-page-btn"
          onClick={handleNext}
          disabled={!canGoNext}
        >
          <span>Next</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
