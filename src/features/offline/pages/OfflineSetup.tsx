import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { TopicRollerOverlay } from "../../../features/shared/components/TopicRollerOverlay";
import { TopicChatOverlay } from "../../../features/shared/components/TopicChatOverlay";
import {
  Sparkles, Plus, X, ChevronRight, Clock, RotateCcw,
  Users, ArrowLeft, ExternalLink, Mic
} from "lucide-react";

interface Speaker {
  id: string;
  name: string;
}

export function OfflineSetup() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [minutesPerTurn, setMinutesPerTurn] = useState(3);
  const [rounds, setRounds] = useState(4);
  const [forSpeakers, setForSpeakers] = useState<Speaker[]>([{ id: "f1", name: "" }]);
  const [againstSpeakers, setAgainstSpeakers] = useState<Speaker[]>([{ id: "a1", name: "" }]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showRoller, setShowRoller] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const addSpeaker = (side: "for" | "against") => {
    const id = `${side[0]}${Date.now()}`;
    if (side === "for" && forSpeakers.length < 3) {
      setForSpeakers([...forSpeakers, { id, name: "" }]);
    } else if (side === "against" && againstSpeakers.length < 3) {
      setAgainstSpeakers([...againstSpeakers, { id, name: "" }]);
    }
  };

  const removeSpeaker = (side: "for" | "against", id: string) => {
    if (side === "for") setForSpeakers(forSpeakers.filter(s => s.id !== id));
    else setAgainstSpeakers(againstSpeakers.filter(s => s.id !== id));
  };

  const updateName = (side: "for" | "against", id: string, name: string) => {
    if (side === "for") {
      setForSpeakers(forSpeakers.map(s => s.id === id ? { ...s, name } : s));
    } else {
      setAgainstSpeakers(againstSpeakers.map(s => s.id === id ? { ...s, name } : s));
    }
  };

  const canProceedStep1 = topic.trim().length > 0;
  const canProceedStep2 = forSpeakers.some(s => s.name.trim()) && againstSpeakers.some(s => s.name.trim());

  const handleBeginDebate = () => {
    const config = {
      topic,
      minutesPerTurn,
      rounds,
      forSpeakers: forSpeakers.filter(s => s.name.trim()),
      againstSpeakers: againstSpeakers.filter(s => s.name.trim()),
      startedAt: Date.now(),
    };
    sessionStorage.setItem("debatrixDebateConfig", JSON.stringify(config));
    navigate("/offline/moderator");
  };

  const openDisplayView = () => {
    const config = {
      topic,
      minutesPerTurn,
      rounds,
      forSpeakers: forSpeakers.filter(s => s.name.trim()),
      againstSpeakers: againstSpeakers.filter(s => s.name.trim()),
      startedAt: Date.now(),
    };
    sessionStorage.setItem("debatrixDebateConfig", JSON.stringify(config));
    window.open("/offline/display", "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] noise-grain">

      {/* AI Topic Roller Overlay */}
      <TopicRollerOverlay
        isOpen={showRoller}
        onSelect={(t) => { setTopic(t); setShowRoller(false); }}
        onClose={() => setShowRoller(false)}
      />

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0B]/95 backdrop-blur border-b border-[#C9A227]/10 h-16 flex items-center px-6">
        <button
          onClick={() => navigate("/mode")}
          className="flex items-center gap-2 text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-3">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`flex items-center gap-2 text-xs font-semibold tracking-widest uppercase transition-all ${
                  step === s ? "text-[#C9A227]" : step > s ? "text-[#C9A227]/40" : "text-[#A89F8F]/30"
                }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    step === s ? "border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227]" :
                    step > s ? "border-[#C9A227]/40 bg-[#C9A227]/5 text-[#C9A227]/40" :
                    "border-[#A89F8F]/20 text-[#A89F8F]/30"
                  }`}>
                    {s}
                  </div>
                  {s === 1 ? "Motion" : s === 2 ? "Speakers" : "Format"}
                </div>
                {s < 3 && <ChevronRight className="w-3 h-3 text-[#A89F8F]/20" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-24 pb-16 px-4 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">

          {/* STEP 1 — Motion */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <p className="text-[#C9A227] text-xs tracking-widest uppercase mb-3">Step 1 of 3</p>
                <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">
                  Set the Motion
                </h1>
                <p className="text-[#A89F8F]">
                  The motion is the statement that will be debated. One side argues for it, the other against.
                </p>
              </div>

              {/* Topic input */}
              <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6 mb-4">
                <label className="block text-[#F5F1E6] text-sm font-semibold mb-3 tracking-wide uppercase">
                  This House Believes That...
                </label>
                <textarea
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  placeholder="Type the motion here, or generate with AI below"
                  rows={3}
                  className={`w-full bg-[#0B0B0B] border rounded-xl px-4 py-3 text-[#F5F1E6] placeholder-[#A89F8F]/40 focus:outline-none resize-none text-lg transition-all ${
                    topic ? "border-[#C9A227]/50 focus:border-[#C9A227]" : "border-[#C9A227]/20 focus:border-[#C9A227]/50"
                  }`}
                />
              </div>

              {/* AI Generate button */}
              {/* AI Topic buttons */}
<TopicChatOverlay
  isOpen={showChat}
  onSelect={(t) => { setTopic(t); setShowChat(false); }}
  onClose={() => setShowChat(false)}
/>

<div className="flex gap-3 mb-8">
  <button
    onClick={() => setShowChat(true)}
    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/5 transition-all group"
  >
    <Sparkles className="w-4 h-4" />
    <span className="font-semibold tracking-wide text-sm">Suggest Topics</span>
  </button>
  <button
    onClick={() => setShowRoller(true)}
    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/5 transition-all group"
  >
    <RotateCcw className="w-4 h-4" />
    <span className="font-semibold tracking-wide text-sm">Surprise Me</span>
  </button>
</div>
              <button
                onClick={() => setStep(2)}
                disabled={!canProceedStep1}
                className="w-full py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all disabled:opacity-30 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continue
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* STEP 2 — Speakers */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <p className="text-[#C9A227] text-xs tracking-widest uppercase mb-3">Step 2 of 3</p>
                <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">
                  Add Speakers
                </h1>
                <p className="text-[#A89F8F]">
                  Add 1-3 speakers per side. The moderator is not listed here.
                </p>
              </div>

              {/* Motion reminder */}
              <div className="bg-[#C9A227]/5 border border-[#C9A227]/20 rounded-xl px-4 py-3 mb-8">
                <p className="text-[#C9A227]/60 text-xs uppercase tracking-widest mb-1">Motion</p>
                <p className="text-[#F5F1E6] text-sm italic">"{topic}"</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* FOR side */}
                <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227]" />
                    <h3 className="text-[#C9A227] font-bold tracking-widest uppercase text-sm">
                      For the Motion
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {forSpeakers.map((s, i) => (
                      <div key={s.id} className="flex gap-2 items-center">
                        <div className="w-6 h-6 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center flex-shrink-0">
                          <Mic className="w-3 h-3 text-[#C9A227]" />
                        </div>
                        <input
                          type="text"
                          value={s.name}
                          onChange={e => updateName("for", s.id, e.target.value)}
                          placeholder={`Speaker ${i + 1} name`}
                          className="flex-1 bg-[#0B0B0B] border border-[#C9A227]/20 rounded-lg px-3 py-2 text-[#F5F1E6] placeholder-[#A89F8F]/30 focus:border-[#C9A227]/50 focus:outline-none text-sm transition-all"
                        />
                        {i > 0 && (
                          <button
                            aria-label="Remove speaker"
                            onClick={() => removeSpeaker("for", s.id)}
                            className="w-7 h-7 rounded-lg bg-[#6B1D1D]/20 text-[#6B1D1D] hover:bg-[#6B1D1D]/40 transition-all flex items-center justify-center flex-shrink-0"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {forSpeakers.length < 3 && (
                    <button
                      onClick={() => addSpeaker("for")}
                      className="mt-4 flex items-center gap-2 text-[#C9A227]/50 hover:text-[#C9A227] transition-colors text-sm w-full justify-center py-2 border border-dashed border-[#C9A227]/20 rounded-lg hover:border-[#C9A227]/40"
                    >
                      <Plus className="w-3 h-3" />
                      Add speaker
                    </button>
                  )}
                </div>

                {/* AGAINST side */}
                <div className="bg-[#1A1A1A] rounded-2xl border border-[#6B1D1D]/20 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-3 h-3 rounded-full bg-[#6B1D1D]" />
                    <h3 className="text-[#6B1D1D] font-bold tracking-widest uppercase text-sm">
                      Against the Motion
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {againstSpeakers.map((s, i) => (
                      <div key={s.id} className="flex gap-2 items-center">
                        <div className="w-6 h-6 rounded-full bg-[#6B1D1D]/10 border border-[#6B1D1D]/30 flex items-center justify-center flex-shrink-0">
                          <Mic className="w-3 h-3 text-[#6B1D1D]" />
                        </div>
                        <input
                          type="text"
                          value={s.name}
                          onChange={e => updateName("against", s.id, e.target.value)}
                          placeholder={`Speaker ${i + 1} name`}
                          className="flex-1 bg-[#0B0B0B] border border-[#6B1D1D]/20 rounded-lg px-3 py-2 text-[#F5F1E6] placeholder-[#A89F8F]/30 focus:border-[#6B1D1D]/50 focus:outline-none text-sm transition-all"
                        />
                        {i > 0 && (
                          <button
                            aria-label="Remove speaker"
                            onClick={() => removeSpeaker("against", s.id)}
                            className="w-7 h-7 rounded-lg bg-[#6B1D1D]/20 text-[#6B1D1D] hover:bg-[#6B1D1D]/40 transition-all flex items-center justify-center flex-shrink-0"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {againstSpeakers.length < 3 && (
                    <button
                      onClick={() => addSpeaker("against")}
                      className="mt-4 flex items-center gap-2 text-[#6B1D1D]/50 hover:text-[#6B1D1D] transition-colors text-sm w-full justify-center py-2 border border-dashed border-[#6B1D1D]/20 rounded-lg hover:border-[#6B1D1D]/40"
                    >
                      <Plus className="w-3 h-3" />
                      Add speaker
                    </button>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-4 rounded-xl border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!canProceedStep2}
                  className="flex-1 py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all disabled:opacity-30 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 — Format */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <p className="text-[#C9A227] text-xs tracking-widest uppercase mb-3">Step 3 of 3</p>
                <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">
                  Set the Format
                </h1>
                <p className="text-[#A89F8F]">
                  Configure timing and rounds for the debate.
                </p>
              </div>

              {/* Summary card */}
              <div className="bg-[#C9A227]/5 border border-[#C9A227]/20 rounded-xl p-4 mb-8 space-y-2">
                <p className="text-[#C9A227]/60 text-xs uppercase tracking-widest">Motion</p>
                <p className="text-[#F5F1E6] text-sm italic mb-3">"{topic}"</p>
                <div className="flex gap-6 text-sm">
                  <div>
                    <span className="text-[#C9A227]/60 text-xs uppercase tracking-widest block">FOR</span>
                    <span className="text-[#F5F1E6]">{forSpeakers.filter(s => s.name.trim()).map(s => s.name).join(", ")}</span>
                  </div>
                  <div>
                    <span className="text-[#6B1D1D]/80 text-xs uppercase tracking-widest block">AGAINST</span>
                    <span className="text-[#F5F1E6]">{againstSpeakers.filter(s => s.name.trim()).map(s => s.name).join(", ")}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#1A1A1A] rounded-2xl border border-[#C9A227]/20 p-6 mb-6 space-y-8">
                {/* Minutes per turn */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-4 h-4 text-[#C9A227]" />
                    <label className="text-[#F5F1E6] font-semibold tracking-wide">
                      Minutes per Turn
                    </label>
                    <span className="ml-auto text-2xl font-serif font-bold text-[#C9A227]">
                      {minutesPerTurn}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      aria-label="Decrease minutes"
                      onClick={() => setMinutesPerTurn(Math.max(1, minutesPerTurn - 1))}
                      className="w-10 h-10 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold text-lg"
                    >
                      −
                    </button>
                    <div className="flex-1 flex gap-1">
                      {[1,2,3,4,5].map(n => (
                        <button
                          key={n}
                          onClick={() => setMinutesPerTurn(n)}
                          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                            minutesPerTurn === n
                              ? "bg-[#C9A227] text-[#0B0B0B]"
                              : "bg-[#0B0B0B] text-[#A89F8F] hover:text-[#C9A227]"
                          }`}
                        >
                          {n}m
                        </button>
                      ))}
                    </div>
                    <button
                      aria-label="Increase minutes"
                      onClick={() => setMinutesPerTurn(Math.min(10, minutesPerTurn + 1))}
                      className="w-10 h-10 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Rounds */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <RotateCcw className="w-4 h-4 text-[#C9A227]" />
                    <label className="text-[#F5F1E6] font-semibold tracking-wide">
                      Number of Rounds
                    </label>
                    <span className="ml-auto text-2xl font-serif font-bold text-[#C9A227]">
                      {rounds}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      aria-label="Decrease rounds"
                      onClick={() => setRounds(Math.max(1, rounds - 1))}
                      className="w-10 h-10 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold text-lg"
                    >
                      −
                    </button>
                    <div className="flex-1 flex gap-1">
                      {[2,3,4,5,6].map(n => (
                        <button
                          key={n}
                          onClick={() => setRounds(n)}
                          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                            rounds === n
                              ? "bg-[#C9A227] text-[#0B0B0B]"
                              : "bg-[#0B0B0B] text-[#A89F8F] hover:text-[#C9A227]"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    <button
                      aria-label="Increase rounds"
                      onClick={() => setRounds(Math.min(8, rounds + 1))}
                      className="w-10 h-10 rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all flex items-center justify-center font-bold text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Estimated duration */}
              <div className="text-center mb-8">
                <p className="text-[#A89F8F] text-sm">
                  Estimated debate duration —{" "}
                  <span className="text-[#C9A227] font-semibold">
                    ~{Math.round(rounds * 2 * minutesPerTurn * 1.2)} minutes
                  </span>
                </p>
              </div>

              {/* Action buttons */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-4 rounded-xl border border-[#C9A227]/20 text-[#A89F8F] hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    onClick={handleBeginDebate}
                    className="flex-1 py-4 rounded-xl gold-gradient text-[#0B0B0B] font-bold text-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    <Users className="w-5 h-5" />
                    Begin Debate
                  </button>
                </div>
                <button
                  onClick={openDisplayView}
                  className="w-full py-3 rounded-xl border border-[#C9A227]/20 text-[#C9A227]/70 hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Display View in New Tab (for projector)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


