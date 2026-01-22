"use client";

import { useCallback, useState, useEffect } from "react";

export function useRetroSound() {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.1);

  useEffect(() => {
    const savedMuted = localStorage.getItem("retro-sound-muted");
    if (savedMuted) {
      setIsMuted(savedMuted === "true");
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      localStorage.setItem("retro-sound-muted", next.toString());
      return next;
    });
  }, []);

  const playTone = useCallback(
    (frequency: number, type: OscillatorType = "square", duration = 0.1) => {
      if (isMuted || typeof window === "undefined") return;

      const AudioContext =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    },
    [isMuted, volume]
  );

  const playClick = useCallback(() => {
    playTone(440, "square", 0.1);
  }, [playTone]);

  const playConfirm = useCallback(() => {
    if (isMuted) return;
    playTone(440, "square", 0.1);
    setTimeout(() => playTone(880, "square", 0.1), 100);
  }, [playTone, isMuted]);

  const playSuccess = useCallback(() => {
    if (isMuted) return;
    const now = 0;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C E G C
    notes.forEach((note, i) => {
      setTimeout(() => playTone(note, "square", 0.2), i * 100);
    });
  }, [playTone, isMuted]);

  return {
    isMuted,
    toggleMute,
    playClick,
    playConfirm,
    playSuccess,
  };
}
