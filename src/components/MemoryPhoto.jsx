import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Displays a photograph from `public/photos/<filename>`.
 * If the image file has not yet been placed in `public/photos/`, renders a refined
 * darkroom archival placeholder showing the filename so layouts never break.
 */
export default function MemoryPhoto({
  filename,
  alt = 'Memory photograph',
  aspect = 'portrait',
  className = '',
}) {
  const [missing, setMissing] = useState(false);

  const aspectRatioMap = {
    portrait: '4 / 5',
    landscape: '4 / 3',
    square: '1 / 1',
  };

  const ratio = aspectRatioMap[aspect] || '4 / 5';

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: ratio,
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 30% 25%, #371726 0%, #1c0b13 62%, #0e0509 100%)',
      }}
    >
      {!missing ? (
        <img
          src={`/photos/${filename}`}
          alt={alt}
          loading="lazy"
          onError={() => setMissing(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '14px',
            textAlign: 'center',
            border: '1px dashed rgba(215, 184, 133, 0.3)',
            color: 'rgba(244, 237, 226, 0.78)',
            gap: '8px',
          }}
        >
          <Sparkles size={16} strokeWidth={1.3} style={{ color: '#d7b885', opacity: 0.75 }} />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '0.95rem',
              color: '#ebd2a7',
            }}
          >
            Photograph Placeholder
          </span>
          <code
            style={{
              fontSize: '0.66rem',
              letterSpacing: '0.06em',
              padding: '3px 8px',
              borderRadius: '999px',
              background: 'rgba(215, 184, 133, 0.12)',
              border: '1px solid rgba(215, 184, 133, 0.24)',
              color: '#f4ede2',
            }}
          >
            {filename}
          </code>
        </div>
      )}
    </div>
  );
}
