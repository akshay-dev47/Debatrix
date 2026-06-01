import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../../../context/AuthContext";
import { db } from "../../../lib/firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { TopicRollerOverlay } from "../../../app/components/TopicRollerOverlay";
import { TopicChatOverlay } from "../../../app/components/TopicChatOverlay";
import {
  ArrowLeft, Plus, Users, Hash, Wifi,
  Sparkles, RotateCcw, ChevronRight, Mic, X
} from "lucide-react";

interface Speaker { id: string; name: string; }

function generateRoomCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Something went wrong while creating the room.";
}

function withTimeout<T>(promise: Promise<T>, message: string, timeoutMs = 15000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error(message)), timeoutMs);
    }),
  ]);
}

export function OnlineLobby() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState<"choose" | "create" | "join">("choose");
  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState("");
  const [createError, setCreateError] = useState("");
  const [joinLoading, setJoinLoading] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);

  // Create room state
  const [topic, setTopic] = useState("");
  const [minutesPerTurn, setMinutesPerTurn] = useState(3);
  const [rounds, setRounds] = useState(4);
  const [forSpeakers, setForSpeakers] = useState<Speaker[]>([{ id: "f1", name: "" }]);
  const [againstSpeakers, setAgainstSpeakers] = useState<Speaker[]>([{ id: "a1", name: "" }]);
  const [showRoller, setShowRoller] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const canProceedStep1 = topic.trim().length > 0;
  const canProceedStep2 = forSpeakers.some(s => s.name.trim()) && againstSpeakers.some(s => s.name.trim());

  const addSpeaker = (side: "for" | "against") => {
    const id = `${side[0]}${Date.now()}`;
    if (side === "for" && forSpeakers.length < 3)
      setForSpeakers([...forSpeakers, { id, name: "" }]);
    else if (side === "against" && againstSpeakers.length < 3)
      setAgainstSpeakers([...againstSpeakers, { id, name: "" }]);
  };

  const removeSpeaker = (side: "for" | "against", id: string) => {
    if (side === "for") setForSpeakers(forSpeakers.filter(s => s.id !== id));
    else setAgainstSpeakers(againstSpeakers.filter(s => s.id !== id));
  };

  const updateName = (side: "for" | "against", id: string, name: string) => {
    if (side === "for")
      setForSpeakers(forSpeakers.map(s => s.id === id ? { ...s, name } : s));
    else
      setAgainstSpeakers(againstSpeakers.map(s => s.id === id ? { ...s, name } : s));
  };

  const handleCreateRoom = async () => {
    if (!user) return;
    setCreateLoading(true);
    setCreateError("");
    try {
      const roomCode = generateRoomCode();
      const forFiltered = forSpeakers
        .filter(s => s.name.trim())
        .map(s => ({ ...s, name: s.name.trim() }));
      const againstFiltered = againstSpeakers
        .filter(s => s.name.trim())
        .map(s => ({ ...s, name: s.name.trim() }));

      if (!topic.trim() || forFiltered.length === 0 || againstFiltered.length === 0) {
        setCreateError("Add a motion and at least one speaker on each side.");
        return;
      }

      const turns: { name: string; side: "for" | "against"; round: number }[] = [];
      for (let r = 1; r <= rounds; r++) {
        const fi = (r - 1) % forFiltered.length;
        const ai = (r - 1) % againstFiltered.length;
        turns.push({ name: forFiltered[fi].name, side: "for", round: r });
        turns.push({ name: againstFiltered[ai].name, side: "against", round: r });
      }
      await withTimeout(setDoc(doc(db, "rooms", roomCode), {
        topic: topic.trim(),
        hostId: user.uid,
        hostName: user.displayName || "Host",
        status: "waiting",
        createdAt: serverTimestamp(),
        forSpeakers: forFiltered,
        againstSpeakers: againstFiltered,
        rounds,
        minutesPerTurn,
        turns,
        currentSpeaker: turns[0].name,
        currentSide: turns[0].side,
        timeLeft: minutesPerTurn * 60,
        totalTime: minutesPerTurn * 60,
        isRunning: false,
        isPOI: false,
        phase: "prep",
        prepTimeLeft: 30,
        round: 1,
        turnIndex: 0,
        winner: null,
        startedAt: null,
      }), "Room creation is taking too long. Check Firestore rules, internet, or Firebase console permissions.");
      sessionStorage.setItem("debatrixOnlineRoomCode", roomCode);
      navigate(`/online/room/${roomCode}`);
    } catch (e) {
      console.error(e);
      setCreateError(getErrorMessage(e));
    } finally {
      setCreateLoading(false);
    }
  };

  const handleJoinRoom = async () => {
    if (!joinCode.trim()) return;
    setJoinLoading(true);
    setJoinError("");
    try {
      const snap = await getDoc(doc(db, "rooms", joinCode.trim()));
      if (!snap.exists()) {
        setJoinError("Room not found. Check the code and try again.");
        return;
      }
      const data = snap.data();
      if (data.status === "ended") {
        setJoinError("This debate has already ended.");
        return;
      }
      sessionStorage.setItem("debatrixOnlineRoomCode", joinCode.trim());
      navigate(`/online/room/${joinCode.trim()}`);
    } catch (e) {
      setJoinError("Something went wrong. Try again.");
    } finally {
      setJoinLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain pt-20 pb-16 px-4">
      <TopicRollerOverlay
        isOpen={showRoller}
        onSelect={(t) => { setTopic(t); setShowRoller(false); }}
        onClose={() => setShowRoller(false)}
      />
      <TopicChatOverlay
        isOpen={showChat}
        onSelect={(t) => { setTopic(t); setShowChat(false); }}
        onClose={() => setShowChat(false)}
      />

      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => mode === "choose" ? navigate("/mode") : setMode("choose")}
          className="flex items-center gap-2 text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {mode === "choose" ? "Back to Mode Selection" : "Back"}
        </button>

        {/* CHOOSE */}
        <AnimatePresence mode="wait">
          {mode === "choose" && (
            <motion.div
              key="choose"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Wifi className="w-5 h-5 text-[#C9A227]" />
                  <span className="text-[#C9A227] text-xs uppercase tracking-widest">Online Mode</span>
                </div>
                <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-3">
                  Online Debate
                </h1>
                <p className="text-[#A89F8F]">
                  Debate live with someone anywhere. Video call + synced timer.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMode("create")}
                  className="bg-[#1A1A1A] border-2 border-[#C9A227]/30 hover:border-[#C9A227] rounded-2xl p-8 text-left transition-all group"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center mb-6 group-hover:bg-[#C9A227]/20 transition-all">
                    <Plus className="w-7 h-7 text-[#C9A227]" />
                  </div>
                  <h2 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                    Create Room
                  </h2>
                  <p className="text-[#A89F8F] text-sm">
                    Set up a new debate room and share the code with your opponent.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[#C9A227] text-sm font-semibold group-hover:gap-3 transition-all">
                    Create <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMode("join")}
                  className="bg-[#1A1A1A] border-2 border-[#6B1D1D]/30 hover:border-[#6B1D1D] rounded-2xl p-8 text-left transition-all group"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#6B1D1D]/10 border border-[#6B1D1D]/20 flex items-center justify-center mb-6 group-hover:bg-[#6B1D1D]/20 transition-all">
                    <Hash className="w-7 h-7 text-[#F5F1E6]" />
                  </div>
                  <h2 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                    Join Room
                  </h2>
                  <p className="text-[#A89F8F] text-sm">
                    Enter a 6-digit room code to join an existing debate.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[#F5F1E6] text-sm font-semibold group-hover:gap-3 transition-all">
                    Join <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* JOIN */}
          {mode === "join" && (
            <motion.div
              key="join"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">Join Room</h1>
              <p className="text-[#A89F8F] mb-8">Enter the 6-digit code from the host.</p>

              <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-8">
                <input
                  type="text"
                  value={joinCode}
                  onChange={e => setJoinCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  onKeyDown={e => e.key === "Enter" && handleJoinRoom()}
                  placeholder="Enter 6-digit code"
                  className="w-full bg-[#0B0B0B] border border-[#C9A227]/20 rounded-xl px-6 py-4 text-[#F5F1E6] text-3xl font-serif font-bold text-center tracking-[0.5em] focus:border-[#C9A227]/50 focus:outline-none mb-4"
                  maxLength={6}
                  autoFocus
                />
                {joinError && (
                  <p className="text-red-400 text-sm text-center mb-4">{joinError}</p>
                )}
                <button
                  onClick={handleJoinRoom}
                  disabled={joinCode.length !== 6 || joinLoading}
                  className="w-full py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all disabled:opacity-30 disabled:scale-100"
                >
                  {joinLoading ? "Joining..." : "Join Debate"}
                </button>
              </div>
            </motion.div>
          )}

          {/* CREATE — 3 steps */}
          {mode === "create" && (
            <motion.div
              key="create"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              {/* Step indicator */}
              <div className="flex items-center gap-3 mb-8">
                {[1, 2, 3].map(s => (
                  <div key={s} className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 text-xs font-semibold tracking-widest uppercase ${step === s ? "text-[#C9A227]" : step > s ? "text-[#C9A227]/40" : "text-[#A89F8F]/30"}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step === s ? "border-[#C9A227] bg-[#C9A227]/10" : step > s ? "border-[#C9A227]/40" : "border-[#A89F8F]/20"}`}>
                        {s}
                      </div>
                      {s === 1 ? "Motion" : s === 2 ? "Speakers" : "Format"}
                    </div>
                    {s < 3 && <ChevronRight className="w-3 h-3 text-[#A89F8F]/20" />}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h1 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-2">Set the Motion</h1>
                    <p className="text-[#A89F8F] mb-6">The statement that will be debated.</p>

                    <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-5 mb-4">
                      <textarea
                        value={topic}
                        onChange={e => setTopic(e.target.value)}
                        placeholder="Type the motion here..."
                        rows={3}
                        className="w-full bg-[#0B0B0B] border border-[#C9A227]/20 rounded-xl px-4 py-3 text-[#F5F1E6] placeholder-[#A89F8F]/40 focus:outline-none resize-none text-lg focus:border-[#C9A227]/50"
                      />
                    </div>

                    <div className="flex gap-3 mb-6">
                      <button onClick={() => setShowChat(true)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/5 transition-all text-sm font-semibold">
                        <Sparkles className="w-4 h-4" /> Suggest Topics
                      </button>
                      <button onClick={() => setShowRoller(true)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/5 transition-all text-sm font-semibold">
                        <RotateCcw className="w-4 h-4" /> Surprise Me
                      </button>
                    </div>

                    <button onClick={() => setStep(2)} disabled={!canProceedStep1} className="w-full py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all disabled:opacity-30 disabled:scale-100 flex items-center justify-center gap-2">
                      Continue <ChevronRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h1 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-2">Add Speakers</h1>
                    <p className="text-[#A89F8F] mb-4">1-3 speakers per side.</p>

                    <div className="bg-[#C9A227]/5 border border-[#C9A227]/20 rounded-xl px-4 py-3 mb-6">
                      <p className="text-[#C9A227]/60 text-xs uppercase tracking-widest mb-1">Motion</p>
                      <p className="text-[#F5F1E6] text-sm italic">"{topic}"</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {[
                        { side: "for" as const, speakers: forSpeakers, color: "#C9A227", label: "FOR the Motion" },
                        { side: "against" as const, speakers: againstSpeakers, color: "#6B1D1D", label: "AGAINST the Motion" }
                      ].map(({ side, speakers, color, label }) => (
                        <div key={side} className="bg-[#1A1A1A] rounded-xl border p-4" style={{ borderColor: `${color}33` }}>
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                            <h3 className="text-xs font-bold tracking-widest uppercase" style={{ color }}>{label}</h3>
                          </div>
                          <div className="space-y-2">
                            {speakers.map((s, i) => (
                              <div key={s.id} className="flex gap-2 items-center">
                                <Mic className="w-3 h-3 flex-shrink-0" style={{ color }} />
                                <input
                                  type="text"
                                  value={s.name}
                                  onChange={e => updateName(side, s.id, e.target.value)}
                                  placeholder={`Speaker ${i + 1}`}
                                  className="flex-1 bg-[#0B0B0B] border border-[#C9A227]/20 rounded-lg px-3 py-2 text-[#F5F1E6] placeholder-[#A89F8F]/30 focus:outline-none text-sm"
                                />
                                {i > 0 && (
                                  <button aria-label="Remove" onClick={() => removeSpeaker(side, s.id)} className="w-6 h-6 rounded-lg bg-[#6B1D1D]/20 text-[#6B1D1D] flex items-center justify-center flex-shrink-0">
                                    <X className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                          {speakers.length < 3 && (
                            <button onClick={() => addSpeaker(side)} className="mt-3 w-full py-2 border border-dashed rounded-lg text-xs transition-all" style={{ borderColor: `${color}40`, color: `${color}80` }}>
                              + Add speaker
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button onClick={() => setStep(1)} className="px-6 py-4 rounded-xl border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] transition-all flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button onClick={() => setStep(3)} disabled={!canProceedStep2} className="flex-1 py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold hover:scale-[1.02] transition-all disabled:opacity-30 disabled:scale-100 flex items-center justify-center gap-2">
                        Continue <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h1 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-2">Set the Format</h1>
                    <p className="text-[#A89F8F] mb-6">Configure timing and rounds.</p>

                    <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-6 mb-6 space-y-6">
                      {[
                        { label: "Minutes per Turn", value: minutesPerTurn, min: 1, max: 10, set: setMinutesPerTurn, options: [1,2,3,4,5] },
                        { label: "Number of Rounds", value: rounds, min: 1, max: 8, set: setRounds, options: [2,3,4,5,6] }
                      ].map(({ label, value, min, max, set, options }) => (
                        <div key={label}>
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-[#F5F1E6] font-semibold text-sm">{label}</span>
                            <span className="ml-auto text-2xl font-serif font-bold text-[#C9A227]">{value}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <button aria-label="Decrease" onClick={() => set(Math.max(min, value - 1))} className="w-9 h-9 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold">−</button>
                            <div className="flex-1 flex gap-1">
                              {options.map(n => (
                                <button key={n} onClick={() => set(n)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${value === n ? "bg-[#C9A227] text-[#0B0B0B]" : "bg-[#0B0B0B] text-[#A89F8F] hover:text-[#C9A227]"}`}>{n}</button>
                              ))}
                            </div>
                            <button aria-label="Increase" onClick={() => set(Math.min(max, value + 1))} className="w-9 h-9 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold">+</button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button onClick={() => setStep(2)} className="px-6 py-4 rounded-xl border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] transition-all flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button onClick={handleCreateRoom} disabled={createLoading} className="flex-1 py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                        <Users className="w-5 h-5" />
                        {createLoading ? "Creating Room..." : "Create Room"}
                      </button>
                    </div>
                    {createError && (
                      <p className="mt-4 rounded-xl border border-[#6B1D1D]/40 bg-[#6B1D1D]/20 px-4 py-3 text-sm text-[#F5F1E6]">
                        {createError}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


