"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import confetti from "canvas-confetti";
import { useTheme } from "next-themes";
import { useRetroSound } from "@/hooks/use-retro-sound";

export default function Home() {
  const [task, setTask] = useState("");
  const [isCommitted, setIsCommitted] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { isMuted, toggleMute, playClick, playConfirm, playSuccess } = useRetroSound();

  useEffect(() => {
    const savedTask = localStorage.getItem("one-thing-task");
    const savedCommitted = localStorage.getItem("one-thing-committed");

    if (savedTask) {
      setTask(savedTask);
      setInputValue(savedTask);
    }

    if (savedCommitted === "true") {
      setIsCommitted(true);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("one-thing-task", task);
    localStorage.setItem("one-thing-committed", isCommitted.toString());
  }, [task, isCommitted, mounted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTask(inputValue.trim());
      setIsCommitted(true);
    }
  };

  const handleClear = () => {
    setTask("");
    setInputValue("");
    setIsCommitted(false);
  };

  const handleComplete = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    setTask("");
    setInputValue("");
    setIsCommitted(false);
  };

  if (!mounted) return null;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-6 bg-background text-foreground transition-colors duration-300">
      {/* Controls */}
      <div className="absolute top-6 right-6 flex gap-2">
        <button
          onClick={() => {
            toggleMute();
            playClick();
          }}
          className={`nes-btn ${isMuted ? "is-error" : "is-success"} !p-2 !m-0 flex items-center justify-center`}
          aria-label="Toggle sound"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button
          onClick={() => {
            setTheme(theme === "dark" ? "light" : "dark");
            playClick();
          }}
          className="nes-btn is-primary !p-2 !m-0 flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      <div className="w-full max-w-2xl text-center">
        {/* Tamagotchi Pet */}
        <div className="mb-12 flex justify-center">
          {!isCommitted ? (
            <i className="nes-octocat animate"></i>
          ) : (
            <i className="nes-bcrikko"></i>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!isCommitted ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="nes-container with-title is-centered">
                <h1 className="title text-xl md:text-2xl">Quest Log</h1>
                <p className="mb-4 text-sm md:text-base">
                  What is your One Thing?
                </p>

                <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
                  <div className="nes-field">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="e.g. Save the Princess"
                      className="nes-input text-center"
                      autoFocus
                    />
                  </div>
                  <button type="submit" className="nes-btn is-primary mt-6">
                    Accept Quest
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="committed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="space-y-8 w-full"
            >
              <div className="nes-container with-title is-dark is-centered">
                <p className="title">Current Quest</p>
                <h2 className="text-2xl md:text-4xl my-8 leading-relaxed break-words text-white">
                  {task}
                </h2>
              </div>

              {/* Status Message from Pet */}
              <div className="nes-balloon from-left mb-8 text-black">
                <p>I am watching you...</p>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-8">
                <button onClick={handleClear} className="nes-btn is-error">
                  Give Up
                </button>

                <button onClick={handleComplete} className="nes-btn is-success">
                  Complete
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Retro Footer */}
      <div className="absolute bottom-4 text-xs text-gray-400 opacity-50">
        PRESS START TO PLAY
      </div>
    </main>
  );
}
