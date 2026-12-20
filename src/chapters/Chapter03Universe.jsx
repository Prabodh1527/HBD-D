import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteContent } from '../data/content';
import MemoryPhoto from '../components/MemoryPhoto';

const EDITORIAL_LAYOUT_VARIATIONS = [
  { tilt: '-3.5deg', offsetY: '4px' },
  { tilt: '2.8deg', offsetY: '18px' },
  { tilt: '-2deg', offsetY: '-4px' },
  { tilt: '4deg', offsetY: '12px' },
  { tilt: '-4.2deg', offsetY: '6px' },
  { tilt: '2.2deg', offsetY: '20px' },
  { tilt: '-1.8deg', offsetY: '0px' },
];

export default function Chapter03Universe({ onNext }) {
  const rootRef = useRef(null);
  const lightboxRef = useRef(null);
  const touchStartX = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const { page3 } = siteContent;
  const photos = page3.photos;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch3-header > *', {
        y: 16,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
      }).from(
        '.ch3-frame-btn',
        {
          y: 28,
          opacity: 0,
          scale: 0.93,
          stagger: 0.055,
          duration: 0.8,
        },
        '-=0.35'
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    if (lightboxRef.current) {
      gsap.fromTo(
        lightboxRef.current,
        { opacity: 0, scale: 0.95, filter: 'blur(6px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.42, ease: 'power3.out' }
      );
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 48) {
      if (diff < 0) {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      } else {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <section ref={rootRef} className="chapter-screen ch3-wrap" aria-label={page3.headline}>
      <div className="ch3-header">
        {page3.eyebrow ? <p className="eyebrow">{page3.eyebrow}</p> : null}
        <h2 className="display-title ch3-headline">{page3.headline}</h2>
        <p className="ch3-intro">{page3.introLine}</p>
        <p className="ch3-hint">{page3.instructionHint}</p>
      </div>

      <div className="scroll-area ch3-gallery-scroll">
        <div className="ch3-constellation-board">
          {photos.map((photo, idx) => {
            const variation = EDITORIAL_LAYOUT_VARIATIONS[idx % EDITORIAL_LAYOUT_VARIATIONS.length];
            return (
              <button
                key={photo.id}
                type="button"
                className={`ch3-frame-btn ${photo.aspect === 'landscape' ? 'is-landscape' : ''}`}
                style={{
                  '--tilt': variation.tilt,
                  '--offset-y': variation.offsetY,
                }}
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open memory ${photo.frameNumber}: ${photo.caption}`}
              >
                <div className="ch3-frame-card">
                  <div className="ch3-frame-meta">
                    <span>Frame {photo.frameNumber}</span>
                  </div>
                  <MemoryPhoto
                    filename={photo.filename}
                    alt={photo.caption}
                    aspect={photo.aspect}
                  />
                  <p className="ch3-frame-caption">{photo.caption}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ch3-footer-cta">
          <button type="button" className="btn-luxury" onClick={onNext}>
            <span>{page3.ctaLabel}</span>
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {activePhoto &&
        createPortal(
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Memory frame ${activePhoto.frameNumber}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedIndex(null);
            }}
          >
            <div
              ref={lightboxRef}
              className="lightbox-shell"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photograph"
              >
                <X size={18} />
              </button>

              <div className="lightbox-media">
                <MemoryPhoto
                  filename={activePhoto.filename}
                  alt={activePhoto.caption}
                  aspect={activePhoto.aspect}
                />
              </div>

              <div className="lightbox-details selectable-text">
                <span className="lightbox-counter">
                  Frame {activePhoto.frameNumber} of {String(photos.length).padStart(2, '0')}
                </span>
                <h3 className="lightbox-caption">{activePhoto.caption}</h3>
                <p className="lightbox-description">{activePhoto.description}</p>

                <div className="lightbox-nav">
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous memory"
                  >
                    <ChevronLeft size={15} />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % photos.length)}
                    aria-label="Next memory"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
