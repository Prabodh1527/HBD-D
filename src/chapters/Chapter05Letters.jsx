import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, MailOpen } from 'lucide-react';
import { siteContent } from '../data/content';

export default function Chapter05Letters({ onNext }) {
  const rootRef = useRef(null);
  const readerRef = useRef(null);
  const [openingId, setOpeningId] = useState(null);
  const [activeLetter, setActiveLetter] = useState(null);
  const [readIds, setReadIds] = useState([]);

  const { page5 } = siteContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch5-header > *', {
        y: 14,
        opacity: 0,
        stagger: 0.09,
        duration: 0.7,
      }).from(
        '.envelope-card',
        {
          y: 26,
          opacity: 0,
          scale: 0.95,
          stagger: 0.1,
          duration: 0.75,
        },
        '-=0.35'
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeLetter) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.letter-reader-backdrop', { opacity: 0, duration: 0.35 })
        .from(
          '.letter-sheet',
          {
            y: 44,
            opacity: 0,
            scale: 0.97,
            duration: 0.6,
          },
          '-=0.15'
        )
        .from(
          '.letter-stagger',
          {
            y: 14,
            opacity: 0,
            stagger: 0.12,
            duration: 0.65,
          },
          '-=0.3'
        );
    }, readerRef);

    const onKey = (e) => {
      if (e.key === 'Escape') closeLetter();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
    };
  }, [activeLetter]);

  const handleOpenEnvelope = (letter) => {
    if (openingId) return;
    setOpeningId(letter.id);
    setReadIds((prev) => (prev.includes(letter.id) ? prev : [...prev, letter.id]));

    setTimeout(() => {
      setActiveLetter(letter);
      setOpeningId(null);
    }, 440);
  };

  const closeLetter = () => {
    if (!readerRef.current) {
      setActiveLetter(null);
      return;
    }

    gsap.to(readerRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => setActiveLetter(null),
    });
  };

  return (
    <section ref={rootRef} className="chapter-screen ch5-wrap" aria-label={page5.headline}>
      <div className="ch5-header">
        <p className="eyebrow">{page5.eyebrow}</p>
        <h2 className="display-title ch5-headline">{page5.headline}</h2>
      </div>

      <div className="scroll-area ch5-scroll">
        <div className="ch5-envelopes-grid">
          {page5.letters.map((letter, idx) => {
            const isOpening = openingId === letter.id;
            const hasRead = readIds.includes(letter.id);
            return (
              <button
                key={letter.id}
                type="button"
                className={`envelope-card ${isOpening ? 'is-opening' : ''}`}
                onClick={() => handleOpenEnvelope(letter)}
                aria-label={`Open ${letter.label}`}
              >
                <div className="envelope-flap" aria-hidden="true" />
                <div className="envelope-seal" aria-hidden="true">
                  ✦
                </div>

                <div className="envelope-body">
                  <span className="envelope-num">{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="envelope-theme">{letter.label}</h3>

                  <div className="envelope-cta-row">
                    <span>{hasRead ? 'Read again' : 'Unseal letter'}</span>
                    <MailOpen size={14} strokeWidth={1.6} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ch3-footer-cta">
          <button type="button" className="btn-luxury" onClick={onNext}>
            <span>{page5.ctaLabel}</span>
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {activeLetter &&
        createPortal(
          <div
            ref={readerRef}
            className="letter-reader-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.label}
          >
            <div className="letter-reader-topbar">
              <button type="button" className="btn-ghost" onClick={closeLetter}>
                <ArrowLeft size={15} />
                <span style={{ display: 'inline' }}>Fold &amp; Return</span>
              </button>
              <span className="eyebrow">{activeLetter.label}</span>
            </div>

            <div className="scroll-area letter-reader-scroll">
              <article className="paper-surface letter-sheet selectable-text">
                <h3 className="letter-sheet-title letter-stagger">{activeLetter.label}</h3>
                <div className="letter-sheet-rule letter-stagger" aria-hidden="true" />

                <p className="letter-sheet-greeting letter-stagger">{activeLetter.greeting}</p>

                <div className="letter-sheet-paragraphs">
                  {activeLetter.paragraphs.map((para, idx) => (
                    <p key={idx} className="letter-sheet-paragraph letter-stagger">
                      {para}
                    </p>
                  ))}
                </div>

                <footer className="letter-sheet-closing letter-stagger">
                  <span className="ch2-signoff">{activeLetter.signOff}</span>
                  <span className="ch2-signature">{activeLetter.signature}</span>
                </footer>
              </article>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
