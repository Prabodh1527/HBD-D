import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteContent } from './data/content';
import StarfieldCanvas from './components/StarfieldCanvas';
import AmbientCursor from './components/AmbientCursor';
import ChapterHud from './components/ChapterHud';
import Chapter01Entrance from './chapters/Chapter01Entrance';
import Chapter02Today from './chapters/Chapter02Today';
import Chapter03Universe from './chapters/Chapter03Universe';
import Chapter04Truths from './chapters/Chapter04Truths';
import Chapter05Letters from './chapters/Chapter05Letters';
import Chapter06Final from './chapters/Chapter06Final';

const CHAPTER_LIGHTING = {
  1: {
    primary: 'radial-gradient(circle, rgba(92, 22, 46, 0.55), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(215, 184, 133, 0.2), transparent 72%)',
  },
  2: {
    primary: 'radial-gradient(circle, rgba(138, 68, 82, 0.38), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(235, 210, 167, 0.24), transparent 72%)',
  },
  3: {
    primary: 'radial-gradient(circle, rgba(78, 28, 62, 0.48), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(184, 124, 132, 0.22), transparent 72%)',
  },
  4: {
    primary: 'radial-gradient(circle, rgba(64, 22, 48, 0.5), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(215, 184, 133, 0.26), transparent 72%)',
  },
  5: {
    primary: 'radial-gradient(circle, rgba(102, 29, 49, 0.48), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(215, 184, 133, 0.18), transparent 72%)',
  },
  6: {
    primary: 'radial-gradient(circle, rgba(46, 17, 42, 0.55), transparent 70%)',
    secondary: 'radial-gradient(circle, rgba(235, 210, 167, 0.28), transparent 72%)',
  },
};

export default function App() {
  const [currentChapter, setCurrentChapter] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const stageRef = useRef(null);
  const veilRef = useRef(null);
  const starfieldRef = useRef(null);

  useEffect(() => {
    document.title = siteContent.browserTitle;
  }, []);

  const navigateToChapter = useCallback(
    (targetChapter) => {
      if (targetChapter === currentChapter || isTransitioning) return;
      if (targetChapter < 1 || targetChapter > 6) return;

      setIsTransitioning(true);
      const direction = targetChapter > currentChapter ? 1 : -1;

      const tl = gsap.timeline({
        onComplete: () => {
          setIsTransitioning(false);
        },
      });

      tl.to(stageRef.current, {
        opacity: 0,
        scale: 0.975,
        y: direction * -16,
        filter: 'blur(6px)',
        duration: 0.42,
        ease: 'power2.in',
      })
        .to(
          veilRef.current,
          {
            opacity: 0.72,
            duration: 0.34,
            ease: 'power2.inOut',
          },
          '<'
        )
        .add(() => {
          setCurrentChapter(targetChapter);
        })
        .fromTo(
          stageRef.current,
          {
            opacity: 0,
            scale: 1.02,
            y: direction * 18,
            filter: 'blur(6px)',
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.58,
            ease: 'power3.out',
          }
        )
        .to(
          veilRef.current,
          {
            opacity: 0,
            duration: 0.48,
            ease: 'power2.out',
          },
          '<'
        );
    },
    [currentChapter, isTransitioning]
  );

  // Subtle keyboard left/right support when no dialog modal is open
  useEffect(() => {
    const onKeyDown = (e) => {
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowRight' && currentChapter < 6) {
        navigateToChapter(currentChapter + 1);
      } else if (e.key === 'ArrowLeft' && currentChapter > 1) {
        navigateToChapter(currentChapter - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentChapter, navigateToChapter]);

  const lighting = CHAPTER_LIGHTING[currentChapter] || CHAPTER_LIGHTING[1];

  const renderChapter = () => {
    switch (currentChapter) {
      case 1:
        return <Chapter01Entrance onNext={() => navigateToChapter(2)} />;
      case 2:
        return <Chapter02Today onNext={() => navigateToChapter(3)} />;
      case 3:
        return <Chapter03Universe onNext={() => navigateToChapter(4)} />;
      case 4:
        return <Chapter04Truths onNext={() => navigateToChapter(5)} />;
      case 5:
        return <Chapter05Letters onNext={() => navigateToChapter(6)} />;
      case 6:
        return (
          <Chapter06Final
            onRestart={() => navigateToChapter(1)}
            onTriggerBurst={() => starfieldRef.current?.triggerCelestialBurst()}
          />
        );
      default:
        return <Chapter01Entrance onNext={() => navigateToChapter(2)} />;
    }
  };

  return (
    <div className="universe-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div
          className="ambient-orb ambient-orb--primary"
          style={{ background: lighting.primary }}
        />
        <div
          className="ambient-orb ambient-orb--secondary"
          style={{ background: lighting.secondary }}
        />
      </div>

      <StarfieldCanvas ref={starfieldRef} activeChapter={currentChapter} />
      <div className="vignette-layer" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div ref={veilRef} className="chapter-veil" aria-hidden="true" />

      <AmbientCursor />

      <ChapterHud
        currentChapter={currentChapter}
        onSelectChapter={navigateToChapter}
        isTransitioning={isTransitioning}
      />

      <main ref={stageRef} className="chapter-stage">
        {renderChapter()}
      </main>
    </div>
  );
}
