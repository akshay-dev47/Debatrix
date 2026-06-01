import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X, Send, RotateCcw, Check, WifiOff } from "lucide-react";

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

function getRandomFallbacks(prompt: string): string[] {
  const filtered = prompt.trim()
    ? FALLBACK_TOPICS.filter(t =>
        t.toLowerCase().includes(prompt.toLowerCase().split(" ")[0])
      )
    : [];
  const pool = filtered.length >= 4 ? filtered : FALLBACK_TOPICS;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4);
}

async function fetchTopicSuggestions(prompt: string): Promise<string[]> {
  const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  if (!apiKey) throw new Error("No HuggingFace API key");

  const userPrompt = prompt.trim()
    ? `Generate exactly 4 different Oxford-style debate topics related to: "${prompt}". Each topic must be a plain short statement. Return ONLY a JSON array of 4 strings, nothing else.`
    : `Generate exactly 4 diverse Oxford-style debate topics for college students. Return ONLY a JSON array of 4 strings, nothing else.`;

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          inputs: userPrompt,
          parameters: {
            max_length: 300,
            temperature: 0.7,
          }
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HuggingFace API failed: ${response.status} ${errorText}`);
    }
    
    const data = await response.json();
    const text = data[0].generated_text.trim();

    const match = text.match(/\[[\s\S]*\]/);
    if (!match) throw new Error("Bad response format");
    const topics = JSON.parse(match[0]) as string[];
    return topics.map(topic => topic.trim());
  } catch (e) {
    console.error("[HUGGINGFACE] Topic suggestions error:", e);
    throw e;
  }
}

interface Props {
  isOpen: boolean;
  onSelect: (topic: string) => void;
  onClose: () => void;
}

export function TopicChatOverlay({ isOpen, onSelect, onClose }: Props) {
  const [prompt, setPrompt] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAI, setIsAI] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const flipSoundRef = useRef<HTMLAudioElement | null>(null);

  const playFlip = () => {
    try {
      if (!flipSoundRef.current) {
        flipSoundRef.current = new Audio("/Sounds/page_flip.mp3");
      }
      flipSoundRef.current.currentTime = 0;
      flipSoundRef.current.play();
    } catch (e) {}
  };

  const handleGenerate = async () => {
    setLoading(true);
    setHasSearched(true);
    setSelected(null);
    setTopics([]);

    try {
      const results = await fetchTopicSuggestions(prompt);
      setTopics(results);
      setIsAI(true);
      playFlip();
    } catch (e) {
      console.error("Gemini error:", e);
      const fallbacks = getRandomFallbacks(prompt);
      setTopics(fallbacks);
      setIsAI(false);
      playFlip();
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) handleGenerate();
  };

  const handleSelect = (topic: string) => {
    setSelected(topic);
    setTimeout(() => {
      onSelect(topic);
      handleClose();
    }, 400);
  };

  const handleClose = () => {
    setPrompt("");
    setTopics([]);
    setHasSearched(false);
    setSelected(null);
    setLoading(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100]"
            style={{ background: "rgba(0,0,0,0.85)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[101] flex items-center justify-center px-4"
            style={{ pointerEvents: "none" }}
          >
            <div
              className="w-full max-w-lg bg-[#111111] border border-[#C9A227]/20 rounded-2xl overflow-hidden"
              style={{ pointerEvents: "all" }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#C9A227]/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#C9A227]" />
                  </div>
                  <div>
                    <p className="text-[#F5F1E6] font-semibold text-sm">AI Topic Suggester</p>
                    <p className="text-[#A89F8F]/60 text-xs">Describe your debate or leave blank</p>
                  </div>
                </div>
                <button
                  aria-label="Close"
                  onClick={handleClose}
                  className="w-8 h-8 rounded-lg text-[#A89F8F]/40 hover:text-[#A89F8F] hover:bg-[#1A1A1A] transition-all flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-4">
                <div className="flex gap-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g. technology, India politics, environment..."
                    className="flex-1 bg-[#0B0B0B] border border-[#C9A227]/20 rounded-xl px-4 py-3 text-[#F5F1E6] placeholder-[#A89F8F]/30 focus:border-[#C9A227]/50 focus:outline-none text-sm transition-all"
                    autoFocus
                  />
                  <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-12 h-12 rounded-xl gold-gradient text-[#0B0B0B] flex items-center justify-center hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 flex-shrink-0"
                  >
                    {loading
                      ? <RotateCcw className="w-4 h-4 animate-spin" />
                      : <Send className="w-4 h-4" />
                    }
                  </button>
                </div>

                {!hasSearched && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-wrap gap-2 mt-3"
                  >
                    {["Technology", "Politics", "Environment", "Education", "India"].map(tag => (
                      <button
                        key={tag}
                        onClick={() => setPrompt(tag)}
                        className="px-3 py-1 rounded-full border border-[#C9A227]/20 text-[#C9A227]/60 hover:text-[#C9A227] hover:border-[#C9A227]/40 transition-all text-xs"
                      >
                        {tag}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {loading && (
                <div className="px-6 pb-6">
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map(i => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 0.7, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                        className="h-14 bg-[#1A1A1A] rounded-xl border border-[#C9A227]/10"
                      />
                    ))}
                  </div>
                </div>
              )}

              {!loading && topics.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-6 pb-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {isAI ? (
                      <>
                        <Sparkles className="w-3 h-3 text-[#C9A227]/60" />
                        <span className="text-[#C9A227]/50 text-xs uppercase tracking-widest">
                          AI Generated
                        </span>
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-3 h-3 text-[#A89F8F]/30" />
                        <span className="text-[#A89F8F]/30 text-xs uppercase tracking-widest">
                          Offline — preset topics
                        </span>
                      </>
                    )}
                    <button
                      onClick={handleGenerate}
                      className="ml-auto flex items-center gap-1 text-[#A89F8F]/40 hover:text-[#C9A227] transition-colors text-xs"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Regenerate
                    </button>
                  </div>

                  <div className="space-y-2">
                    {topics.map((topic, i) => (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        onClick={() => handleSelect(topic)}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all group ${
                          selected === topic
                            ? "bg-[#C9A227]/15 border-[#C9A227] text-[#C9A227]"
                            : "bg-[#1A1A1A] border-[#C9A227]/10 text-[#F5F1E6] hover:border-[#C9A227]/40 hover:bg-[#C9A227]/5"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                            selected === topic
                              ? "bg-[#C9A227] border-[#C9A227]"
                              : "border-[#C9A227]/20 group-hover:border-[#C9A227]/50"
                          }`}>
                            {selected === topic && <Check className="w-3 h-3 text-[#0B0B0B]" />}
                          </div>
                          <p className="text-sm leading-relaxed">{topic}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {!loading && !hasSearched && (
                <div className="px-6 pb-8 text-center">
                  <p className="text-[#A89F8F]/30 text-sm">
                    Press Generate or type a topic area above
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}



