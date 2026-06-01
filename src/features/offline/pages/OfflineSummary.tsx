import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Trophy, RotateCcw, Home, Download } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { inferUserSide, saveUserDebate } from "../../../lib/userDebates";

interface SummaryData {
  topic: string;
  rounds: number;
  forSpeakers: { id: string; name: string }[];
  againstSpeakers: { id: string; name: string }[];
  duration: number;
}

export function OfflineSummary() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState<SummaryData | null>(null);
  const [winner, setWinner] = useState<"for" | "against" | null>(null);
  const [savingWinner, setSavingWinner] = useState<"for" | "against" | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("debatrixSummary");
    if (!raw) { navigate("/offline/setup"); return; }
    setData(JSON.parse(raw));
  }, [navigate]);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}m ${sec}s`;
  };

  const declareWinner = async (nextWinner: "for" | "against") => {
    if (!data || !user || savingWinner) return;
    setSavingWinner(nextWinner);
    try {
      await saveUserDebate(user, {
        id: `offline-${Date.now()}`,
        topic: data.topic,
        mode: "offline",
        winner: nextWinner,
        userSide: inferUserSide(user, data.forSpeakers, data.againstSpeakers),
        rounds: data.rounds,
        durationSeconds: data.duration,
        forSpeakers: data.forSpeakers,
        againstSpeakers: data.againstSpeakers,
      });
      setWinner(nextWinner);
    } catch (error) {
      console.error("Failed to save offline debate:", error);
      setWinner(nextWinner);
    } finally {
      setSavingWinner(null);
    }
  };

  if (!data) return null;

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain pt-16 pb-16 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">

        {!winner ? (
          // Declare winner screen
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-6">Debate Complete</p>
            <h1 className="text-5xl font-serif font-bold text-[#F5F1E6] mb-4">
              Declare the Winner
            </h1>
            <p className="text-[#A89F8F] mb-3 text-sm italic">"{data.topic}"</p>
            <p className="text-[#A89F8F] mb-12">
              Which side won the argument?
            </p>

            <div className="grid grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => declareWinner("for")}
                disabled={savingWinner !== null}
                className="bg-[#C9A227]/10 border-2 border-[#C9A227]/40 hover:border-[#C9A227] rounded-2xl p-8 text-center transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-[#C9A227]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A227]/30 transition-all">
                  <Trophy className="w-8 h-8 text-[#C9A227]" />
                </div>
                <p className="text-[#C9A227] font-bold uppercase tracking-widest text-sm mb-3">
                  FOR the Motion
                </p>
                <div className="space-y-1">
                  {data.forSpeakers.map(s => (
                    <p key={s.id} className="text-[#F5F1E6] text-sm">{s.name}</p>
                  ))}
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => declareWinner("against")}
                disabled={savingWinner !== null}
                className="bg-[#6B1D1D]/10 border-2 border-[#6B1D1D]/30 hover:border-[#6B1D1D] rounded-2xl p-8 text-center transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-[#6B1D1D]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6B1D1D]/30 transition-all">
                  <Trophy className="w-8 h-8 text-[#6B1D1D]" />
                </div>
                <p className="text-[#6B1D1D] font-bold uppercase tracking-widest text-sm mb-3">
                  AGAINST the Motion
                </p>
                <div className="space-y-1">
                  {data.againstSpeakers.map(s => (
                    <p key={s.id} className="text-[#F5F1E6] text-sm">{s.name}</p>
                  ))}
                </div>
              </motion.button>
            </div>
          </motion.div>
        ) : (
          // Winner declared screen
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 rounded-full bg-[#C9A227]/20 border-2 border-[#C9A227]/40 flex items-center justify-center mx-auto mb-8"
            >
              <Trophy className="w-12 h-12 text-[#C9A227]" />
            </motion.div>

            <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-3">Winner</p>
            <h1 className="text-5xl font-serif font-bold text-[#F5F1E6] mb-2">
              {winner === "for" ? "FOR the Motion" : "AGAINST the Motion"}
            </h1>
            <p className="text-2xl text-[#C9A227] font-semibold mb-8">
              {winner === "for"
                ? data.forSpeakers.map(s => s.name).join(", ")
                : data.againstSpeakers.map(s => s.name).join(", ")}
            </p>

            {/* Summary card */}
            <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6 mb-8 text-left space-y-4">
              <div>
                <p className="text-[#A89F8F]/60 text-xs uppercase tracking-widest mb-1">Motion</p>
                <p className="text-[#F5F1E6] italic">"{data.topic}"</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[#A89F8F]/60 text-xs uppercase tracking-widest mb-1">Rounds</p>
                  <p className="text-[#F5F1E6] font-bold text-xl">{data.rounds}</p>
                </div>
                <div>
                  <p className="text-[#A89F8F]/60 text-xs uppercase tracking-widest mb-1">Duration</p>
                  <p className="text-[#F5F1E6] font-bold text-xl">{formatDuration(data.duration)}</p>
                </div>
                <div>
                  <p className="text-[#A89F8F]/60 text-xs uppercase tracking-widest mb-1">Format</p>
                  <p className="text-[#F5F1E6] font-bold text-xl">Oxford</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[#C9A227]/60 text-xs uppercase tracking-widest mb-1">FOR</p>
                  {data.forSpeakers.map(s => (
                    <p key={s.id} className="text-[#F5F1E6] text-sm">{s.name}</p>
                  ))}
                </div>
                <div>
                  <p className="text-[#6B1D1D]/80 text-xs uppercase tracking-widest mb-1">AGAINST</p>
                  {data.againstSpeakers.map(s => (
                    <p key={s.id} className="text-[#F5F1E6] text-sm">{s.name}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/offline/setup")}
                className="flex-1 py-4 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center gap-2 font-semibold"
              >
                <RotateCcw className="w-4 h-4" />
                New Debate
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                Dashboard
              </button>
            </div>
            <button
              onClick={() => window.print()}
              className="w-full mt-3 py-3 rounded-xl border border-[#C9A227]/10 text-[#A89F8F]/60 hover:text-[#A89F8F] transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Download className="w-4 h-4" />
              Print / Save as PDF
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}


