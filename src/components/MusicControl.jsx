import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { siteContent } from '../data/content';

/**
 * Persistent background music controller across all six pages.
 * - Default preference is ON: attempts playback immediately on mount when permitted.
 * - Never pretends music is playing when blocked by browser autoplay policies.
 * - If autoplay is blocked, starts on the first user interaction (unless muted by the user)
 *   and updates the control state accurately.
 * - Gracefully falls back to a soft ambient harmonic pad when no local file exists yet.
 */
export default function MusicControl() {
  const { filename, label, volume: targetVolume = 0.45 } = siteContent.music;
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const synthRef = useRef(null);
  const wantsMusicRef = useRef(true);
  const modeRef = useRef('checking'); // 'checking' | 'file' | 'ambient-fallback'
  const isPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(targetVolume);
  const volumeRef = useRef(targetVolume);

  const syncPlayingState = useCallback((nextPlaying) => {
    isPlayingRef.current = nextPlaying;
    setIsPlaying(nextPlaying);
  }, []);

  const stopFallbackSynth = useCallback(() => {
    if (!synthRef.current) return;
    const { ctx, master } = synthRef.current;
    try {
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 600);
    } catch {
      // ignore cleanup errors
    }
    synthRef.current = null;
  }, []);

  const startFallbackSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!synthRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 620;

      filter.connect(master);
      master.connect(ctx.destination);

      const freqs = [174.61, 220.0, 261.63, 329.63];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1.5) * 4;
        gain.gain.value = 0.22 / (idx + 1);
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
        return osc;
      });

      synthRef.current = { ctx, master, oscs };
    }

    const { ctx, master } = synthRef.current;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (ctx.state !== 'running') {
      return false;
    }

    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.4);
    return true;
  }, []);

  const fadeAudioTo = useCallback(
    (audio, target, onComplete) => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      const step = target > audio.volume ? 0.03 : -0.03;

      fadeTimerRef.current = setInterval(() => {
        //const next = Math.max(0, Math.min(targetVolume, audio.volume + step));
        const next = Math.max(0, Math.min(1, audio.volume + step));
        audio.volume = Number(next.toFixed(3));
        const done = step > 0 ? audio.volume >= target : audio.volume <= target;
        if (done) {
          audio.volume = target;
          clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
          if (onComplete) onComplete();
        }
      }, 45);
    },
    [targetVolume]
  );

  const attemptStartPlayback = useCallback(async () => {
    if (!wantsMusicRef.current || isPlayingRef.current) return;

    const audio = audioRef.current;
    if (modeRef.current !== 'ambient-fallback' && audio) {
      try {
        audio.volume = 0;
        await audio.play();
        modeRef.current = 'file';
        syncPlayingState(true);
        //fadeAudioTo(audio, targetVolume);
        fadeAudioTo(audio, volumeRef.current);
        return;
      } catch (err) {
        if (err?.name === 'NotAllowedError') {
          // File may exist, autoplay blocked: wait for user gesture without pretending it's playing
          syncPlayingState(false);
          return;
        }
        modeRef.current = 'ambient-fallback';
      }
    }

    const started = await startFallbackSynth();
    syncPlayingState(started);
  }, [fadeAudioTo, startFallbackSynth, syncPlayingState, targetVolume]);

  useEffect(() => {
    const audio = new Audio(`/music/${filename}`);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    const handleCanPlay = () => {
      modeRef.current = 'file';
      if (wantsMusicRef.current && !isPlayingRef.current) {
        attemptStartPlayback();
      }
    };

    const handleError = () => {
      modeRef.current = 'ambient-fallback';
      if (wantsMusicRef.current && !isPlayingRef.current) {
        attemptStartPlayback();
      }
    };

    const handleFirstInteraction = (e) => {
      if (!wantsMusicRef.current || isPlayingRef.current) return;
      if (e.target?.closest?.('.audio-pill')) return;
      attemptStartPlayback();
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true });

    // Try autoplaying immediately on mount when browser permits it
    attemptStartPlayback();

    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      audio.pause();
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      stopFallbackSynth();
    };
  }, [attemptStartPlayback, filename, stopFallbackSynth]);

  const handleVolumeChange = (value) => {
    const nextVolume = Number(value);

    setVolume(nextVolume);
    volumeRef.current = nextVolume;

    const audio = audioRef.current;

    if (audio && modeRef.current === 'file') {
      audio.volume = nextVolume;
    }

    if (synthRef.current && modeRef.current === 'ambient-fallback') {
      const { ctx, master } = synthRef.current;

      master.gain.setTargetAtTime(
        0.06 * (nextVolume / Math.max(targetVolume, 0.01)),
        ctx.currentTime,
        0.1
      );
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (isPlayingRef.current) {
      wantsMusicRef.current = false;
      syncPlayingState(false);
      if (modeRef.current === 'file' && audio) {
        fadeAudioTo(audio, 0, () => audio.pause());
      } else {
        stopFallbackSynth();
      }
      return;
    }

    wantsMusicRef.current = true;
    await attemptStartPlayback();
  };

  return (
    <div className="audio-control-group">
      <button
        type="button"
        onClick={togglePlay}
        className={`audio-pill ${isPlaying ? 'is-playing' : ''}`}
        aria-label={isPlaying ? 'Mute background music' : 'Unmute background music'}
        aria-pressed={isPlaying}
        title={label}
      >
        {isPlaying ? (
          <Volume2 size={14} strokeWidth={1.6} />
        ) : (
          <VolumeX size={14} strokeWidth={1.6} />
        )}

        <span>{isPlaying ? 'Sound On' : 'Muted'}</span>

        <span className="eq-bars" aria-hidden="true">
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
        </span>
      </button>

      <div className="audio-volume-control">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => handleVolumeChange(e.target.value)}
          aria-label="Background music volume"
          title={`Volume: ${Math.round(volume * 100)}%`}
        />
      </div>
    </div>
  );
}
