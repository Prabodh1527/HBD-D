import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/content';
import MemoryPhoto from '../components/MemoryPhoto';
import SplitChars from '../components/SplitChars';

export default function Chapter02Today({ onNext }) {
  const rootRef = useRef(null);
  const { page2, recipientName } = siteContent;
  const monogram = recipientName && !recipientName.startsWith('[') ? recipientName[0].toUpperCase() : '✦';
  const fullHeadline = `${page2.headlinePrefix} ${recipientName}.`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch2-char', {
        y: 20,
        opacity: 0,
        filter: 'blur(5px)',
        stagger: 0.022,
        duration: 0.7,
      })
        .from('.ch2-wishes', { y: 12, opacity: 0, duration: 0.7 }, '-=0.4')
        .from(
          '.ch2-polaroid',
          {
            y: 28,
            opacity: 0,
            scale: 0.94,
            stagger: 0.16,
            duration: 0.9,
          },
          '-=0.45'
        )
        .from(
          '.ch2-letter',
          {
            y: 26,
            opacity: 0,
            duration: 0.95,
          },
          '-=0.65'
        )
        .from(
          '.ch2-letter-para',
          {
            y: 12,
            opacity: 0,
            stagger: 0.12,
            duration: 0.7,
          },
          '-=0.45'
        )
        .from('.ch2-actions', { y: 12, opacity: 0, duration: 0.65 }, '-=0.3');

      gsap.to('.ch2-polaroid--back', {
        y: -6,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.ch2-polaroid--front', {
        y: 6,
        duration: 3.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const [photoA, photoB] = page2.photos;

  return (
    <section ref={rootRef} className="chapter-screen ch2-wrap" aria-label={`Happy Birthday, ${recipientName}`}>
      <div className="ch2-header">
        <h2 className="display-title ch2-headline">
          <SplitChars text={fullHeadline} charClassName="ch2-char" />
        </h2>
        <p
          className="ch2-wishes"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.86rem, 2vw, 0.96rem)',
            maxWidth: '580px',
            marginInline: 'auto',
            lineHeight: 1.65,
            color: 'var(--ivory-muted)',
          }}
        >
          {page2.introNote}
        </p>
      </div>

      <div className="scroll-area ch2-stage-scroll">
        <div className="ch2-grid">
          <div className="ch2-photos-cluster">
            {photoA && (
              <figure className="ch2-polaroid ch2-polaroid--back">
                <MemoryPhoto filename={photoA.filename} alt={photoA.caption} aspect="portrait" />
                <figcaption className="ch2-polaroid-caption">{photoA.caption}</figcaption>
              </figure>
            )}
            {photoB && (
              <figure className="ch2-polaroid ch2-polaroid--front">
                <MemoryPhoto filename={photoB.filename} alt={photoB.caption} aspect="portrait" />
                <figcaption className="ch2-polaroid-caption">{photoB.caption}</figcaption>
              </figure>
            )}
          </div>

          <article className="paper-surface ch2-letter selectable-text">
            <div className="ch2-wax-seal" aria-hidden="true">
              {monogram}
            </div>
            <div className="ch2-letter-date">{page2.dateStamp}</div>
            <p className="ch2-letter-salutation">{page2.letterSalutation}</p>

            <div className="ch2-letter-body">
              {page2.letterParagraphs.map((para, index) => (
                <p key={index} className="ch2-letter-para">
                  {para}
                </p>
              ))}
            </div>

            <footer className="ch2-letter-footer">
              <span className="ch2-signoff">{page2.letterSignOff}</span>
              <span className="ch2-signature">{page2.signature}</span>
            </footer>
          </article>
        </div>

        <div className="ch2-actions">
          <button type="button" className="btn-luxury" onClick={onNext}>
            <span>{page2.ctaLabel}</span>
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </section>
  );
}
