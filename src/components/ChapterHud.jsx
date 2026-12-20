import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteContent } from '../data/content';
import MusicControl from './MusicControl';

export default function ChapterHud({ currentChapter, onSelectChapter, isTransitioning }) {
  const { pagesMeta } = siteContent;
  const activeMeta = pagesMeta.find((c) => c.id === currentChapter) || pagesMeta[0];

  const handlePrev = () => {
    if (currentChapter > 1 && !isTransitioning) {
      onSelectChapter(currentChapter - 1);
    }
  };

  const handleNext = () => {
    if (currentChapter < pagesMeta.length && !isTransitioning) {
      onSelectChapter(currentChapter + 1);
    }
  };

  return (
    <>
      <header className="hud-top">
        <div className="hud-chapter-pill" aria-live="polite">
          <span className="hud-chapter-num">{activeMeta.numeral}</span>
          <span className="hud-chapter-divider" aria-hidden="true" />
          <span>06</span>
          <span className="hud-chapter-title-text" style={{ opacity: 0.85 }}>
            · {activeMeta.title}
          </span>
        </div>

        <MusicControl />
      </header>

      <nav className="hud-bottom" aria-label="Page navigation">
        <button
          type="button"
          className="btn-ghost"
          onClick={handlePrev}
          disabled={currentChapter === 1 || isTransitioning}
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
          <span>Previous</span>
        </button>

        <div className="chapter-dots" role="tablist" aria-label="Pages">
          {pagesMeta.map((page) => {
            const isActive = page.id === currentChapter;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${page.numeral}: ${page.title}`}
                className={`chapter-dot-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => !isTransitioning && onSelectChapter(page.id)}
              >
                <span className="chapter-dot-core" />
                <span className="chapter-dot-tooltip">
                  {page.numeral} · {page.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="btn-ghost"
          onClick={handleNext}
          disabled={currentChapter === pagesMeta.length || isTransitioning}
          aria-label="Next page"
        >
          <span>Next</span>
          <ChevronRight size={15} />
        </button>
      </nav>
    </>
  );
}
