import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Wifi, WifiOff, Users, Globe, Clock, Zap, ArrowLeft } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

export function ModeSelection() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-12 noise-grain">
      <div className="max-w-5xl mx-auto px-4">

        {/* Back to Dashboard */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-[#A89F8F] hover:text-[#C9A227] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A227] text-sm tracking-widest uppercase mb-4">
            Welcome, {user?.displayName || "Debater"}
          </p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#F5F1E6] mb-4">
            Choose Your <span className="gold-text-gradient">Arena</span>
          </h1>
          <p className="text-xl text-[#A89F8F] max-w-xl mx-auto">
            How would you like to debate today?
          </p>
        </motion.div>

        {/* Two mode cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

          {/* Offline Mode */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate("/offline/setup")}
            className="group cursor-pointer"
          >
            <div className="relative bg-[#1A1A1A] border-2 border-[#C9A227]/20 rounded-2xl p-10 h-full hover:border-[#C9A227] hover:bg-[#1A1A1A]/80 transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,162,39,0.15)]">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 mb-8">
                <WifiOff className="w-3 h-3 text-[#C9A227]" />
                <span className="text-[#C9A227] text-xs tracking-widest uppercase">No Internet Needed</span>
              </div>

              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center mb-8 group-hover:bg-[#C9A227]/20 transition-all">
                <Users className="w-10 h-10 text-[#C9A227]" />
              </div>

              <h2 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-4">
                Offline Debate
              </h2>
              <p className="text-[#A89F8F] leading-relaxed mb-8">
                Perfect for classrooms, college events, and competitions.
                Everyone is in the same room. Use Debatrix as your
                moderator and timekeeper.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {[
                  { icon: Clock, text: "Timed speaking turns" },
                  { icon: Zap, text: "AI topic randomizer" },
                  { icon: Users, text: "Up to 6 participants" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-[#C9A227]" />
                    <span className="text-[#F5F1E6] text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Arrow */}
              <div className="mt-10 flex items-center gap-2 text-[#C9A227] font-semibold group-hover:gap-4 transition-all">
                <span>Start Offline Debate</span>
                <span>→</span>
              </div>
            </div>
          </motion.div>

          {/* Online Mode */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => navigate("/online/lobby")}
            className="group cursor-pointer"
          >
            <div className="relative bg-[#1A1A1A] border-2 border-[#6B1D1D]/30 rounded-2xl p-10 h-full hover:border-[#6B1D1D] hover:bg-[#1A1A1A]/80 transition-all duration-300 hover:shadow-[0_0_40px_rgba(107,29,29,0.2)]">

              {/* Coming soon badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1D1D]/20 border border-[#6B1D1D]/40 mb-8">
                <Wifi className="w-3 h-3 text-[#F5F1E6]" />
                <span className="text-[#F5F1E6] text-xs tracking-widest uppercase">Internet Required</span>
              </div>

              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-[#6B1D1D]/10 border border-[#6B1D1D]/20 flex items-center justify-center mb-8 group-hover:bg-[#6B1D1D]/20 transition-all">
                <Globe className="w-10 h-10 text-[#F5F1E6]" />
              </div>

              <h2 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-4">
                Online Debate
              </h2>
              <p className="text-[#A89F8F] leading-relaxed mb-8">
                Debate with someone across the city or the world.
                Live video, real-time timer sync, and audience voting
                from anywhere.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {[
                  { icon: Globe, text: "Live video via Jitsi Meet" },
                  { icon: Users, text: "Audience can join and vote" },
                  { icon: Zap, text: "Real-time synced timer" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-[#A89F8F]" />
                    <span className="text-[#A89F8F] text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Arrow */}
              <div className="mt-10 flex items-center gap-2 text-[#A89F8F] font-semibold group-hover:gap-4 transition-all">
                <span>Start Online Debate</span>
                <span>→</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-[#A89F8F]/50 font-serif italic"
        >
          "The measure of intelligence is the ability to change." — Albert Einstein
        </motion.p>
      </div>
    </div>
  );
}

