import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/content';
import SplitChars from '../components/SplitChars';

export default function Chapter01Entrance({ onNext }) {
  const rootRef = useRef(null);
  const orbitalRef = useRef(null);
  const [entering, setEntering] = useState(false);
  const { recipientName, page1 } = siteContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ch1-orbital', {
        scale: 0.72,
        opacity: 0,
        duration: 1.6,
        ease: 'power2.out',
      })
        .from(
          '.ch1-rule',
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.9,
          },
          '-=1.2'
        )
        .from(
          '.ch1-dedication-prefix',
          {
            y: 18,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.55'
        )
        .from(
          '.ch1-name-char',
          {
            y: 26,
            opacity: 0,
            filter: 'blur(8px)',
            stagger: 0.055,
            duration: 0.85,
          },
          '-=0.55'
        )
        .from(
          '.ch1-subtitle',
          {
            y: 14,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.35'
        )
        .from(
          '.ch1-cta',
          {
            y: 14,
            opacity: 0,
            scale: 0.96,
            duration: 0.85,
          },
          '-=0.4'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);

    if (orbitalRef.current) {
      gsap.to(orbitalRef.current, {
        scale: 1.55,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.inOut',
      });
    }

    gsap.to('.ch1-content', {
      y: -14,
      opacity: 0,
      filter: 'blur(6px)',
      duration: 0.55,
      ease: 'power2.in',
      onComplete: onNext,
    });
  };

  return (
    <section ref={rootRef} className="chapter-screen ch1-wrap" aria-label={`Happy Birthday, ${recipientName}`}>
      <svg
        ref={orbitalRef}
        className="ch1-orbital"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className="ch1-orbital-ring"
          cx="200"
          cy="200"
          r="172"
          stroke="url(#goldRing1)"
          strokeWidth="0.7"
          strokeDasharray="3 8"
        />
        <circle
          className="ch1-orbital-ring--reverse"
          cx="200"
          cy="200"
          r="134"
          stroke="url(#goldRing2)"
          strokeWidth="0.6"
          strokeDasharray="1 10"
        />
        <circle cx="200" cy="200" r="96" stroke="rgba(215, 184, 133, 0.14)" strokeWidth="0.5" />
        <defs>
          <linearGradient id="goldRing1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ebd2a7" stopOpacity="0.65" />
            <stop offset="0.5" stopColor="#b87c84" stopOpacity="0.18" />
            <stop offset="1" stopColor="#ebd2a7" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="goldRing2" x1="400" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d7b885" stopOpacity="0.5" />
            <stop offset="1" stopColor="#d7b885" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </svg>

      <div className="ch1-content">
        <div className="ch1-rule" aria-hidden="true" />

        <h1 className="ch1-dedication">
          <span className="ch1-dedication-prefix">{page1.greetingPrefix} </span>
          <span className="ch1-name">
            <SplitChars text={`${recipientName}.`} charClassName="ch1-name-char" />
          </span>
        </h1>

        <p className="ch1-subtitle">{page1.subtitle}</p>

        <button
          type="button"
          className="btn-luxury ch1-cta"
          onClick={handleEnter}
          disabled={entering}
        >
          <span>{page1.ctaLabel}</span>
          <ArrowRight size={15} strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
}
