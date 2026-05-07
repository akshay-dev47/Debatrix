import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Users, 
  TrendingUp,
  ArrowRight,
  Trophy,
  Target,
  Flame
} from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();

  const upcomingDebates = [
    {
      id: 1,
      topic: "Artificial Intelligence poses more threats than opportunities",
      date: "Feb 25, 2026",
      time: "14:00 UTC",
      participants: 8,
      format: "Oxford Style"
    },
    {
      id: 2,
      topic: "Universal Basic Income is economically viable",
      date: "Feb 26, 2026",
      time: "16:30 UTC",
      participants: 6,
      format: "Parliamentary"
    },
    {
      id: 3,
      topic: "Social media should be regulated as a public utility",
      date: "Feb 27, 2026",
      time: "18:00 UTC",
      participants: 10,
      format: "Lincoln-Douglas"
    }
  ];

  const recentDebates = [
    {
      topic: "Democracy is the best form of government",
      result: "Won",
      score: 87,
      date: "Feb 20, 2026"
    },
    {
      topic: "Climate action requires economic sacrifice",
      result: "Lost",
      score: 72,
      date: "Feb 18, 2026"
    },
    {
      topic: "Technology has improved quality of life",
      result: "Won",
      score: 91,
      date: "Feb 15, 2026"
    }
  ];

  const stats = [
    {
      icon: Trophy,
      label: "Win Rate",
      value: "68%",
      change: "+5%",
      color: "#C9A227"
    },
    {
      icon: Target,
      label: "Total Debates",
      value: "47",
      change: "+3",
      color: "#D4AF37"
    },
    {
      icon: Flame,
      label: "Current Streak",
      value: "5",
      change: "Active",
      color: "#6B1D1D"
    },
    {
      icon: TrendingUp,
      label: "Rank",
      value: "#142",
      change: "↑ 8",
      color: "#B8962E"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-12 noise-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">
            Welcome back, <span className="gold-text-gradient">Debater</span>
          </h1>
          <p className="text-[#A89F8F]">
            Ready to sharpen your arguments and rise through the ranks?
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20 hover:border-[#C9A227]/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
  className="w-12 h-12 rounded-lg flex items-center justify-center"
  data-color={stat.color}
  style={{ backgroundColor: `${stat.color}20` }}
>
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                  <span className="text-sm text-[#C9A227]">{stat.change}</span>
                </div>
                <p className="text-3xl font-serif font-bold text-[#F5F1E6] mb-1">
                  {stat.value}
                </p>
                <p className="text-[#A89F8F] text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Upcoming Debates */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Topic Suggestion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-morphic rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-xl font-serif font-bold text-[#F5F1E6]">
                  AI Suggested Topic
                </h3>
              </div>
              <p className="text-lg text-[#F5F1E6] mb-4">
                "Should governments regulate social media algorithms to prevent echo chambers?"
              </p>
              <button className="px-6 py-2 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-105 transition-transform">
                Start This Debate
              </button>
            </motion.div>

            {/* Upcoming Debates */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Upcoming Debates
              </h3>
              <div className="space-y-4">
                {upcomingDebates.map((debate) => (
                  <div
                    key={debate.id}
                    className="bg-[#0B0B0B] rounded-lg p-4 border border-[#C9A227]/10 hover:border-[#C9A227]/30 transition-all cursor-pointer group"
                    onClick={() => navigate(`/debate/${debate.id}`)}
                  >
                    <h4 className="text-[#F5F1E6] font-semibold mb-3 group-hover:text-[#C9A227] transition-colors">
                      {debate.topic}
                    </h4>
                    <div className="flex flex-wrap gap-4 text-sm text-[#A89F8F]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {debate.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {debate.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {debate.participants} participants
                      </div>
                    </div>
                    <div className="mt-3 inline-block px-3 py-1 rounded-full bg-[#C9A227]/20 text-[#C9A227] text-xs">
                      {debate.format}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 px-6 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all flex items-center justify-center gap-2">
                View All Debates
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Sidebar - Recent Performance */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Recent Performance
              </h3>
              <div className="space-y-4">
                {recentDebates.map((debate, index) => (
                  <div
                    key={index}
                    className="pb-4 border-b border-[#C9A227]/10 last:border-0 last:pb-0"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          debate.result === "Won"
                            ? "bg-[#C9A227]/20 text-[#C9A227]"
                            : "bg-[#6B1D1D]/20 text-[#6B1D1D]"
                        }`}
                      >
                        {debate.result}
                      </span>
                      <span className="text-2xl font-serif font-bold text-[#F5F1E6]">
                        {debate.score}
                      </span>
                    </div>
                    <p className="text-sm text-[#F5F1E6] mb-1">{debate.topic}</p>
                    <p className="text-xs text-[#A89F8F]">{debate.date}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-gradient-to-br from-[#C9A227]/20 to-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/30"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                Quick Actions
              </h3>
              <p className="text-[#A89F8F] text-sm mb-4">
                Jump straight into debate practice or analysis
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/debate/new")}
                  className="w-full px-4 py-3 rounded-lg bg-[#C9A227] text-[#0B0B0B] font-semibold hover:bg-[#D4AF37] transition-colors"
                >
                  Start Practice Debate
                </button>
                <button
                  onClick={() => navigate("/analytics")}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
                >
                  View Analytics
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
