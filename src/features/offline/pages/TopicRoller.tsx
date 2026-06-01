import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Shuffle, Swords, Zap } from "lucide-react";

const TOPICS = [
  "AI will replace human jobs entirely",
  "Social media does more harm than good",
  "Universal Basic Income is necessary",
  "Climate responsibility lies with corporations",
  "Space exploration funding is justified",
  "Genetic engineering should be legal",
  "Free speech should have limits",
  "Cryptocurrency will replace traditional banking",
  "Online education is better than classroom learning",
  "Violent video games increase aggression",
  "Nuclear energy is the future of power",
  "Zoos should be abolished",
  "Death penalty should be abolished globally",
  "Governments should regulate AI development",
  "Remote work is better than office work",
  "Junk food should be taxed heavily",
  "Autonomous weapons should be banned",
  "Social media age limit should be 18+",
];

// ── VARIATION A: Single slot — flips fast, auto-stops with gold flash ──
function SlotA({ onSelect }: { onSelect: (t: string) => void }) {
  const [spinning, setSpinning] = useState(false);
  const [current, setCurrent] = useState(0);
  const [flash, setFlash] = useState(false);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countRef = useRef(0);

  const spin = () => {
    if (spinning) return;
    setDone(false);
    setFlash(false);
    setSpinning(true);
    countRef.current = 0;

    let speed = 60;
    const runInterval = () => {
      intervalRef.current = setInterval(() => {
        setCurrent((p) => (p + 1) % TOPICS.length);
        countRef.current++;
      }, speed);
    };

    runInterval();

    // Slow down after 1.5s
    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      speed = 160;
      runInterval();

      // Stop after another 1s
      timeoutRef.current = setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        const final = countRef.current % TOPICS.length;
        setCurrent(final);
        setSpinning(false);
        setDone(true);
        setFlash(true);
        setTimeout(() => setFlash(false), 800);
        onSelect(TOPICS[final]);
      }, 1000);
    }, 1500);
  };

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="bg-[#111] border border-[#C9A227]/30 rounded-2xl p-8 relative overflow-hidden">
      {/* Casino lights top */}
      <div className="flex justify-center gap-2 mb-6">
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full"
            animate={{ backgroundColor: spinning ? ["#C9A227", "#fff", "#C9A227"] : "#C9A227" }}
            transition={{ duration: 0.4, repeat: spinning ? Infinity : 0, delay: i * 0.07 }}
          />
        ))}
      </div>

      <p className="text-[#C9A227] text-xs tracking-widest uppercase text-center mb-6 font-bold">
        ── Slot A · Single Reel ──
      </p>

      {/* Slot window */}
      <div className={`relative mx-auto max-w-lg h-28 rounded-xl overflow-hidden border-4 mb-8 transition-all duration-300 ${flash ? "border-[#FFD700] shadow-[0_0_60px_rgba(255,215,0,0.8)]" : "border-[#C9A227]/60"}`}
        style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)" }}
      >
        {/* Inner shine lines */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-white/5 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/60 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/60 to-transparent pointer-events-none z-10" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ y: spinning ? -40 : 0, opacity: spinning ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: spinning ? 0.05 : 0.3 }}
            className="absolute inset-0 flex items-center justify-center px-8 text-center"
          >
            <p className={`font-serif text-xl font-bold leading-snug transition-colors duration-300 ${flash ? "text-[#FFD700]" : "text-[#F5F1E6]"}`}>
              {TOPICS[current]}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Center line indicators */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-px h-px bg-[#C9A227]/20 pointer-events-none" />
      </div>

      {/* Casino lights bottom */}
      <div className="flex justify-center gap-2 mb-6">
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full"
            animate={{ backgroundColor: spinning ? ["#C9A227", "#fff", "#C9A227"] : "#C9A227" }}
            transition={{ duration: 0.4, repeat: spinning ? Infinity : 0, delay: i * 0.07 + 0.2 }}
          />
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={spin}
          disabled={spinning}
          className={`flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-lg transition-all ${
            spinning
              ? "bg-[#333] text-[#666] cursor-not-allowed"
              : "gold-gradient text-[#0B0B0B] hover:scale-105 shadow-[0_0_20px_rgba(201,162,39,0.4)]"
          }`}
        >
          <Zap className="w-5 h-5" />
          {spinning ? "Spinning..." : done ? "Spin Again" : "Pull Lever"}
        </button>
      </div>
    </div>
  );
}

// ── VARIATION B: 3-column slot machine, stops one by one ──
function SlotB({ onSelect }: { onSelect: (t: string) => void }) {
  const [cols, setCols] = useState([0, 3, 7]);
  const [spinning, setSpinning] = useState([false, false, false]);
  const [locked, setLocked] = useState([false, false, false]);
  const [flash, setFlash] = useState(false);
  const intervals = useRef<(ReturnType<typeof setInterval> | null)[]>([null, null, null]);

  const stopCol = (colIdx: number, newLocked: boolean[], newSpinning: boolean[]) => {
    if (intervals.current[colIdx]) clearInterval(intervals.current[colIdx]!);
    newSpinning[colIdx] = false;
    newLocked[colIdx] = true;
    setSpinning([...newSpinning]);
    setLocked([...newLocked]);
  };

  const spin = () => {
    if (spinning.some(Boolean)) return;
    setFlash(false);
    const newLocked = [false, false, false];
    const newSpinning = [true, true, true];
    setLocked(newLocked);
    setSpinning(newSpinning);

    // Start all 3 spinning
    intervals.current = intervals.current.map((_, i) =>
      setInterval(() => {
        setCols((prev) => {
          const next = [...prev];
          next[i] = (next[i] + 1) % TOPICS.length;
          return next;
        });
      }, 80 + i * 20)
    );

    // Stop col 0 at 1.5s
    setTimeout(() => stopCol(0, newLocked, newSpinning), 1500);
    // Stop col 1 at 2.2s
    setTimeout(() => stopCol(1, newLocked, newSpinning), 2200);
    // Stop col 2 at 3s → show result
    setTimeout(() => {
      stopCol(2, newLocked, newSpinning);
      setFlash(true);
      setTimeout(() => setFlash(false), 800);
      setCols((prev) => {
        onSelect(TOPICS[prev[1]]);
        return prev;
      });
    }, 3000);
  };

  useEffect(() => () => intervals.current.forEach(i => i && clearInterval(i)), []);

  const SPLIT = (t: string) => {
    const words = t.split(" ");
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  };

  return (
    <div className="bg-[#111] border border-[#C9A227]/30 rounded-2xl p-8 relative overflow-hidden">
      <p className="text-[#C9A227] text-xs tracking-widest uppercase text-center mb-6 font-bold">
        ── Slot B · Triple Reel ──
      </p>

      {/* 3 reels */}
      <div className="flex gap-4 justify-center mb-8">
        {cols.map((colIdx, i) => {
          const [line1, line2] = SPLIT(TOPICS[colIdx]);
          return (
            <div key={i} className="flex flex-col gap-1 items-center">
              {/* Reel */}
              <div
                className={`w-36 h-28 rounded-xl border-4 overflow-hidden relative transition-all duration-300 ${
                  locked[i]
                    ? flash && i === 2
                      ? "border-[#FFD700] shadow-[0_0_40px_rgba(255,215,0,0.7)]"
                      : "border-[#C9A227]"
                    : "border-[#C9A227]/30"
                }`}
                style={{ background: "linear-gradient(180deg, #0a0a0a, #1a1a1a, #0a0a0a)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none z-10" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={colIdx}
                    initial={{ y: spinning[i] ? -30 : 0, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 30, opacity: 0 }}
                    transition={{ duration: spinning[i] ? 0.04 : 0.25 }}
                    className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
                  >
                    <p className="text-[#F5F1E6] text-xs font-serif font-bold leading-tight">{line1}</p>
                    <p className="text-[#C9A227] text-xs font-serif leading-tight">{line2}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              {/* Lock indicator */}
              <div className={`w-4 h-4 rounded-full mt-1 transition-all duration-300 ${locked[i] ? "bg-[#C9A227] shadow-[0_0_10px_rgba(201,162,39,0.6)]" : "bg-[#333]"}`} />
            </div>
          );
        })}
      </div>

      {/* Lever */}
      <div className="flex justify-center">
        <button
          onClick={spin}
          disabled={spinning.some(Boolean)}
          className={`flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-lg transition-all ${
            spinning.some(Boolean)
              ? "bg-[#333] text-[#666] cursor-not-allowed"
              : "gold-gradient text-[#0B0B0B] hover:scale-105 shadow-[0_0_20px_rgba(201,162,39,0.4)]"
          }`}
        >
          <Zap className="w-5 h-5" />
          {spinning.some(Boolean) ? "Spinning..." : "Pull Lever"}
        </button>
      </div>
    </div>
  );
}

// ── VARIATION C: Vertical drum, smooth deceleration ──
function SlotC({ onSelect }: { onSelect: (t: string) => void }) {
  const [offset, setOffset] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState(false);
  const offsetRef = useRef(0);
  const speedRef = useRef(0);
  const animRef = useRef<number | null>(null);
  const CARD_H = 96;
  const TOTAL_H = TOPICS.length * CARD_H;
  const display = [...TOPICS, ...TOPICS, ...TOPICS, ...TOPICS];

  const spin = () => {
    if (spinning) return;
    setDone(false);
    setFlash(false);
    setSpinning(true);
    speedRef.current = 18;
    let decelerating = false;

    // Start decelerating after 2s
    setTimeout(() => { decelerating = true; }, 2000);

    const animate = () => {
      if (decelerating) {
        speedRef.current *= 0.96;
        if (speedRef.current < 0.5) {
          const nearest = Math.round(offsetRef.current / CARD_H) * CARD_H;
          offsetRef.current = nearest;
          setOffset(nearest);
          const idx = Math.abs(Math.round(nearest / CARD_H)) % TOPICS.length;
          setSpinning(false);
          setDone(true);
          setFlash(true);
          setTimeout(() => setFlash(false), 800);
          onSelect(TOPICS[idx]);
          return;
        }
      }
      offsetRef.current -= speedRef.current;
      if (Math.abs(offsetRef.current) >= TOTAL_H) offsetRef.current += TOTAL_H;
      setOffset(offsetRef.current);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => () => { if (animRef.current) cancelAnimationFrame(animRef.current); }, []);

  return (
    <div className="bg-[#111] border border-[#C9A227]/30 rounded-2xl p-8">
      <p className="text-[#C9A227] text-xs tracking-widest uppercase text-center mb-6 font-bold">
        ── Slot C · Vertical Drum ──
      </p>

      <div className="relative mx-auto max-w-lg mb-8" style={{ height: `${CARD_H * 3}px` }}>
        {/* Fade top/bottom */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#111] to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#111] to-transparent z-10 pointer-events-none" />

        {/* Center highlight */}
        <div
          className={`absolute left-0 right-0 z-10 pointer-events-none transition-all duration-300 rounded-xl border-4 ${flash ? "border-[#FFD700] shadow-[0_0_50px_rgba(255,215,0,0.7)]" : "border-[#C9A227]/70"}`}
          style={{ top: CARD_H, height: CARD_H }}
        />

        {/* Drum */}
        <div className="overflow-hidden h-full rounded-xl border border-[#C9A227]/10"
          style={{ background: "linear-gradient(180deg, #0a0a0a, #1a1a1a, #0a0a0a)" }}
        >
          <div
            className="flex flex-col"
            style={{ transform: `translateY(${offset}px)`, willChange: "transform" }}
          >
            {display.map((topic, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 flex items-center justify-center px-8 text-center border-b border-[#C9A227]/10"
                style={{ height: `${CARD_H}px` }}
              >
                <p className="text-[#F5F1E6] text-sm font-serif leading-snug">{topic}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Side chrome lines */}
        <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A227]/40 to-transparent pointer-events-none" />
        <div className="absolute right-3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A227]/40 to-transparent pointer-events-none" />
      </div>

      <div className="flex justify-center">
        <button
          onClick={spin}
          disabled={spinning}
          className={`flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-lg transition-all ${
            spinning
              ? "bg-[#333] text-[#666] cursor-not-allowed"
              : "gold-gradient text-[#0B0B0B] hover:scale-105 shadow-[0_0_20px_rgba(201,162,39,0.4)]"
          }`}
        >
          <Zap className="w-5 h-5" />
          {spinning ? "Spinning..." : done ? "Spin Again" : "Pull Lever"}
        </button>
      </div>
    </div>
  );
}

// ── MAIN PAGE ──
export function TopicRoller() {
  const navigate = useNavigate();
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-12 noise-grain">
      <div className="max-w-3xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/10 mb-6">
            <Shuffle className="w-4 h-4 text-[#C9A227]" />
            <span className="text-[#C9A227] text-sm tracking-widest uppercase">Topic Randomizer</span>
          </div>
          <h1 className="text-5xl font-serif font-bold text-[#F5F1E6] mb-4">
            Spin the <span className="gold-text-gradient">Debate Wheel</span>
          </h1>
          <p className="text-[#A89F8F]">3 variations — pick your favourite</p>
        </motion.div>

        {/* Variations */}
        <div className="space-y-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <SlotA onSelect={setSelectedTopic} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <SlotB onSelect={setSelectedTopic} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <SlotC onSelect={setSelectedTopic} />
          </motion.div>
        </div>

        {/* Result */}
        {selectedTopic && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="mt-12">
            <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#1A1A1A] border-2 border-[#C9A227] rounded-2xl p-10 text-center">
              <p className="text-[#C9A227] text-sm tracking-widest uppercase mb-4">Selected Topic</p>
              <h2 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-8 leading-relaxed">
                "{selectedTopic}"
              </h2>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
                >
                  <Shuffle className="w-5 h-5" /> Spin Again
                </button>
                <button
                  onClick={() => navigate("/debate/new")}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl gold-gradient text-[#0B0B0B] font-bold hover:scale-105 transition-transform"
                >
                  <Swords className="w-5 h-5" /> Start Debate
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

