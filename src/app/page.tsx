"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Trash2 } from "lucide-react";

export default function Home() {
  const [task, setTask] = useState("");
  const [isCommitted, setIsCommitted] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [mounted, setMounted] = useState(false);

  // Load state from localStorage on mount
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

  // Save state to localStorage whenever it changes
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
    // Optional: Confirm before clearing if not done? 
    // For simplicity/Micro vibe, just clear or maybe require a "Give Up" action.
    // But the main flow is "Done".
    setTask("");
    setInputValue("");
    setIsCommitted(false);
  };

  const handleComplete = () => {
    // Celebrate!
    setTask("");
    setInputValue("");
    setIsCommitted(false);
    // TODO: Add confetti or sound here later
  };

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-white text-black selection:bg-black selection:text-white">
      <div className="w-full max-w-2xl text-center">
        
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
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900">
                What is your <br/>
                <span className="text-black decoration-4 underline decoration-yellow-400 underline-offset-4">One Thing</span>?
              </h1>
              
              <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="e.g., Finish the presentation..."
                  className="w-full text-2xl md:text-3xl text-center border-b-2 border-gray-200 py-4 focus:outline-none focus:border-black transition-colors bg-transparent placeholder:text-gray-300"
                  autoFocus
                />
              </form>
              
              <p className="text-gray-400 text-sm md:text-base mt-8">
                Press Enter to commit
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="committed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
                  Right Now
                </p>
                <h2 className="text-5xl md:text-7xl font-extrabold text-black leading-tight break-words">
                  {task}
                </h2>
              </div>

              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={handleClear}
                  className="group flex items-center justify-center w-12 h-12 rounded-full border border-gray-200 hover:border-red-200 hover:bg-red-50 transition-all text-gray-400 hover:text-red-500"
                  title="Give Up / Delete"
                >
                  <Trash2 size={20} />
                </button>

                <button
                  onClick={handleComplete}
                  className="group flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-800 transition-all active:scale-95 shadow-xl hover:shadow-2xl"
                >
                  <Check size={24} />
                  <span>Done</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
