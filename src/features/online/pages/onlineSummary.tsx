import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { collection, doc, getDocs, onSnapshot, updateDoc } from "firebase/firestore";
import { Home, RotateCcw, Sparkles, Trophy, Users } from "lucide-react";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../../context/AuthContext";
import { inferUserSide, saveUserDebate } from "../../../lib/userDebates";

interface Speaker {
  id: string;
  name: string;
}

interface RoomSummary {
  topic: string;
  forSpeakers: Speaker[];
  againstSpeakers: Speaker[];
  round?: number;
  rounds?: number;
  turnIndex?: number;
  turns?: { name: string; side: "for" | "against"; round: number }[];
  winner?: "for" | "against" | null;
}

interface VoteResults {
  for: number;
  against: number;
}

export function OnlineSummary() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [room, setRoom] = useState<RoomSummary | null>(null);
  const [votes, setVotes] = useState<VoteResults>({ for: 0, against: 0 });
  const [declaring, setDeclaring] = useState<"for" | "against" | null>(null);

  useEffect(() => {
    if (!roomCode) return;
    const roomRef = doc(db, "rooms", roomCode);
    const unsubscribeRoom = onSnapshot(roomRef, (snap) => {
      if (snap.exists()) {
        setRoom(snap.data() as RoomSummary);
      }
    });

    const loadVotes = async () => {
      const voteSnap = await getDocs(collection(db, "rooms", roomCode, "votes"));
      const nextVotes = { for: 0, against: 0 };
      voteSnap.forEach((voteDoc) => {
        const vote = voteDoc.data().vote;
        if (vote === "for" || vote === "against") {
          nextVotes[vote] += 1;
        }
      });
      setVotes(nextVotes);
    };

    loadVotes();
    return () => unsubscribeRoom();
  }, [roomCode]);

  const roundsCompleted = useMemo(() => {
    if (!room) return 0;
    if (typeof room.round === "number" && typeof room.rounds === "number") {
      return Math.min(room.round, room.rounds);
    }
    if (typeof room.turnIndex === "number" && room.turns?.length) {
      return Math.ceil(Math.min(room.turnIndex + 1, room.turns.length) / 2);
    }
    return room.rounds || 0;
  }, [room]);

  const declareWinner = async (winner: "for" | "against") => {
    if (!roomCode || !room || !user) return;
    setDeclaring(winner);
    try {
      await updateDoc(doc(db, "rooms", roomCode), { winner });
      await saveUserDebate(user, {
        id: `online-${roomCode}`,
        topic: room.topic,
        mode: "online",
        winner,
        userSide: inferUserSide(user, room.forSpeakers, room.againstSpeakers),
        rounds: roundsCompleted,
        durationSeconds: null,
        forSpeakers: room.forSpeakers,
        againstSpeakers: room.againstSpeakers,
      });
    } finally {
      setDeclaring(null);
    }
  };

  if (!room) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] noise-grain flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#C9A227]/30 border-t-[#C9A227] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#A89F8F]">Loading summary...</p>
        </div>
      </div>
    );
  }

  const winnerSpeakers = room.winner === "for" ? room.forSpeakers : room.againstSpeakers;

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-4">Online Debate Complete</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6] mb-4">
            Debate Summary
          </h1>
          <p className="text-[#A89F8F] italic max-w-2xl mx-auto">"{room.topic}"</p>
        </motion.div>

        <AnimatePresence>
          {room.winner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 rounded-2xl border border-[#C9A227]/30 bg-[#C9A227]/10 p-8 text-center"
            >
              <motion.div
                initial={{ rotate: -15, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 220 }}
                className="w-20 h-20 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/40 flex items-center justify-center mx-auto mb-5"
              >
                <Trophy className="w-10 h-10 text-[#C9A227]" />
              </motion.div>
              <div className="flex items-center justify-center gap-2 text-[#C9A227] mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest font-bold">Congratulations</span>
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-2">
                {room.winner === "for" ? "FOR the Motion" : "AGAINST the Motion"}
              </h2>
              <p className="text-[#A89F8F]">
                {winnerSpeakers.map((speaker) => speaker.name).join(", ")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2 bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-3">FOR</p>
                <div className="space-y-2">
                  {room.forSpeakers.map((speaker) => (
                    <p key={speaker.id} className="text-[#F5F1E6] bg-[#0B0B0B] rounded-xl px-4 py-3">
                      {speaker.name}
                    </p>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#6B1D1D] text-xs uppercase tracking-widest font-bold mb-3">AGAINST</p>
                <div className="space-y-2">
                  {room.againstSpeakers.map((speaker) => (
                    <p key={speaker.id} className="text-[#F5F1E6] bg-[#0B0B0B] rounded-xl px-4 py-3">
                      {speaker.name}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Users className="w-4 h-4 text-[#C9A227]" />
              <p className="text-[#A89F8F] text-xs uppercase tracking-widest">Results</p>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[#A89F8F]/60 text-xs uppercase tracking-widest mb-1">Rounds Completed</p>
                <p className="text-3xl font-serif font-bold text-[#F5F1E6]">{roundsCompleted}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#C9A227]/10 border border-[#C9A227]/20 p-4">
                  <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-1">FOR Votes</p>
                  <p className="text-3xl font-serif font-bold text-[#F5F1E6]">{votes.for}</p>
                </div>
                <div className="rounded-xl bg-[#6B1D1D]/10 border border-[#6B1D1D]/20 p-4">
                  <p className="text-[#A89F8F] text-xs uppercase tracking-widest mb-1">Against Votes</p>
                  <p className="text-3xl font-serif font-bold text-[#F5F1E6]">{votes.against}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!room.winner && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6 mb-8 text-center"
          >
            <p className="text-[#A89F8F] mb-5">Moderator, declare the winning side.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => declareWinner("for")}
                disabled={declaring !== null}
                className="py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold disabled:opacity-60"
              >
                {declaring === "for" ? "Declaring..." : "Declare FOR"}
              </button>
              <button
                onClick={() => declareWinner("against")}
                disabled={declaring !== null}
                className="py-4 rounded-xl border border-[#6B1D1D]/50 bg-[#6B1D1D]/20 text-[#F5F1E6] font-bold hover:bg-[#6B1D1D]/30 transition-all disabled:opacity-60"
              >
                {declaring === "against" ? "Declaring..." : "Declare AGAINST"}
              </button>
            </div>
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/mode")}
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
      </div>
    </div>
  );
}


