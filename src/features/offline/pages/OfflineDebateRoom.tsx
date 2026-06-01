import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Crown, Clock, ChevronRight, Square, RotateCcw, FileText, Award } from "lucide-react";

interface Participant {
  name: string;
  role: string;
}

interface DebateConfig {
  topic: string;
  timePerTurn: number;
  rounds: number;
  proposition: Participant[];
  opposition: Participant[];
}

export function OfflineDebateRoom() {
  const navigate = useNavigate();
  const [config, setConfig] = useState<DebateConfig | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [currentSide, setCurrentSide] = useState<"proposition" | "opposition">("proposition");
  const [currentSpeakerIdx, setCurrentSpeakerIdx] = useState(0);
  const [notes, setNotes] = useState("");
  const [debateEnded, setDebateEnded] = useState(false);
  const [winner, setWinner] = useState<"proposition" | "opposition" | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("offlineDebateConfig");
    if (!stored) { navigate("/offline/setup"); return; }
    const cfg: DebateConfig = JSON.parse(stored);
    setConfig(cfg);
    setTimeLeft(cfg.timePerTurn);
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((p) => {
          if (p <= 1) {
            setIsRunning(false);
            return 0;
          }
          return p - 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const nextTurn = () => {
    if (!config) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimeLeft(config.timePerTurn);

    if (currentSide === "proposition") {
      setCurrentSide("opposition");
      setCurrentSpeakerIdx(0);
    } else {
      if (currentRound >= config.rounds) {
        setDebateEnded(true);
        return;
      }
      setCurrentRound((r) => r + 1);
      setCurrentSide("proposition");
      setCurrentSpeakerIdx(0);
    }
  };

  const endDebate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setDebateEnded(true);
  };

  const resetTimer = () => {
    if (!config) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimeLeft(config.timePerTurn);
  };

  const progress = config ? (timeLeft / config.timePerTurn) * 100 : 100;
  const circumference = 2 * Math.PI * 90;

  if (!config) return null;

  const currentSpeaker = currentSide === "proposition"
    ? config.proposition[currentSpeakerIdx]
    : config.opposition[currentSpeakerIdx];

  // Ended screen
  if (debateEnded) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-4 noise-grain">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full text-center"
        >
          <Award className="w-20 h-20 text-[#C9A227] mx-auto mb-6" />
          <h1 className="text-5xl font-serif font-bold text-[#F5F1E6] mb-4">Debate Complete</h1>
          <p className="text-[#A89F8F] mb-10 text-lg">"{config.topic}"</p>

          {!winner ? (
            <div className="bg-[#1A1A1A] border border-[#C9A227]/20 rounded-2xl p-8 mb-8">
              <p className="text-[#C9A227] mb-6 font-semibold">Declare the winner:</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setWinner("proposition")}
                  className="px-6 py-4 rounded-xl bg-[#C9A227]/20 border-2 border-[#C9A227] text-[#C9A227] font-bold hover:bg-[#C9A227]/30 transition-all"
                >
                  FOR wins
                  <p className="text-xs font-normal mt-1 text-[#A89F8F]">{config.proposition.map(p => p.name).join(", ")}</p>
                </button>
                <button
                  onClick={() => setWinner("opposition")}
                  className="px-6 py-4 rounded-xl bg-[#6B1D1D]/20 border-2 border-[#6B1D1D] text-[#F5F1E6] font-bold hover:bg-[#6B1D1D]/30 transition-all"
                >
                  AGAINST wins
                  <p className="text-xs font-normal mt-1 text-[#A89F8F]">{config.opposition.map(p => p.name).join(", ")}</p>
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#C9A227]/20 to-[#1A1A1A] border-2 border-[#C9A227] rounded-2xl p-8 mb-8"
            >
              <Crown className="w-12 h-12 text-[#C9A227] mx-auto mb-4" />
              <p className="text-[#C9A227] text-sm tracking-widest uppercase mb-2">Winner</p>
              <h2 className="text-3xl font-serif font-bold text-[#F5F1E6]">
                {winner === "proposition"
                  ? config.proposition.map(p => p.name).join(" & ")
                  : config.opposition.map(p => p.name).join(" & ")}
              </h2>
              <p className="text-[#A89F8F] mt-2">
                {winner === "proposition" ? "FOR the Motion" : "AGAINST the Motion"}
              </p>
            </motion.div>
          )}

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate("/offline/setup")}
              className="px-8 py-3 rounded-xl border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
            >
              New Debate
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-8 py-3 rounded-xl gold-gradient text-[#0B0B0B] font-bold hover:scale-105 transition-transform"
            >
              Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20 pb-8 noise-grain">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1A1A1A] border border-[#C9A227]/20 rounded-2xl px-8 py-5 mb-6 flex items-center justify-between flex-wrap gap-4"
        >
          <div className="flex items-center gap-3">
            <Crown className="w-5 h-5 text-[#C9A227]" />
            <span className="text-[#C9A227] text-sm font-semibold">Oxford Style</span>
            <span className="text-[#A89F8F]/40">•</span>
            <span className="text-[#A89F8F] text-sm">Offline Mode</span>
          </div>
          <h2 className="text-[#F5F1E6] font-serif font-bold text-center flex-1 px-4">
            "{config.topic}"
          </h2>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A227]/10 border border-[#C9A227]/30">
            <Clock className="w-4 h-4 text-[#C9A227]" />
            <span className="text-[#C9A227] text-sm font-semibold">
              Round {currentRound} / {config.rounds}
            </span>
          </div>
        </motion.div>

        {/* Main Oxford layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          {/* Proposition side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`bg-[#1A1A1A] rounded-2xl p-6 border-2 transition-all duration-500 ${
              currentSide === "proposition"
                ? "border-[#C9A227] shadow-[0_0_30px_rgba(201,162,39,0.2)]"
                : "border-[#C9A227]/10"
            }`}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#C9A227]" />
              <h3 className="text-[#C9A227] font-bold tracking-wide uppercase text-sm">For the Motion</h3>
              {currentSide === "proposition" && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="ml-auto px-2 py-0.5 rounded text-xs bg-[#C9A227] text-[#0B0B0B] font-bold"
                >
                  SPEAKING
                </motion.span>
              )}
            </div>
            <div className="space-y-4">
              {config.proposition.map((p, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border transition-all ${
                    currentSide === "proposition" && i === currentSpeakerIdx
                      ? "bg-[#C9A227]/10 border-[#C9A227]/50"
                      : "bg-[#0B0B0B] border-[#C9A227]/10"
                  }`}
                >
                  <p className="text-[#F5F1E6] font-semibold">{p.name || `Debater ${i + 1}`}</p>
                  <p className="text-[#A89F8F] text-xs mt-1">{p.role}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center — Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#C9A227]/20 flex flex-col items-center justify-center"
          >
            <p className="text-[#A89F8F] text-xs tracking-widest uppercase mb-2">
              {currentSide === "proposition" ? "Proposition" : "Opposition"} Speaking
            </p>
            <p className="text-[#C9A227] font-semibold mb-6 text-lg font-serif">
              {currentSpeaker?.name || "Debater"}
            </p>

            {/* Circular timer */}
            <div className="relative w-52 h-52 mb-8">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" fill="none" stroke="#1A1A1A" strokeWidth="10" />
                <circle
                  cx="100" cy="100" r="90" fill="none"
                  stroke={timeLeft < 30 ? "#6B1D1D" : "#C9A227"}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - (progress / 100) * circumference}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-5xl font-serif font-bold ${timeLeft < 30 ? "text-[#6B1D1D]" : "gold-text-gradient"}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>

            {/* Timer controls */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  isRunning
                    ? "bg-[#6B1D1D] text-[#F5F1E6] hover:bg-[#6B1D1D]/80"
                    : "gold-gradient text-[#0B0B0B] hover:scale-105"
                }`}
              >
                {isRunning ? <Square className="w-5 h-5" /> : "Start"}
              </button>
              <button
  onClick={resetTimer}
  aria-label="Reset timer"
  className="px-4 py-3 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
>
  <RotateCcw className="w-5 h-5" />
</button>
            </div>

            {/* Next turn */}
            <button
              onClick={nextTurn}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/20 transition-all w-full justify-center"
            >
              Next Turn
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Opposition side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`bg-[#1A1A1A] rounded-2xl p-6 border-2 transition-all duration-500 ${
              currentSide === "opposition"
                ? "border-[#6B1D1D] shadow-[0_0_30px_rgba(107,29,29,0.3)]"
                : "border-[#6B1D1D]/10"
            }`}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#6B1D1D]" />
              <h3 className="text-[#6B1D1D] font-bold tracking-wide uppercase text-sm">Against the Motion</h3>
              {currentSide === "opposition" && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="ml-auto px-2 py-0.5 rounded text-xs bg-[#6B1D1D] text-[#F5F1E6] font-bold"
                >
                  SPEAKING
                </motion.span>
              )}
            </div>
            <div className="space-y-4">
              {config.opposition.map((p, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border transition-all ${
                    currentSide === "opposition" && i === currentSpeakerIdx
                      ? "bg-[#6B1D1D]/10 border-[#6B1D1D]/50"
                      : "bg-[#0B0B0B] border-[#6B1D1D]/10"
                  }`}
                >
                  <p className="text-[#F5F1E6] font-semibold">{p.name || `Debater ${i + 1}`}</p>
                  <p className="text-[#A89F8F] text-xs mt-1">{p.role}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom — Notes + End */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 bg-[#1A1A1A] border border-[#C9A227]/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-[#C9A227]" />
              <h3 className="text-[#F5F1E6] font-semibold">Moderator Notes</h3>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Take notes during the debate..."
              className="w-full h-32 bg-[#0B0B0B] border border-[#C9A227]/20 rounded-xl p-4 text-[#F5F1E6] placeholder-[#A89F8F] focus:border-[#C9A227] focus:outline-none resize-none text-sm"
            />
          </div>
          <div className="bg-[#1A1A1A] border border-[#C9A227]/20 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-[#A89F8F] text-sm mb-2">Progress</p>
              <p className="text-[#F5F1E6] font-serif font-bold text-2xl mb-1">
                Round {currentRound} of {config.rounds}
              </p>
              <p className="text-[#A89F8F] text-sm">
                {currentSide === "proposition" ? "Proposition" : "Opposition"} speaking
              </p>
            </div>
            <button
              onClick={endDebate}
              className="w-full px-6 py-3 rounded-xl bg-[#6B1D1D]/20 border border-[#6B1D1D]/40 text-[#F5F1E6] hover:bg-[#6B1D1D]/40 transition-all mt-6 font-semibold"
            >
              End Debate
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

