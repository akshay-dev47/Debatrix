import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { 
  Sparkles, 
  Trophy, 
  Users, 
  BarChart3, 
  Clock, 
  MessageSquare,
  ArrowRight,
  Brain,
  Target,
  Award
} from "lucide-react";
import { ImageWithFallback } from "../../../features/shared/components/figma/ImageWithFallback";
import { GoldDivider } from "../../../features/shared/components/GoldDivider";
import { useState } from "react";

export function LandingPage() {
  const navigate = useNavigate();
  const [generatedTopic, setGeneratedTopic] = useState("");

  const topics = [
    "Artificial Intelligence should replace human judges in court systems",
    "Universal Basic Income is necessary for future economic stability",
    "Space exploration funding should be redirected to climate change",
    "Democracy is the best form of government for all nations",
    "Social media has done more harm than good to society",
    "Genetic engineering of humans should be legally permitted"
  ];

  const generateRandomTopic = () => {
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    setGeneratedTopic(randomTopic);
  };

  const features = [
    {
      icon: Brain,
      title: "AI Topic Generation",
      description: "Intelligent debate topics curated from current events, philosophy, and academic discourse"
    },
    {
      icon: Users,
      title: "Live Debate Rooms",
      description: "Real-time moderated debates with structured formats and professional protocols"
    },
    {
      icon: Trophy,
      title: "Competitive Rankings",
      description: "Earn prestige through wins, quality arguments, and community recognition"
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Track your debate skills, argument strength, and rhetorical improvement over time"
    },
    {
      icon: Clock,
      title: "Timed Formats",
      description: "Classical debate structures with speech timers and structured rebuttals"
    },
    {
      icon: MessageSquare,
      title: "Argument Library",
      description: "Save and reference your best arguments for future debates and research"
    }
  ];

  return (
    <div className="bg-[#0B0B0B] noise-grain">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765809185515-da05f5fb02ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMG1hcmJsZSUyMHNjdWxwdHVyZSUyMHBoaWxvc29waGVyJTIwYnVzdHxlbnwxfHx8fDE3NzE5MzY1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Greek philosopher marble sculpture"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/50 via-[#0B0B0B]/80 to-[#0B0B0B]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-6 py-2 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30">
              <span className="text-[#C9A227] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI-Powered Debate Platform
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#F5F1E6] mb-6">
              Master the Art of
              <br />
              <span className="gold-text-gradient">Intellectual Combat</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#A89F8F] mb-12 max-w-3xl mx-auto">
              Engage in structured debates, sharpen your rhetoric, and compete with the world's finest minds on DEBATRIX
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/auth")}
                className="px-8 py-4 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-105 transition-transform gold-glow"
              >
                Start Debating Now
              </button>
              <button
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
              >
                See Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-16 bg-gradient-to-r from-[#0B0B0B] via-[#1A1A1A] to-[#0B0B0B] border-y border-[#C9A227]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-3xl font-serif italic text-[#F5F1E6]"
          >
            "The aim of argument should not be victory, but progress."
          </motion.blockquote>
          <p className="mt-4 text-[#C9A227]">— Karl Popper</p>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6] mb-4">
              Platform <span className="gold-text-gradient">Features</span>
            </h2>
            <p className="text-xl text-[#A89F8F]">
              Everything you need to become a master debater
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20 hover:border-[#C9A227]/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#0B0B0B]" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#A89F8F]">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo Topic Generator */}
      <section id="demo" className="py-24 bg-gradient-to-b from-[#0B0B0B] to-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6] mb-4">
              AI Topic <span className="gold-text-gradient">Generator</span>
            </h2>
            <p className="text-xl text-[#A89F8F]">
              Experience our intelligent debate topic randomizer
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-morphic rounded-lg p-8 md:p-12"
          >
            <div className="min-h-[120px] flex items-center justify-center mb-8">
              {generatedTopic ? (
                <p className="text-2xl font-serif text-center text-[#F5F1E6]">
                  "{generatedTopic}"
                </p>
              ) : (
                <p className="text-xl text-[#A89F8F] text-center">
                  Click the button below to generate a debate topic
                </p>
              )}
            </div>

            <button
              onClick={generateRandomTopic}
              className="w-full px-8 py-4 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-105 transition-transform gold-glow flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Generate Random Topic
            </button>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="how-it-works" className="py-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6] mb-6">
                The Philosophy of <span className="gold-text-gradient">Debate</span>
              </h2>
              <p className="text-lg text-[#A89F8F] mb-6">
                From ancient Greek agoras to modern parliamentary chambers, debate has been the cornerstone of human progress. DEBATRIX brings this timeless tradition into the digital age, combining classical rhetoric with cutting-edge AI technology.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4 text-[#0B0B0B]" />
                  </div>
                  <div>
                    <h4 className="text-[#F5F1E6] font-semibold mb-1">Structured Arguments</h4>
                    <p className="text-[#A89F8F]">Learn classical debate formats and logical argumentation</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-[#0B0B0B]" />
                  </div>
                  <div>
                    <h4 className="text-[#F5F1E6] font-semibold mb-1">Competitive Excellence</h4>
                    <p className="text-[#A89F8F]">Rise through ranks with merit-based achievements</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                    <Brain className="w-4 h-4 text-[#0B0B0B]" />
                  </div>
                  <div>
                    <h4 className="text-[#F5F1E6] font-semibold mb-1">Intellectual Growth</h4>
                    <p className="text-[#A89F8F]">Develop critical thinking and persuasive communication</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-lg overflow-hidden border-2 border-[#C9A227]/30">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1598177183267-28a7765536de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBncmVlayUyMGNvbHVtbiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzE5MzY1Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Classical Greek columns"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-b from-[#1A1A1A] to-[#0B0B0B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6] mb-6">
              Ready to Enter the <span className="gold-text-gradient">Arena?</span>
            </h2>
            <p className="text-xl text-[#A89F8F] mb-12">
              Join thousands of debaters sharpening their minds and competing for intellectual glory
            </p>
            <button
              onClick={() => navigate("/auth")}
              className="px-12 py-5 rounded-lg gold-gradient text-[#0B0B0B] text-lg font-semibold hover:scale-105 transition-transform gold-glow flex items-center gap-3 mx-auto"
            >
              Begin Your Journey
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

