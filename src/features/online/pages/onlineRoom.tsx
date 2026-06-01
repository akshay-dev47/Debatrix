import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../../../context/AuthContext";
import { db } from "../../../lib/firebase";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { QRCodeSVG } from "qrcode.react";
import {
  Play, Pause, RotateCcw, ChevronRight, Zap,
  Square, Monitor, Clock, SkipForward, Copy, Check
} from "lucide-react";

interface RoomState {
  topic: string;
  hostId: string;
  hostName: string;
  status: string;
  forSpeakers: { id: string; name: string }[];
  againstSpeakers: { id: string; name: string }[];
  turns: { name: string; side: "for" | "against"; round: number }[];
  currentSpeaker: string;
  currentSide: "for" | "against";
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isPOI: boolean;
  phase: "prep" | "speaking" | "summary";
  prepTimeLeft: number;
  round: number;
  totalRounds: number;
  turnIndex: number;
  winner: string | null;
  minutesPerTurn: number;
  rounds: number;
}

function useGong() {
  const ctxRef = useRef<AudioContext | null>(null);
  return useCallback(() => {
    try {
      if (!ctxRef.current) ctxRef.current = new AudioContext();
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(261, ctx.currentTime + 2);
      gain.gain.setValueAtTime(1.0, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 3);
    } catch (e) {}
  }, []);
}

export function OnlineRoom() {
  const { roomCode } = useParams<{ roomCode: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [room, setRoom] = useState<RoomState | null>(null);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playGong = useGong();
  const isHost = room?.hostId === user?.uid;
  const audienceUrl = `${window.location.origin}/online/audience/${roomCode}`;

  useEffect(() => {
    if (!roomCode) return;
    const unsub = onSnapshot(doc(db, "rooms", roomCode), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as RoomState;
        setRoom({ ...data, totalRounds: data.rounds });
      }
    });
    return () => unsub();
  }, [roomCode]);

  // Local timer for host only
  useEffect(() => {
    if (!room || !isHost) return;
    if (timerRef.current) clearInterval(timerRef.current);

    if (room.phase === "prep" && room.isRunning) {
      timerRef.current = setInterval(async () => {
        const newPrep = room.prepTimeLeft - 1;
        if (newPrep <= 0) {
          clearInterval(timerRef.current!);
          await updateDoc(doc(db, "rooms", roomCode!), {
            phase: "speaking", prepTimeLeft: 30, isRunning: false
          });
        } else {
          await updateDoc(doc(db, "rooms", roomCode!), { prepTimeLeft: newPrep });
        }
      }, 1000);
    }

    if (room.phase === "speaking" && room.isRunning) {
      timerRef.current = setInterval(async () => {
        const newTime = room.timeLeft - 1;
        if (newTime <= 0) {
          clearInterval(timerRef.current!);
          playGong();
          await updateDoc(doc(db, "rooms", roomCode!), { timeLeft: 0, isRunning: false });
        } else {
          await updateDoc(doc(db, "rooms", roomCode!), { timeLeft: newTime });
        }
      }, 1000);
    }

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [room?.isRunning, room?.phase, room?.timeLeft, room?.prepTimeLeft, isHost]);

  const toggleTimer = async () => {
    if (!isHost || !room) return;
    await updateDoc(doc(db, "rooms", roomCode!), { isRunning: !room.isRunning });
  };

  const resetTimer = async () => {
    if (!isHost || !room) return;
    await updateDoc(doc(db, "rooms", roomCode!), {
      timeLeft: room.minutesPerTurn * 60, isRunning: false
    });
  };

  const skipPrep = async () => {
    if (!isHost) return;
    await updateDoc(doc(db, "rooms", roomCode!), { phase: "speaking", isRunning: false });
  };

  const triggerPOI = async () => {
    if (!room) return;
    await updateDoc(doc(db, "rooms", roomCode!), { isPOI: true });
    setTimeout(async () => {
      await updateDoc(doc(db, "rooms", roomCode!), { isPOI: false });
    }, 3000);
  };

  const nextTurn = async () => {
    if (!isHost || !room) return;
    const nextIndex = room.turnIndex + 1;
    if (nextIndex >= room.turns.length) {
      await updateDoc(doc(db, "rooms", roomCode!), { status: "ended" });
      navigate(`/online/summary/${roomCode}`);
      return;
    }
    const next = room.turns[nextIndex];
    await updateDoc(doc(db, "rooms", roomCode!), {
      turnIndex: nextIndex,
      round: next.round,
      currentSpeaker: next.name,
      currentSide: next.side,
      timeLeft: room.minutesPerTurn * 60,
      totalTime: room.minutesPerTurn * 60,
      isRunning: false,
      isPOI: false,
      phase: "prep",
      prepTimeLeft: 30,
    });
  };

  const endDebate = async () => {
    if (!isHost) return;
    await updateDoc(doc(db, "rooms", roomCode!), { status: "ended" });
    navigate(`/online/summary/${roomCode}`);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode!);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  if (!room) return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-[#C9A227]/30 border-t-[#C9A227] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#A89F8F]">Connecting to room...</p>
      </div>
    </div>
  );

  const isLow = room.timeLeft <= 10 && room.phase === "speaking";
  const isUrgent = room.timeLeft <= 30 && room.timeLeft > 10 && room.phase === "speaking";
  const timerColor = isLow ? "#DC2626" : isUrgent ? "#F59E0B" : "#C9A227";
  const progress = (room.timeLeft / room.totalTime) * 100;

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0B0B0B]/95 backdrop-blur border-b border-[#C9A227]/10 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[#C9A227] text-xs font-semibold tracking-widest uppercase">
              {isHost ? "Host" : "Guest"} — Online Room
            </span>
            <button onClick={copyCode} className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#1A1A1A] border border-[#C9A227]/20 text-[#C9A227] text-xs hover:bg-[#C9A227]/10 transition-all">
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {roomCode}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowQR(!showQR)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] text-xs transition-all">
              <Monitor className="w-3 h-3" /> Audience QR
            </button>
            {isHost && (
              <button onClick={endDebate} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6B1D1D]/20 border border-[#6B1D1D]/30 text-[#6B1D1D] hover:bg-[#6B1D1D]/30 text-xs transition-all">
                <Square className="w-3 h-3" /> End
              </button>
            )}
          </div>
        </div>
      </div>

      {/* QR Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQR(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#1A1A1A] border border-[#C9A227]/20 rounded-2xl p-8 text-center"
            >
              <p className="text-[#C9A227] text-xs uppercase tracking-widest mb-4">Audience View</p>
              <div className="bg-white p-4 rounded-xl mb-4">
                <QRCodeSVG value={audienceUrl} size={180} />
              </div>
              <p className="text-[#A89F8F] text-xs mb-2">Scan to watch and vote</p>
              <p className="text-[#F5F1E6] text-xs font-mono">{audienceUrl}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT — Jitsi Video */}
        <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/10 overflow-hidden">
          <div className="px-4 py-3 border-b border-[#C9A227]/10">
            <p className="text-[#A89F8F] text-xs uppercase tracking-widest">Live Video</p>
          </div>
          <iframe
            src={`https://meet.jit.si/debatrix-${roomCode}?userInfo.displayName=${encodeURIComponent(user?.displayName || 'Debater')}&prejoin=false&config.startWithVideoMuted=false&config.startAudioMuted=false&config.disableRemoteControl=true&interfaceConfig.TOOLBAR_BUTTONS=["microphone","camera","desktop","fullscreen","hangup"]&interfaceConfig.SHOW_JITSI_WATERMARK=false&interfaceConfig.SHOW_CHROME_EXTENSION_BANNER=false&interfaceConfig.SHOW_PRESENCE_STATUS=true`}
            className="w-full"
            style={{ height: "420px", border: "none" }}
            allow="camera; microphone; fullscreen; display-capture"
            title="Debate Video Call"
          />
        </div>

        {/* RIGHT — Controls */}
        <div className="space-y-4">
          {/* Topic + Round */}
          <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 px-4 py-3">
            <p className="text-[#A89F8F]/50 text-xs uppercase tracking-widest mb-1">Motion</p>
            <p className="text-[#F5F1E6] text-sm italic">"{room.topic}"</p>
            <div className="flex gap-1.5 mt-3">
              {Array.from({ length: room.rounds }).map((_, i) => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i < room.round - 1 ? "bg-[#C9A227]" : i === room.round - 1 ? "bg-[#C9A227]/50" : "bg-[#C9A227]/10"}`} />
              ))}
            </div>
          </div>

          {/* Current Speaker */}
          <AnimatePresence mode="wait">
            <motion.div
              key={room.turnIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`rounded-xl border-2 px-4 py-3 ${room.currentSide === "for" ? "bg-[#C9A227]/5 border-[#C9A227]/30" : "bg-[#6B1D1D]/5 border-[#6B1D1D]/30"}`}
            >
              <p className={`text-xs uppercase tracking-widest font-bold mb-1 ${room.currentSide === "for" ? "text-[#C9A227]" : "text-[#6B1D1D]"}`}>
                {room.phase === "prep" ? "Preparing" : "Speaking"} — {room.currentSide === "for" ? "FOR" : "AGAINST"} the Motion
              </p>
              <p className="text-2xl font-serif font-bold text-[#F5F1E6]">{room.currentSpeaker}</p>
            </motion.div>
          </AnimatePresence>

          {/* Prep Phase */}
          {room.phase === "prep" && (
            <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-4 text-center">
              <p className="text-[#A89F8F] text-xs uppercase tracking-widest mb-2">Preparation Time</p>
              <p className="text-5xl font-serif font-bold text-[#C9A227]/70 mb-3">
                {room.prepTimeLeft}<span className="text-xl text-[#A89F8F]/40">s</span>
              </p>
              {isHost && (
                <div className="flex gap-3 justify-center">
                  <button onClick={toggleTimer} className="px-5 py-2 rounded-lg gold-gradient text-[#0B0B0B] font-bold text-sm">
                    {room.isRunning ? "Pause" : "Start Countdown"}
                  </button>
                  <button onClick={skipPrep} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] text-sm transition-all">
                    <SkipForward className="w-4 h-4" /> Skip
                  </button>
                </div>
              )}
              {!isHost && <p className="text-[#A89F8F]/50 text-sm">Waiting for host to start...</p>}
            </div>
          )}

          {/* Speaking Phase */}
          {room.phase === "speaking" && (
            <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/20 p-4">
              <div className="w-full h-1.5 bg-[#0B0B0B] rounded-full mb-3 overflow-hidden">
                <motion.div className="h-full rounded-full transition-colors duration-500" style={{ width: `${progress}%`, background: timerColor }} />
              </div>
              <div className="text-center mb-4">
                <motion.span
                  animate={isLow && room.isRunning ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="font-serif font-bold tabular-nums transition-colors duration-500"
                  style={{ fontSize: "5rem", color: timerColor, display: "block", lineHeight: 1 }}
                >
                  {formatTime(room.timeLeft)}
                </motion.span>
                <p className="text-[#A89F8F]/40 text-xs mt-1">remaining</p>
              </div>
              {isHost ? (
                <div className="flex gap-3">
                  <button aria-label="Reset timer" onClick={resetTimer} className="w-12 h-12 rounded-xl border border-[#C9A227]/20 text-[#C9A227]/60 hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all flex items-center justify-center">
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button onClick={toggleTimer} className={`flex-1 h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${room.isRunning ? "bg-[#1A1A1A] border-2 border-[#6B1D1D]/40 text-[#F5F1E6]" : "gold-gradient text-[#0B0B0B] hover:scale-[1.02]"}`}>
                    {room.isRunning ? <><Pause className="w-5 h-5" /> Pause</> : <><Play className="w-5 h-5" /> Start Timer</>}
                  </button>
                  <button onClick={triggerPOI} className={`w-12 h-12 rounded-xl border-2 transition-all flex items-center justify-center ${room.isPOI ? "bg-[#C9A227] border-[#C9A227] text-[#0B0B0B]" : "border-[#C9A227]/20 text-[#C9A227]/60 hover:border-[#C9A227]/50"}`}>
                    <Zap className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-[#A89F8F]/50 text-sm">Host is controlling the timer</p>
                  <button onClick={triggerPOI} className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all text-sm mx-auto">
                    <Zap className="w-4 h-4" /> Signal POI
                  </button>
                </div>
              )}
              {room.isPOI && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-[#C9A227] text-sm font-semibold mt-3 animate-pulse">
                  ⚡ POI Requested
                </motion.p>
              )}
            </div>
          )}

          {/* Next Turn */}
          {isHost && (
            <button onClick={nextTurn} className="w-full py-3 rounded-xl border-2 border-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/5 hover:border-[#C9A227]/40 transition-all flex items-center justify-center gap-2 font-semibold text-sm">
              {room.turnIndex < room.turns.length - 1 ? (
                <><ChevronRight className="w-4 h-4" /> Next Turn
                  <span className="text-xs text-[#A89F8F] font-normal">→ {room.turns[room.turnIndex + 1]?.name}</span>
                </>
              ) : "End Debate & See Summary"}
            </button>
          )}

          {/* Speaker Order */}
          <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-3.5 h-3.5 text-[#C9A227]/60" />
              <h3 className="text-[#A89F8F] text-xs uppercase tracking-widest">Speaking Order</h3>
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {room.turns.map((t, i) => (
                <div key={i} className={`flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs transition-all ${i === room.turnIndex ? t.side === "for" ? "bg-[#C9A227]/10 border border-[#C9A227]/20" : "bg-[#6B1D1D]/10 border border-[#6B1D1D]/20" : "border border-transparent"}`}>
                  <span className={`w-5 text-center ${i < room.turnIndex ? "text-[#A89F8F]/20" : i === room.turnIndex ? t.side === "for" ? "text-[#C9A227]" : "text-[#6B1D1D]" : "text-[#A89F8F]/30"}`}>R{t.round}</span>
                  <span className={`flex-1 ${i < room.turnIndex ? "text-[#A89F8F]/25 line-through" : i === room.turnIndex ? "text-[#F5F1E6] font-semibold" : "text-[#A89F8F]/50"}`}>{t.name}</span>
                  <span className={`uppercase ${t.side === "for" ? "text-[#C9A227]/50" : "text-[#6B1D1D]/60"}`}>{t.side === "for" ? "FOR" : "AGN"}</span>
                  {i === room.turnIndex && <span className="text-[#C9A227]">●</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10 p-4">
            <h3 className="text-[#A89F8F] text-xs uppercase tracking-widest mb-2">Notes</h3>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Observations, scores..."
              rows={2}
              className="w-full bg-[#0B0B0B] border border-[#C9A227]/10 rounded-lg px-3 py-2 text-[#F5F1E6] placeholder-[#A89F8F]/20 focus:border-[#C9A227]/30 focus:outline-none resize-none text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


