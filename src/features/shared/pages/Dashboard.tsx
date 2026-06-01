import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Sparkles,
  Users,
  ArrowRight,
  Trophy,
  Target,
  Flame,
  BarChart3,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import {
  UserDebateRecord,
  getUserDebateStats,
  loadUserDebates,
} from "../../../lib/userDebates";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [debates, setDebates] = useState<UserDebateRecord[]>([]);
  const [loadingDebates, setLoadingDebates] = useState(true);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setLoadingDebates(true);
    loadUserDebates(user.uid)
      .then((records) => {
        if (!cancelled) setDebates(records);
      })
      .catch((error) => console.error("Failed to load dashboard debates:", error))
      .finally(() => {
        if (!cancelled) setLoadingDebates(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const debateStats = getUserDebateStats(debates);
  const recentDebates = debates.slice(0, 3);

  const stats = [
    {
      icon: Trophy,
      label: "Win Rate",
      value: `${debateStats.winRate}%`,
      change: debateStats.resolvedDebates ? `${debateStats.wins} wins` : "No results",
      color: "#C9A227",
    },
    {
      icon: Target,
      label: "Total Debates",
      value: String(debateStats.totalDebates),
      change: debates.length ? "Saved" : "Start one",
      color: "#D4AF37",
    },
    {
      icon: Flame,
      label: "Current Streak",
      value: String(debateStats.currentStreak),
      change: debateStats.currentStreak ? "Active" : "Build it",
      color: "#6B1D1D",
    },
    {
      icon: BarChart3,
      label: "Points",
      value: String(debateStats.points),
      change: "Profile score",
      color: "#B8962E",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-12 noise-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-serif font-bold text-[#F5F1E6] mb-2">
            Welcome back,{" "}
            <span className="gold-text-gradient">{user?.displayName || "Debater"}</span>
          </h1>
          <p className="text-[#A89F8F]">
            Your debate history, performance, and next actions now come from Firestore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20 hover:border-[#C9A227]/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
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
          <div className="lg:col-span-2 space-y-6">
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
              <button
                onClick={() => navigate("/mode")}
                className="px-6 py-2 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-105 transition-transform"
              >
                Start This Debate
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Debate Activity
              </h3>
              {loadingDebates ? (
                <p className="text-[#A89F8F]">Loading your debate history...</p>
              ) : recentDebates.length ? (
                <div className="space-y-4">
                  {recentDebates.map((debate) => (
                    <div
                      key={debate.id}
                      className="bg-[#0B0B0B] rounded-lg p-4 border border-[#C9A227]/10"
                    >
                      <h4 className="text-[#F5F1E6] font-semibold mb-3">
                        {debate.topic}
                      </h4>
                      <div className="flex flex-wrap gap-3 text-sm text-[#A89F8F]">
                        <span>{formatDate(debate.finishedAt)}</span>
                        <span className="capitalize">{debate.mode}</span>
                        <span>{debate.rounds} rounds</span>
                        <span>Winner: {debate.winner === "for" ? "FOR" : "AGAINST"}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#0B0B0B] rounded-lg p-8 border border-[#C9A227]/10 text-center">
                  <Users className="w-10 h-10 text-[#C9A227]/40 mx-auto mb-3" />
                  <p className="text-[#F5F1E6] font-semibold mb-1">No saved debates yet</p>
                  <p className="text-[#A89F8F] text-sm">
                    Complete an offline or online debate to fill your dashboard.
                  </p>
                </div>
              )}
              <button
                onClick={() => navigate("/analytics")}
                className="w-full mt-6 px-6 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all flex items-center justify-center gap-2"
              >
                View Analytics
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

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
                {recentDebates.length ? (
                  recentDebates.map((debate) => (
                    <div
                      key={debate.id}
                      className="pb-4 border-b border-[#C9A227]/10 last:border-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            debate.didWin === true
                              ? "bg-[#C9A227]/20 text-[#C9A227]"
                              : debate.didWin === false
                                ? "bg-[#6B1D1D]/20 text-[#6B1D1D]"
                                : "bg-[#A89F8F]/20 text-[#A89F8F]"
                          }`}
                        >
                          {debate.didWin === true
                            ? "Won"
                            : debate.didWin === false
                              ? "Lost"
                              : "Completed"}
                        </span>
                        <span className="text-2xl font-serif font-bold text-[#F5F1E6]">
                          {debate.points}
                        </span>
                      </div>
                      <p className="text-sm text-[#F5F1E6] mb-1">{debate.topic}</p>
                      <p className="text-xs text-[#A89F8F]">{formatDate(debate.finishedAt)}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-[#A89F8F] text-sm">
                    Your latest completed debates will appear here.
                  </p>
                )}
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
                  onClick={() => navigate("/mode")}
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



