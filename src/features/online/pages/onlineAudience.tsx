import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { db } from "../../../lib/firebase";
import { doc, onSnapshot, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Zap, Trophy } from "lucide-react";

interface RoomState {
  topic: string;
  currentSpeaker: string;
  currentSide: "for" | "against";
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isPOI: boolean;
  phase: "prep" | "speaking" | "summary";
  prepTimeLeft: number;
  round: number;
  rounds: number;
  status: string;
  winner: string | null;
}

export function OnlineAudience() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const [room, setRoom] = useState<RoomState | null>(null);
  const [voted, setVoted] = useState<"for" | "against" | null>(null);
  const [voteCount, setVoteCount] = useState({ for: 0, against: 0 });

  useEffect(() => {
    if (!roomCode) return;
    const unsub = onSnapshot(doc(db, "rooms", roomCode), (snap) => {
      if (snap.exists()) setRoom(snap.data() as RoomState);
    });
    return () => unsub();
  }, [roomCode]);

  const handleVote = async (side: "for" | "against") => {
    if (voted || !roomCode) return;
    setVoted(side);
    await addDoc(collection(db, "rooms", roomCode, "votes"), {
      vote: side, votedAt: serverTimestamp()
    });
    setVoteCount(prev => ({ ...prev, [side]: prev[side] + 1 }));
  };

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const isLow = room ? room.timeLeft <= 10 && room.phase === "speaking" : false;
  const isUrgent = room ? room.timeLeft <= 30 && room.timeLeft > 10 && room.phase === "speaking" : false;
  const timerColor = isLow ? "#DC2626" : isUrgent ? "#F59E0B" : room?.currentSide === "for" ? "#C9A227" : "#F5F1E6";
  const progress = room ? (room.timeLeft / room.totalTime) * 100 : 100;

  if (!room) return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-[#C9A227]/30 border-t-[#C9A227] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#A89F8F]">Joining debate room...</p>
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden"
      style={{
        background: isLow
          ? "radial-gradient(ellipse at center, #1f0505 0%, #0B0B0B 60%)"
          : room.currentSide === "for"
          ? "radial-gradient(ellipse at 50% 100%, #1a1200 0%, #0B0B0B 60%)"
          : "radial-gradient(ellipse at 50% 100%, #120505 0%, #0B0B0B 60%)",
        transition: "background 1s ease"
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-6">
        <div>
          <p className="text-[#A89F8F]/40 text-xs uppercase tracking-widest">Audience View</p>
          <p className="text-[#C9A227] text-sm font-semibold">Room {roomCode}</p>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: room.rounds }).map((_, i) => (
            <div key={i} className="h-1.5 w-6 rounded-full transition-all" style={{
              background: i < room.round - 1 ? "#C9A227" : i === room.round - 1 ? "#C9A22760" : "#C9A22715"
            }} />
          ))}
          <span className="text-[#A89F8F]/60 text-xs ml-2">Round {room.round}/{room.rounds}</span>
        </div>
      </div>

      {/* Debate ended — voting */}
      {room.status === "ended" && (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <p className="text-[#C9A227] text-sm uppercase tracking-widest mb-4">Debate Complete</p>
            <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">Cast Your Vote</h1>
            <p className="text-[#A89F8F] mb-4 text-sm italic">"{room.topic}"</p>
            {!voted ? (
              <div className="flex gap-4 mt-8">
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleVote("for")} className="flex-1 py-6 rounded-2xl border-2 border-[#C9A227]/40 hover:border-[#C9A227] bg-[#C9A227]/10 transition-all">
                  <Trophy className="w-8 h-8 text-[#C9A227] mx-auto mb-2" />
                  <p className="text-[#C9A227] font-bold text-lg">FOR</p>
                  <p className="text-[#A89F8F] text-sm">the Motion</p>
                </motion.button>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleVote("against")} className="flex-1 py-6 rounded-2xl border-2 border-[#6B1D1D]/40 hover:border-[#6B1D1D] bg-[#6B1D1D]/10 transition-all">
                  <Trophy className="w-8 h-8 text-[#F5F1E6] mx-auto mb-2" />
                  <p className="text-[#F5F1E6] font-bold text-lg">AGAINST</p>
                  <p className="text-[#A89F8F] text-sm">the Motion</p>
                </motion.button>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-8">
                <p className="text-[#C9A227] text-2xl font-serif font-bold mb-2">Vote Submitted!</p>
                <p className="text-[#A89F8F]">You voted <span className="text-[#C9A227] font-semibold">{voted === "for" ? "FOR" : "AGAINST"}</span> the motion.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {/* Active debate */}
      {room.status !== "ended" && (
        <div className="flex-1 flex flex-col px-8 pt-4">
          {/* Topic */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-4">
            <p className="text-[#A89F8F]/30 text-xs uppercase tracking-widest mb-2">The Motion</p>
            <h2 className="font-serif font-bold text-[#F5F1E6] leading-tight max-w-3xl mx-auto" style={{ fontSize: "clamp(1.2rem, 3vw, 2.5rem)" }}>
              "{room.topic}"
            </h2>
          </motion.div>

          {/* Progress */}
          <div className="w-full h-1.5 bg-white/5 rounded-full mb-4 overflow-hidden">
            <motion.div className="h-full rounded-full" animate={{ width: `${progress}%` }} transition={{ duration: 0.8 }} style={{ background: timerColor }} />
          </div>

          {/* Main */}
          <div className="flex-1 flex flex-col items-center justify-center">
            {room.phase === "prep" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <p className="text-[#A89F8F]/60 text-lg uppercase tracking-widest mb-6">Next Speaker</p>
                <h3 className="font-serif font-bold mb-4" style={{ fontSize: "clamp(3rem, 10vw, 7rem)", color: room.currentSide === "for" ? "#C9A227" : "#F5F1E6" }}>
                  {room.currentSpeaker}
                </h3>
                <p className="text-xl font-semibold uppercase tracking-widest mb-8" style={{ color: room.currentSide === "for" ? "#C9A22799" : "#6B1D1D" }}>
                  {room.currentSide === "for" ? "▲ FOR" : "▼ AGAINST"} the Motion
                </p>
                <span className="font-serif font-bold tabular-nums" style={{ fontSize: "clamp(5rem, 15vw, 10rem)", color: "#A89F8F60" }}>
                  {room.prepTimeLeft}
                </span>
              </motion.div>
            )}

            {room.phase === "speaking" && (
              <div className="text-center w-full">
                <AnimatePresence mode="wait">
                  <motion.div key={room.currentSpeaker} initial={{ opacity: 0, x: room.currentSide === "for" ? -40 : 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mb-4">
                    <p className="text-lg font-semibold uppercase tracking-widest mb-2" style={{ color: room.currentSide === "for" ? "#C9A22780" : "#6B1D1D" }}>
                      {room.currentSide === "for" ? "▲ FOR" : "▼ AGAINST"} the Motion
                    </p>
                    <h3 className="font-serif font-bold" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", color: room.currentSide === "for" ? "#C9A227" : "#F5F1E6" }}>
                      {room.currentSpeaker}
                    </h3>
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  animate={isLow && room.isRunning ? { scale: [1, 1.03, 1], opacity: [1, 0.85, 1] } : { scale: 1, opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                >
                  <span className="font-serif font-bold tabular-nums leading-none" style={{ fontSize: "clamp(6rem, 20vw, 14rem)", color: timerColor, textShadow: `0 0 60px ${timerColor}40` }}>
                    {formatTime(room.timeLeft)}
                  </span>
                </motion.div>

                {!room.isRunning && room.timeLeft > 0 && (
                  <p className="text-[#A89F8F]/40 text-xl uppercase tracking-widest mt-4">— Paused —</p>
                )}
                {room.timeLeft === 0 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold uppercase tracking-widest mt-4" style={{ color: "#DC2626" }}>
                    Time's Up
                  </motion.p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* POI */}
      <AnimatePresence>
        {room.isPOI && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 px-10 py-5 rounded-2xl z-50"
            style={{ background: "#C9A227", boxShadow: "0 0 60px #C9A22780" }}
          >
            <Zap className="w-7 h-7 text-[#0B0B0B]" />
            <span className="text-2xl font-bold uppercase tracking-widest text-[#0B0B0B]">POI Requested</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="px-8 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: room.isRunning ? "#22C55E" : "#A89F8F", boxShadow: room.isRunning ? "0 0 8px #22C55E" : "none" }} />
          <span className="text-[#A89F8F]/30 text-xs uppercase tracking-widest">{room.isRunning ? "Live" : "Paused"}</span>
        </div>
        <p className="text-[#A89F8F]/20 text-xs">DEBATRIX</p>
      </div>
    </div>
  );
}

