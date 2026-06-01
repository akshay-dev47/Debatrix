import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Zap } from "lucide-react";

interface DebateState {
  topic: string;
  round: number;
  totalRounds: number;
  currentSpeaker: string;
  currentSide: "for" | "against";
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isPOI: boolean;
  phase: "prep" | "speaking" | "summary";
  prepTimeLeft: number;
}

function useAudio() {
  const endSoundRef = useRef<HTMLAudioElement | null>(null);
  const soundStartedRef = useRef(false);

  const playEndSound = useCallback(() => {
    try {
      if (!soundStartedRef.current) {
        endSoundRef.current = new Audio("/Sounds/End_sound_Last_7_seconds.mp3");
        endSoundRef.current.play();
        soundStartedRef.current = true;
      }
    } catch (e) {}
  }, []);

  const stopEndSound = useCallback(() => {
    try {
      if (endSoundRef.current) {
        endSoundRef.current.pause();
        endSoundRef.current.currentTime = 0;
        soundStartedRef.current = false;
      }
    } catch (e) {}
  }, []);

  return { playEndSound, stopEndSound };
}

export function OfflineDisplayView() {
  const [state, setState] = useState<DebateState | null>(null);
  const prevTimeRef = useRef<number | null>(null);
  const prevTurnRef = useRef<string>("");
  const { playEndSound, stopEndSound } = useAudio();

  useEffect(() => {
    const poll = setInterval(() => {
      const raw = sessionStorage.getItem("debatrixDebateState");
      if (raw) {
        const newState: DebateState = JSON.parse(raw);
        setState(prev => {
          // New turn — stop any playing sound
          if (newState.currentSpeaker !== prevTurnRef.current) {
            stopEndSound();
            prevTurnRef.current = newState.currentSpeaker;
          }

          // Play end sound when last 7 seconds start
          if (
  newState.phase === "speaking" &&
  newState.isRunning &&
  newState.timeLeft <= 7 &&
  newState.timeLeft > 0 &&
  (prevTimeRef.current === null || prevTimeRef.current > 7)
) {
  playEndSound();
}

          prevTimeRef.current = newState.timeLeft;
          return newState;
        });
      }
    }, 500);
    return () => clearInterval(poll);
  }, [playEndSound, stopEndSound]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const isLow = state ? state.timeLeft <= 7 && state.phase === "speaking" && state.timeLeft > 0 : false;
  const isUrgent = state ? state.timeLeft <= 30 && state.timeLeft > 7 && state.phase === "speaking" : false;
  const progress = state ? (state.timeLeft / state.totalTime) * 100 : 100;
  const timerColor = isLow ? "#DC2626" : isUrgent ? "#F59E0B" : state?.currentSide === "for" ? "#C9A227" : "#F5F1E6";

  if (!state) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-20 h-20 border-2 border-[#C9A227]/20 border-t-[#C9A227] rounded-full"
        />
        <div className="text-center">
          <p className="text-[#F5F1E6] text-2xl font-serif mb-2">
            Waiting for debate to begin
          </p>
          <p className="text-[#A89F8F]/50 text-sm uppercase tracking-widest">
            This screen updates automatically
          </p>
        </div>
        <img src="/debatrix-logo.png" alt="Debatrix" className="h-10 w-auto opacity-20 mt-8" />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden relative"
      style={{
        background: isLow
          ? "radial-gradient(ellipse at center, #1f0505 0%, #0B0B0B 60%)"
          : state.currentSide === "for"
          ? "radial-gradient(ellipse at 50% 100%, #1a1200 0%, #0B0B0B 60%)"
          : "radial-gradient(ellipse at 50% 100%, #120505 0%, #0B0B0B 60%)",
        transition: "background 1s ease",
      }}
    >
      {/* Fullscreen button */}
      <button
        aria-label="Toggle fullscreen"
        onClick={toggleFullscreen}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-lg bg-[#1A1A1A]/80 border border-white/10 text-white/20 hover:text-white/60 transition-all flex items-center justify-center"
      >
        <Maximize2 className="w-4 h-4" />
      </button>

      {/* Top bar */}
      <div className="flex items-center justify-between px-10 pt-8">
        <img src="/debatrix-logo.png" alt="Debatrix" className="h-8 w-auto opacity-30" />
        <div className="flex items-center gap-3">
          {Array.from({ length: state.totalRounds }).map((_, i) => (
            <div
              key={i}
              className="h-1.5 w-8 rounded-full transition-all duration-700"
              style={{
                background: i < state.round - 1
                  ? "#C9A227"
                  : i === state.round - 1
                  ? "#C9A22780"
                  : "#C9A22715",
              }}
            />
          ))}
          <span className="text-[#A89F8F]/60 text-sm ml-2 uppercase tracking-widest">
            Round {state.round}/{state.totalRounds}
          </span>
        </div>
      </div>

      {/* PREP PHASE */}
      {state.phase === "prep" && (
        <div className="flex-1 flex flex-col items-center justify-center px-12 text-center">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#A89F8F]/60 text-lg uppercase tracking-[0.3em] mb-8"
          >
            Next Speaker
          </motion.p>
          <AnimatePresence mode="wait">
            <motion.div
              key={state.currentSpeaker}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -40 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="mb-6"
            >
              <h2
                className="font-serif font-bold leading-none mb-4"
                style={{
                  fontSize: "clamp(4rem, 12vw, 9rem)",
                  color: state.currentSide === "for" ? "#C9A227" : "#F5F1E6",
                }}
              >
                {state.currentSpeaker}
              </h2>
              <p
                className="text-2xl font-semibold uppercase tracking-[0.2em]"
                style={{ color: state.currentSide === "for" ? "#C9A22799" : "#6B1D1D" }}
              >
                {state.currentSide === "for" ? "▲ FOR the Motion" : "▼ AGAINST the Motion"}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="max-w-3xl mb-12 px-6 py-4 border border-white/5 rounded-2xl">
            <p className="text-[#A89F8F]/40 text-xs uppercase tracking-widest mb-2">The Motion</p>
            <p className="text-[#F5F1E6]/70 text-xl font-serif italic">"{state.topic}"</p>
          </div>

          <motion.div
            animate={{ scale: state.prepTimeLeft <= 5 ? [1, 1.05, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          >
            <span
              className="font-serif font-bold tabular-nums"
              style={{ fontSize: "clamp(6rem, 18vw, 14rem)", color: "#A89F8F80" }}
            >
              {state.prepTimeLeft}
            </span>
          </motion.div>
          <p className="text-[#A89F8F]/30 text-sm uppercase tracking-widest -mt-4">
            seconds to prepare
          </p>
        </div>
      )}

      {/* SPEAKING PHASE */}
      {state.phase === "speaking" && (
        <div className="flex-1 flex flex-col px-10 pt-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <p className="text-[#A89F8F]/30 text-xs uppercase tracking-[0.3em] mb-3">The Motion</p>
            <h2
              className="font-serif font-bold text-[#F5F1E6] leading-tight max-w-5xl mx-auto"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 3rem)" }}
            >
              "{state.topic}"
            </h2>
          </motion.div>

          <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "linear" }}
              style={{ background: timerColor }}
            />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentSpeaker}
                initial={{ opacity: 0, x: state.currentSide === "for" ? -60 : 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: state.currentSide === "for" ? 60 : -60 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="text-center mb-4"
              >
                <p
                  className="text-lg font-semibold uppercase tracking-[0.25em] mb-2"
                  style={{ color: state.currentSide === "for" ? "#C9A22780" : "#6B1D1D" }}
                >
                  {state.currentSide === "for" ? "▲ FOR the Motion" : "▼ AGAINST the Motion"}
                </p>
                <h3
                  className="font-serif font-bold leading-none"
                  style={{
                    fontSize: "clamp(3rem, 8vw, 6rem)",
                    color: state.currentSide === "for" ? "#C9A227" : "#F5F1E6",
                  }}
                >
                  {state.currentSpeaker}
                </h3>
              </motion.div>
            </AnimatePresence>

            {/* GIANT TIMER */}
            <motion.div
              animate={
                isLow && state.isRunning
                  ? { scale: [1, 1.03, 1], opacity: [1, 0.85, 1] }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="relative"
            >
              <div
                className="absolute inset-0 blur-3xl rounded-full opacity-20 transition-all duration-1000"
                style={{ background: timerColor }}
              />
              <span
                className="relative font-serif font-bold tabular-nums leading-none"
                style={{
                  fontSize: "clamp(8rem, 25vw, 20rem)",
                  color: timerColor,
                  transition: "color 0.5s ease",
                  textShadow: `0 0 80px ${timerColor}40`,
                }}
              >
                {formatTime(state.timeLeft)}
              </span>
            </motion.div>

            {!state.isRunning && state.timeLeft > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#A89F8F]/40 text-xl uppercase tracking-[0.3em] mt-4"
              >
                — Paused —
              </motion.p>
            )}
            {state.timeLeft === 0 && (
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-2xl font-bold uppercase tracking-widest mt-4"
                style={{ color: "#DC2626" }}
              >
                Time's Up
              </motion.p>
            )}
          </div>
        </div>
      )}

      {/* POI overlay */}
      <AnimatePresence>
        {state.isPOI && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 px-10 py-5 rounded-2xl z-50"
            style={{ background: "#C9A227", boxShadow: "0 0 60px #C9A22780" }}
          >
            <Zap className="w-7 h-7 text-[#0B0B0B]" />
            <span className="text-2xl font-bold uppercase tracking-[0.2em] text-[#0B0B0B]">
              POI Requested
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-10 pb-6 pt-4">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: state.isRunning ? "#22C55E" : "#A89F8F",
              boxShadow: state.isRunning ? "0 0 8px #22C55E" : "none",
            }}
          />
          <span className="text-[#A89F8F]/30 text-xs uppercase tracking-widest">
            {state.isRunning ? "Live" : "Paused"}
          </span>
        </div>
        <p className="text-[#A89F8F]/20 text-xs tracking-widest">DEBATRIX</p>
      </div>
    </div>
  );
}


