import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Play, Pause, RotateCcw, ChevronRight,
  Zap, Square, Monitor, Clock, SkipForward
} from "lucide-react";

interface Speaker { id: string; name: string; }
interface DebateConfig {
  topic: string;
  minutesPerTurn: number;
  rounds: number;
  forSpeakers: Speaker[];
  againstSpeakers: Speaker[];
  startedAt: number;
}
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
  speakerIndex: number;
  turnIndex: number;
}

function buildTurnOrder(config: DebateConfig) {
  const turns: { name: string; side: "for" | "against"; round: number }[] = [];
  for (let r = 1; r <= config.rounds; r++) {
    const forIdx = (r - 1) % config.forSpeakers.length;
    const againstIdx = (r - 1) % config.againstSpeakers.length;
    turns.push({ name: config.forSpeakers[forIdx].name, side: "for", round: r });
    turns.push({ name: config.againstSpeakers[againstIdx].name, side: "against", round: r });
  }
  return turns;
}

function useGong() {
  return useCallback(() => {
    try {
      const audio = new Audio("/Sounds/End_sound_Last_7_seconds.mp3");
      audio.play();
    } catch (e) {}
  }, []);
}

export function OfflineModeratorView() {
  const navigate = useNavigate();
  const [config, setConfig] = useState<DebateConfig | null>(null);
  const [state, setState] = useState<DebateState | null>(null);
  const [notes, setNotes] = useState("");
  const [turns, setTurns] = useState<{ name: string; side: "for" | "against"; round: number }[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playGong = useGong();

  useEffect(() => {
    const raw = sessionStorage.getItem("debatrixDebateConfig");
    if (!raw) { navigate("/offline/setup"); return; }
    const cfg: DebateConfig = JSON.parse(raw);
    setConfig(cfg);
    const turnOrder = buildTurnOrder(cfg);
    setTurns(turnOrder);
    const initial: DebateState = {
      topic: cfg.topic,
      round: 1,
      totalRounds: cfg.rounds,
      currentSpeaker: turnOrder[0].name,
      currentSide: turnOrder[0].side,
      timeLeft: cfg.minutesPerTurn * 60,
      totalTime: cfg.minutesPerTurn * 60,
      isRunning: false,
      isPOI: false,
      phase: "prep",
      prepTimeLeft: 30,
      speakerIndex: 0,
      turnIndex: 0,
    };
    setState(initial);
    sessionStorage.setItem("debatrixDebateState", JSON.stringify(initial));
  }, [navigate]);

  useEffect(() => {
    if (state) sessionStorage.setItem("debatrixDebateState", JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (!state) return;
    if (timerRef.current) clearInterval(timerRef.current);

    if (state.phase === "prep" && state.isRunning) {
      timerRef.current = setInterval(() => {
        setState(prev => {
          if (!prev) return prev;
          if (prev.prepTimeLeft <= 1) {
            clearInterval(timerRef.current!);
            return { ...prev, phase: "speaking", prepTimeLeft: 30, isRunning: false };
          }
          return { ...prev, prepTimeLeft: prev.prepTimeLeft - 1 };
        });
      }, 1000);
    }

    if (state.phase === "speaking" && state.isRunning) {
      timerRef.current = setInterval(() => {
        setState(prev => {
          if (!prev) return prev;
          if (prev.timeLeft <= 1) {
            clearInterval(timerRef.current!);
            playGong();
            return { ...prev, timeLeft: 0, isRunning: false };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [state?.isRunning, state?.phase, playGong]);

  const toggleTimer = () => setState(prev => prev ? { ...prev, isRunning: !prev.isRunning } : prev);

  const resetTimer = () => {
    if (!config) return;
    setState(prev => prev ? { ...prev, timeLeft: config.minutesPerTurn * 60, isRunning: false } : prev);
  };

  const triggerPOI = () => {
    setState(prev => prev ? { ...prev, isPOI: true } : prev);
    setTimeout(() => setState(prev => prev ? { ...prev, isPOI: false } : prev), 3000);
  };

  const skipPrep = () => setState(prev => prev ? { ...prev, phase: "speaking", isRunning: false } : prev);

  const nextTurn = () => {
    if (!config || !state) return;
    const nextIndex = state.turnIndex + 1;
    if (nextIndex >= turns.length) {
      endDebate();
      return;
    }
    const next = turns[nextIndex];
    setState({
      ...state,
      turnIndex: nextIndex,
      round: next.round,
      currentSpeaker: next.name,
      currentSide: next.side,
      timeLeft: config.minutesPerTurn * 60,
      totalTime: config.minutesPerTurn * 60,
      isRunning: false,
      isPOI: false,
      phase: "prep",
      prepTimeLeft: 30,
    });
  };

  const endDebate = () => {
    if (!config) return;
    const summary = {
      topic: config.topic,
      rounds: config.rounds,
      forSpeakers: config.forSpeakers,
      againstSpeakers: config.againstSpeakers,
      duration: Math.floor((Date.now() - config.startedAt) / 1000),
    };
    sessionStorage.setItem("debatrixSummary", JSON.stringify(summary));
    navigate("/offline/summary");
  };

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const isLow = state ? state.timeLeft <= 10 && state.phase === "speaking" : false;
  const isUrgent = state ? state.timeLeft <= 30 && state.timeLeft > 10 && state.phase === "speaking" : false;
  const timerColor = isLow ? "#DC2626" : isUrgent ? "#F59E0B" : "#C9A227";
  const progress = state ? (state.timeLeft / state.totalTime) * 100 : 100;

  if (!state || !config) return null;

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0B0B0B]/95 backdrop-blur border-b border-[#C9A227]/10 px-6 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[#C9A227] text-xs font-semibold tracking-widest uppercase">
              Moderator Control
            </span>
            <span className="text-[#A89F8F]/40 text-xs">
              Round {state.round}/{state.totalRounds}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.open("/offline/display", "_blank")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] transition-all text-xs"
            >
              <Monitor className="w-3 h-3" />
              Display
            </button>
            <button
              onClick={endDebate}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6B1D1D]/20 border border-[#6B1D1D]/30 text-[#6B1D1D] hover:bg-[#6B1D1D]/30 transition-all text-xs"
            >
              <Square className="w-3 h-3" />
              End
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">

        {/* Topic */}
        <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 px-5 py-3">
          <p className="text-[#A89F8F]/50 text-xs uppercase tracking-widest mb-1">Motion</p>
          <p className="text-[#F5F1E6] text-sm italic">"{state.topic}"</p>
          <div className="flex gap-1.5 mt-3">
            {Array.from({ length: state.totalRounds }).map((_, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full transition-all ${
                i < state.round - 1 ? "bg-[#C9A227]" :
                i === state.round - 1 ? "bg-[#C9A227]/50" : "bg-[#C9A227]/10"
              }`} />
            ))}
          </div>
        </div>

        {/* Current speaker card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={state.turnIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`rounded-xl border-2 px-5 py-4 ${
              state.currentSide === "for"
                ? "bg-[#C9A227]/5 border-[#C9A227]/30"
                : "bg-[#6B1D1D]/5 border-[#6B1D1D]/30"
            }`}
          >
            <p className={`text-xs uppercase tracking-widest font-bold mb-1 ${
              state.currentSide === "for" ? "text-[#C9A227]" : "text-[#6B1D1D]"
            }`}>
              {state.phase === "prep" ? "Preparing" : "Speaking"} —{" "}
              {state.currentSide === "for" ? "FOR the Motion" : "AGAINST the Motion"}
            </p>
            <p className="text-2xl font-serif font-bold text-[#F5F1E6]">
              {state.currentSpeaker}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* PREP PHASE */}
        {state.phase === "prep" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-5 text-center"
          >
            <p className="text-[#A89F8F] text-xs uppercase tracking-widest mb-2">
              Preparation Time
            </p>
            <p className="text-6xl font-serif font-bold text-[#C9A227]/70 mb-4">
              {state.prepTimeLeft}
              <span className="text-2xl text-[#A89F8F]/40">s</span>
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={toggleTimer}
                className="px-5 py-2 rounded-lg gold-gradient text-[#0B0B0B] font-bold text-sm"
              >
                {state.isRunning ? "Pause" : "Start Countdown"}
              </button>
              <button
                onClick={skipPrep}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] text-sm transition-all"
              >
                <SkipForward className="w-4 h-4" />
                Skip
              </button>
            </div>
          </motion.div>
        )}

        {/* SPEAKING PHASE */}
        {state.phase === "speaking" && (
          <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-5">
            {/* Progress */}
            <div className="w-full h-1.5 bg-[#0B0B0B] rounded-full mb-4 overflow-hidden">
              <motion.div
                className="h-full rounded-full transition-colors duration-500"
                style={{ width: `${progress}%`, background: timerColor }}
              />
            </div>

            {/* Timer */}
            <div className="text-center mb-5">
              <motion.span
                animate={isLow && state.isRunning ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="font-serif font-bold tabular-nums transition-colors duration-500"
                style={{
                  fontSize: "5rem",
                  color: timerColor,
                  display: "block",
                  lineHeight: 1,
                }}
              >
                {formatTime(state.timeLeft)}
              </motion.span>
              <p className="text-[#A89F8F]/40 text-xs mt-1">remaining</p>
            </div>

            {/* Controls */}
            <div className="flex gap-3">
              <button
                aria-label="Reset timer"
                onClick={resetTimer}
                className="w-12 h-12 rounded-xl border border-[#C9A227]/20 text-[#C9A227]/60 hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all flex items-center justify-center"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={toggleTimer}
                className={`flex-1 h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  state.isRunning
                    ? "bg-[#1A1A1A] border-2 border-[#6B1D1D]/40 text-[#F5F1E6] hover:border-[#6B1D1D]"
                    : "gold-gradient text-[#0B0B0B] hover:scale-[1.02]"
                }`}
              >
                {state.isRunning
                  ? <><Pause className="w-5 h-5" /> Pause</>
                  : <><Play className="w-5 h-5" /> Start Timer</>
                }
              </button>
              <button
                onClick={triggerPOI}
                title="Signal Point of Information"
                className={`w-12 h-12 rounded-xl border-2 transition-all flex items-center justify-center ${
                  state.isPOI
                    ? "bg-[#C9A227] border-[#C9A227] text-[#0B0B0B]"
                    : "border-[#C9A227]/20 text-[#C9A227]/60 hover:border-[#C9A227]/50 hover:text-[#C9A227]"
                }`}
              >
                <Zap className="w-5 h-5" />
              </button>
            </div>

            <AnimatePresence>
              {state.isPOI && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-[#C9A227] text-sm font-semibold mt-3 animate-pulse"
                >
                  ⚡ POI Requested — signaled on display
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Next turn button */}
        <button
          onClick={nextTurn}
          className="w-full py-4 rounded-xl border-2 border-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/5 hover:border-[#C9A227]/40 transition-all flex items-center justify-center gap-2 font-semibold"
        >
          {state.turnIndex < turns.length - 1 ? (
            <>
              <ChevronRight className="w-5 h-5" />
              Next Turn
              <span className="text-xs text-[#A89F8F] font-normal ml-1">
                → {turns[state.turnIndex + 1]?.name} ({turns[state.turnIndex + 1]?.side === "for" ? "FOR" : "AGN"})
              </span>
            </>
          ) : (
            <>End Debate & View Summary</>
          )}
        </button>

        {/* Speaking order */}
        <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-3.5 h-3.5 text-[#C9A227]/60" />
            <h3 className="text-[#A89F8F] text-xs uppercase tracking-widest">Speaking Order</h3>
          </div>
          <div className="space-y-1.5">
            {turns.map((t, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  i === state.turnIndex
                    ? t.side === "for"
                      ? "bg-[#C9A227]/10 border border-[#C9A227]/20"
                      : "bg-[#6B1D1D]/10 border border-[#6B1D1D]/20"
                    : "border border-transparent"
                }`}
              >
                <span className={`text-xs w-6 text-center ${
                  i < state.turnIndex ? "text-[#A89F8F]/20" :
                  i === state.turnIndex ? t.side === "for" ? "text-[#C9A227]" : "text-[#6B1D1D]" :
                  "text-[#A89F8F]/30"
                }`}>
                  R{t.round}
                </span>
                <span className={`flex-1 ${
                  i < state.turnIndex ? "text-[#A89F8F]/25 line-through" :
                  i === state.turnIndex ? "text-[#F5F1E6] font-semibold" :
                  "text-[#A89F8F]/50"
                }`}>
                  {t.name}
                </span>
                <span className={`text-xs uppercase tracking-widest ${
                  t.side === "for" ? "text-[#C9A227]/50" : "text-[#6B1D1D]/60"
                }`}>
                  {t.side === "for" ? "FOR" : "AGN"}
                </span>
                {i === state.turnIndex && (
                  <span className="text-[#C9A227] text-xs">●</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 p-4">
          <h3 className="text-[#A89F8F] text-xs uppercase tracking-widest mb-3">
            Moderator Notes
          </h3>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Observations, scores, reminders..."
            rows={3}
            className="w-full bg-[#0B0B0B] border border-[#C9A227]/10 rounded-lg px-3 py-2 text-[#F5F1E6] placeholder-[#A89F8F]/20 focus:border-[#C9A227]/30 focus:outline-none resize-none text-sm"
          />
        </div>
      </div>
    </div>
  );
}


