
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw, Sparkles } from 'lucide-react';
import { siteContent } from '../data/content';
import MemoryPhoto from '../components/MemoryPhoto';
import SplitChars from '../components/SplitChars';

export default function Chapter06Final({ onRestart, onTriggerBurst }) {
  const rootRef = useRef(null);
  const secretCardRef = useRef(null);
  const revealContentRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  const { page6 } = siteContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch6-eyebrow', { y: 12, opacity: 0, duration: 0.7 })
        .from('.ch6-char', {
          y: 22,
          opacity: 0,
          filter: 'blur(6px)',
          stagger: 0.035,
          duration: 0.85,
        }, '-=0.35')
        .from('.ch6-dedication p', {
          y: 14,
          opacity: 0,
          stagger: 0.14,
          duration: 0.8,
        }, '-=0.35')
        .from('.ch6-photo-frame', {
          y: 22,
          opacity: 0,
          scale: 0.94,
          stagger: 0.14,
          duration: 0.85,
        }, '-=0.4')
        .from('.ch6-wish', {
          y: 14,
          opacity: 0,
          duration: 0.8,
        }, '-=0.35')
        .from('.ch6-secret-trigger', {
          y: 14,
          opacity: 0,
          duration: 0.75,
        }, '-=0.3');
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!revealed || !secretCardRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.ch6-video-section',
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85 }
      ).fromTo(
        secretCardRef.current,
        { opacity: 0, y: 26, scale: 0.95, filter: 'blur(6px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.95 },
        '-=0.3'
      ).from(
        '.ch6-secret-stagger',
        {
          y: 12,
          opacity: 0,
          stagger: 0.16,
          duration: 0.75,
        },
        '-=0.45'
      );
    }, rootRef);

    revealContentRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });

    return () => ctx.revert();
  }, [revealed]);

  const handleRevealSecret = () => {
    if (revealed) return;
    if (onTriggerBurst) onTriggerBurst();
    setRevealed(true);
  };

  return (
    <section
      ref={rootRef}
      className="chapter-screen ch6-wrap"
      aria-label={page6.headline}
    >
      <div className="scroll-area ch6-scroll">
        <div className="ch6-inner">
          <p className="eyebrow ch6-eyebrow">{page6.eyebrow}</p>

          <h2 className="display-title ch6-headline">
            <SplitChars text={page6.headline} charClassName="ch6-char" />
          </h2>

          <div className="ch6-dedication selectable-text">
            {page6.dedicationParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="ch6-photos-row">
            {page6.photos.map((photo, idx) => (
              <figure key={idx} className="ch6-photo-frame">
                <MemoryPhoto
                  filename={photo.filename}
                  alt={photo.caption}
                  aspect="portrait"
                />
                <figcaption className="ch6-photo-caption">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="ch6-wish">{page6.birthdayWish}</p>

          {!revealed ? (
            <div className="ch6-secret-trigger">
              <button
                type="button"
                className="btn-luxury"
                onClick={handleRevealSecret}
              >
                <Sparkles size={15} strokeWidth={1.6} />
                <span>{page6.secretButtonLabel}</span>
              </button>
            </div>
          ) : (
            <div ref={revealContentRef} className="ch6-reveal-content">

              <section
                className="ch6-video-section"
                aria-label="Video 01 birthday surprise"
              >
                <p className="eyebrow ch6-video-label">VIDEO-01</p>

                <video
                  className="ch6-surprise-video"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  <source
                    src="/photos/video-01.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support video playback.
                </video>
              </section>

              <div
                ref={secretCardRef}
                className="ch6-secret-card selectable-text"
              >
                <p className="eyebrow ch6-secret-stagger">
                  {page6.secretReveal.eyebrow}
                </p>

                <div className="ch6-secret-paragraphs">
                  {page6.secretReveal.paragraphs.map((para, idx) => (
                    <p key={idx} className="ch6-secret-stagger">
                      {para}
                    </p>
                  ))}
                </div>

                <p className="ch6-secret-signature ch6-secret-stagger">
                  {page6.secretReveal.signature}
                </p>

                <button
                  type="button"
                  className="btn-ghost ch6-replay-btn ch6-secret-stagger"
                  onClick={onRestart}
                >
                  <RotateCcw size={14} />
                  <span style={{ display: 'inline' }}>
                    {page6.replayLabel}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
