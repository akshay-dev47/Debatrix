import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Check, Sparkles, WifiOff } from "lucide-react";

const FALLBACK_TOPICS = [
  "Artificial intelligence will do more harm than good",
  "Social media has destroyed meaningful human connection",
  "Climate action should take priority over economic growth",
  "Universal basic income is the future of economic policy",
  "Space exploration should address Earth's problems first",
  "Genetic engineering of humans should be permitted",
  "Democracy is the best form of government",
  "Nuclear energy is essential for sustainability",
  "The death penalty should be abolished worldwide",
  "Standardized testing does more harm than good",
  "Social media companies should be liable for user content",
  "Cryptocurrency will replace traditional banking",
  "College education is no longer worth the cost",
  "Humans should colonize Mars within this century",
  "Junk food should be taxed like cigarettes",
  "Cancel culture does more harm than good",
  "Privacy is more important than national security",
  "India should have a uniform civil code",
  "Electric vehicles will solve climate change",
  "Artificial intelligence should be regulated by governments",
];

type Phase = "idle" | "ignition" | "generating" | "reveal" | "confirm";

interface Props {
  isOpen: boolean;
  onSelect: (topic: string) => void;
  onClose: () => void;
}

async function fetchAITopic(): Promise<string> {
  const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  console.log("[HUGGINGFACE DEBUG] API Key loaded:", apiKey ? "✓ YES" : "✗ NO");
  if (apiKey) {
    console.log("[HUGGINGFACE DEBUG] Key starts with:", apiKey.substring(0, 15) + "...");
  }
  if (!apiKey) throw new Error("No HuggingFace API key found in VITE_HUGGINGFACE_API_KEY");

  try {
    console.log("[HUGGINGFACE DEBUG] Sending request to HuggingFace API...");
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          inputs: "Generate ONE debate topic for college Oxford-style debate. Reply ONLY with the topic. No intro. No explanation. No punctuation at end.",
          parameters: {
            max_length: 100,
            temperature: 0.7,
          }
        }),
      }
    );

    console.log("[HUGGINGFACE DEBUG] Response status:", response.status, response.statusText);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("[HUGGINGFACE DEBUG] API Error Response:", errorText);
      throw new Error(`HuggingFace API failed: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log("[HUGGINGFACE DEBUG] API Success! Response:", data);
    
    const topic = data[0].generated_text.trim();
    console.log("[HUGGINGFACE DEBUG] Final topic:", topic);
    
    return topic;
  } catch (e) {
    console.error("[HUGGINGFACE DEBUG] ERROR CAUGHT:", e);
    console.error("[HUGGINGFACE DEBUG] Error message:", e instanceof Error ? e.message : String(e));
    throw e;
  }
}

function getRandomFallback(): string {
  return FALLBACK_TOPICS[Math.floor(Math.random() * FALLBACK_TOPICS.length)];
}

export function TopicRollerOverlay({ isOpen, onSelect, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [topic, setTopic] = useState("");
  const [displayedTopic, setDisplayedTopic] = useState("");
  const [isAI, setIsAI] = useState(true);
  const flipSoundRef = useRef<HTMLAudioElement | null>(null);
  const letterIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const playFlip = () => {
    try {
      if (!flipSoundRef.current) {
        flipSoundRef.current = new Audio("/Sounds/page_flip.mp3");
      }
      flipSoundRef.current.currentTime = 0;
      flipSoundRef.current.play();
    } catch (e) {}
  };

  const revealLetterByLetter = (text: string) => {
    setDisplayedTopic("");
    let i = 0;
    if (letterIntervalRef.current) clearInterval(letterIntervalRef.current);
    letterIntervalRef.current = setInterval(() => {
      i++;
      setDisplayedTopic(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(letterIntervalRef.current!);
      }
    }, 30);
  };

  const generate = async () => {
    setPhase("ignition");
    setTopic("");
    setDisplayedTopic("");

    await new Promise(r => setTimeout(r, 800));
    setPhase("generating");

    let generatedTopic = "";
    try {
      generatedTopic = await fetchAITopic();
      setIsAI(true);
    } catch (e) {
      console.error("Gemini error:", e);
      generatedTopic = getRandomFallback();
      setIsAI(false);
    }

    setTopic(generatedTopic);
    setPhase("reveal");
    playFlip();

    await new Promise(r => setTimeout(r, 300));
    revealLetterByLetter(generatedTopic);

    await new Promise(r => setTimeout(r, generatedTopic.length * 30 + 500));
    setPhase("confirm");
  };

  const handleSelect = () => {
    onSelect(topic);
    setPhase("idle");
  };

  const handleClose = () => {
    setPhase("idle");
    setTopic("");
    setDisplayedTopic("");
    onClose();
  };

  useEffect(() => {
    if (isOpen && phase === "idle") {
      generate();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (letterIntervalRef.current) clearInterval(letterIntervalRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.97)" }}
        >
          <button
            aria-label="Close"
            onClick={handleClose}
            className="fixed top-6 right-6 text-[#A89F8F]/30 hover:text-[#A89F8F] transition-colors text-sm uppercase tracking-widest"
          >
            ESC
          </button>

          {phase === "ignition" && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <motion.img
                src="/Debatrix_Token.png"
                alt="Debatrix"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-24 h-24 mx-auto mb-6"
                style={{ filter: "drop-shadow(0 0 30px #C9A22780)" }}
              />
              <p className="text-[#C9A227]/60 text-sm uppercase tracking-[0.4em]">
                Debatrix
              </p>
            </motion.div>
          )}

          {phase === "generating" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <motion.img
                src="/Debatrix_Token.png"
                alt="Debatrix"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-8"
                style={{ filter: "drop-shadow(0 0 20px #C9A22760)" }}
              />
              <div className="flex items-center gap-3 justify-center mb-3">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
                <p className="text-[#C9A227] text-sm uppercase tracking-[0.3em]">
                  Generating Topic
                </p>
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
              </div>
              <motion.div
                className="flex gap-2 justify-center mt-4"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-[#C9A227]" />
                ))}
              </motion.div>
            </motion.div>
          )}

          {(phase === "reveal" || phase === "confirm") && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center max-w-4xl px-8"
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 mb-8"
              >
                {isAI ? (
                  <>
                    <Sparkles className="w-3 h-3 text-[#C9A227]" />
                    <span className="text-[#C9A227]/60 text-xs uppercase tracking-[0.3em]">
                      AI Generated
                    </span>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3 h-3 text-[#A89F8F]/40" />
                    <span className="text-[#A89F8F]/40 text-xs uppercase tracking-[0.3em]">
                      Offline — Random Topic
                    </span>
                  </>
                )}
              </motion.div>

              <div className="mb-12">
                <p className="text-[#A89F8F]/30 text-xs uppercase tracking-[0.4em] mb-6">
                  The Motion
                </p>
                <motion.h1
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="font-serif font-bold text-[#F5F1E6] leading-tight"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
                >
                  {displayedTopic}
                  {phase === "reveal" && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.6 }}
                      className="text-[#C9A227]"
                    >
                      |
                    </motion.span>
                  )}
                </motion.h1>
              </div>

              {phase === "confirm" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-4 justify-center"
                >
                  <button
                    onClick={generate}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#C9A227]/30 text-[#C9A227]/70 hover:text-[#C9A227] hover:border-[#C9A227]/60 transition-all text-sm uppercase tracking-widest"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Roll Again
                  </button>
                  <button
                    onClick={handleSelect}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl gold-gradient text-[#0B0B0B] font-bold hover:scale-105 transition-all text-sm uppercase tracking-widest"
                  >
                    <Check className="w-4 h-4" />
                    Use This Topic
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}



