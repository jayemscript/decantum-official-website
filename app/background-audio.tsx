"use client";

import { useEffect, useRef, useState } from "react";

export default function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.32;

    let disposed = false;
    let started = false;
    const start = async () => {
      if (disposed || started) return false;
      try {
        await audio.play();
        if (!disposed) {
          started = true;
          setPlaying(true);
          document.removeEventListener("pointerdown", start);
          document.removeEventListener("keydown", start);
        }
        return true;
      } catch {
        started = false;
        return false;
      }
    };

    void start();
    document.addEventListener("pointerdown", start, { passive: true });
    document.addEventListener("keydown", start);

    return () => {
      disposed = true;
      document.removeEventListener("pointerdown", start);
      document.removeEventListener("keydown", start);
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/sounds/bg-sound.mp3"
        autoPlay
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button className="sound-toggle" type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? "Pause background music" : "Play background music"}>
        <span className="sound-bars" aria-hidden="true"><i/><i/><i/><i/></span>
        <span>{playing ? "SOUND ON" : "SOUND OFF"}</span>
      </button>
    </>
  );
}
