import React from 'react';

/**
 * Renders text split into word wrappers containing individual character spans
 * so GSAP can stagger character animations without breaking words mid-line.
 */
export default function SplitChars({ text, className = '', charClassName = 'gsap-char' }) {
  const words = text.split(' ');

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wordIdx) => (
        <React.Fragment key={`${wordIdx}-${word}`}>
          <span
            aria-hidden="true"
            style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
          >
            {word.split('').map((char, charIdx) => (
              <span
                key={`${wordIdx}-${charIdx}-${char}`}
                className={charClassName}
                style={{ display: 'inline-block' }}
              >
                {char}
              </span>
            ))}
          </span>
          {wordIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
}
