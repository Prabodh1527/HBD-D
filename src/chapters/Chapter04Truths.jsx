import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteContent } from '../data/content';

const ARC_OFFSETS = [
  '10px', '-8px', '6px', '-10px', '8px',
  '-6px', '12px', '-4px', '10px', '-12px',
  '6px', '-8px', '12px', '-6px', '8px',
  '-10px', '8px', '-6px', '10px', '-8px',
];

export default function Chapter04Truths({ onNext }) {
  const rootRef = useRef(null);
  const modalCardRef = useRef(null);
  const [openedIds, setOpenedIds] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const { page4 } = siteContent;
  const confessions = page4.confessions;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch4-header > *', {
        y: 14,
        opacity: 0,
        stagger: 0.09,
        duration: 0.7,
      }).from(
        '.truth-node',
        {
          scale: 0.65,
          opacity: 0,
          y: 24,
          stagger: { amount: 0.65, from: 'center' },
          duration: 0.75,
          ease: 'back.out(1.4)',
        },
        '-=0.35'
      );

      gsap.to('.truth-node', {
        y: (idx) => (idx % 2 === 0 ? -5 : 5),
        duration: 3.1,
        stagger: { each: 0.16, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const stepConfession = (delta) => {
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      const nextIdx = (prev + delta + confessions.length) % confessions.length;
      const nextItem = confessions[nextIdx];
      setOpenedIds((ids) => (ids.includes(nextItem.id) ? ids : [...ids, nextItem.id]));
      return nextIdx;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;

    if (modalCardRef.current) {
      gsap.fromTo(
        modalCardRef.current,
        { opacity: 0, rotateY: -22, scale: 0.9, y: 16 },
        { opacity: 1, rotateY: 0, scale: 1, y: 0, duration: 0.55, ease: 'power3.out' }
      );
    }

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') stepConfession(1);
      if (e.key === 'ArrowLeft') stepConfession(-1);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, confessions.length]);

  const openConfession = (idx) => {
    const item = confessions[idx];
    if (!item) return;
    setOpenedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setActiveIndex(idx);
  };

  const activeConfession = activeIndex !== null ? confessions[activeIndex] : null;

  return (
    <section ref={rootRef} className="chapter-screen ch4-wrap" aria-label={page4.headline}>
      <div className="ch4-header">
        <p className="eyebrow">{page4.eyebrow}</p>
        <h2 className="display-title ch4-headline">{page4.headline}</h2>
        <div className="ch4-subrow">
          <span>{page4.subtitle}</span>
          <span className="ch4-progress-badge">
            {openedIds.length} / {confessions.length} uncovered
          </span>
        </div>
      </div>

      <div className="scroll-area ch4-stage-scroll">
        <div className="ch4-constellation">
          {confessions.map((item, idx) => {
            const isOpened = openedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`truth-node ${isOpened ? 'is-opened' : ''}`}
                style={{ '--arc-y': ARC_OFFSETS[idx % ARC_OFFSETS.length] }}
                onClick={() => openConfession(idx)}
                aria-label={`Open confession ${item.roman}`}
              >
                <div className="truth-node-inner">
                  <div className="truth-face truth-face--front">
                    <span className="truth-roman">{item.roman}</span>
                    <span className="truth-glyph">✦</span>
                  </div>
                  <div className="truth-face truth-face--back">
                    <span className="truth-roman" style={{ fontSize: '1.15rem' }}>
                      {item.roman}
                    </span>
                    <span className="truth-opened-cue">Uncovered</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ch3-footer-cta">
          <button type="button" className="btn-luxury" onClick={onNext}>
            <span>{page4.ctaLabel}</span>
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {activeConfession &&
        createPortal(
          <div
            className="truth-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Confession ${activeConfession.roman}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveIndex(null);
            }}
          >
            <div ref={modalCardRef} className="truth-modal-card selectable-text">
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close confession"
              >
                <X size={17} />
              </button>

              <span className="eyebrow">{activeConfession.cue}</span>
              <div className="truth-modal-roman">{activeConfession.roman}</div>
              <div className="truth-modal-divider" aria-hidden="true" />
              <h3 className="truth-modal-title">{activeConfession.title}</h3>

              <div className="truth-modal-text">
                {activeConfession.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="truth-modal-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => stepConfession(-1)}
                  aria-label="Previous confession"
                >
                  <ChevronLeft size={15} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => stepConfession(1)}
                  aria-label="Next confession"
                >
                  <span>Next</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
