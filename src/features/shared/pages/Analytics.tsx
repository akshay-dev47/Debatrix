import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Trophy, Target, Calendar, Flame } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import {
  UserDebateRecord,
  getUserDebateStats,
  loadUserDebates,
} from "../../../lib/userDebates";

function monthLabel(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short" });
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function Analytics() {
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
      .catch((error) => console.error("Failed to load analytics debates:", error))
      .finally(() => {
        if (!cancelled) setLoadingDebates(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const debateStats = getUserDebateStats(debates);
  const performanceData = useMemo(() => {
    const ordered = [...debates].reverse();
    const byMonth = new Map<string, { month: string; points: number; debates: number }>();
    ordered.forEach((debate) => {
      const key = `${debate.finishedAt.getFullYear()}-${debate.finishedAt.getMonth()}`;
      const current = byMonth.get(key) ?? {
        month: monthLabel(debate.finishedAt),
        points: 0,
        debates: 0,
      };
      current.points += debate.points;
      current.debates += 1;
      byMonth.set(key, current);
    });
    return Array.from(byMonth.values()).map((item) => ({
      month: item.month,
      score: Math.round(item.points / item.debates),
      debates: item.debates,
    }));
  }, [debates]);

  const winRateData = [
    { name: "Wins", value: debateStats.wins, color: "#C9A227" },
    { name: "Losses", value: debateStats.losses, color: "#6B1D1D" },
  ].filter((item) => item.value > 0);

  const modePerformance = useMemo(() => {
    const modes = [
      { mode: "Offline", wins: 0, losses: 0 },
      { mode: "Online", wins: 0, losses: 0 },
    ];
    debates.forEach((debate) => {
      const bucket = modes.find((item) => item.mode.toLowerCase() === debate.mode);
      if (!bucket || debate.didWin === null) return;
      if (debate.didWin) bucket.wins += 1;
      else bucket.losses += 1;
    });
    return modes;
  }, [debates]);

  const stats = [
    {
      icon: Trophy,
      label: "Total Wins",
      value: String(debateStats.wins),
      change: debateStats.resolvedDebates ? `${debateStats.losses} losses` : "No win/loss yet",
    },
    {
      icon: Target,
      label: "Win Rate",
      value: `${debateStats.winRate}%`,
      change: `${debateStats.resolvedDebates} scored debates`,
    },
    {
      icon: Calendar,
      label: "Total Debates",
      value: String(debateStats.totalDebates),
      change: "Saved in Firestore",
    },
    {
      icon: Flame,
      label: "Win Streak",
      value: String(debateStats.currentStreak),
      change: "Current",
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
            Performance <span className="gold-text-gradient">Analytics</span>
          </h1>
          <p className="text-[#A89F8F]">
            Track your saved debate records from Firestore.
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
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#0B0B0B]" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-[#C9A227]" />
                </div>
                <p className="text-3xl font-serif font-bold text-[#F5F1E6] mb-1">
                  {stat.value}
                </p>
                <p className="text-[#A89F8F] text-sm mb-2">{stat.label}</p>
                <p className="text-[#C9A227] text-xs">{stat.change}</p>
              </motion.div>
            );
          })}
        </div>

        {loadingDebates ? (
          <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#C9A227]/20 text-[#A89F8F]">
            Loading analytics...
          </div>
        ) : debates.length ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
              >
                <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                  Performance Trend
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                    <XAxis dataKey="month" stroke="#A89F8F" />
                    <YAxis stroke="#A89F8F" />
                    <Tooltip contentStyle={{ backgroundColor: "#1A1A1A", border: "1px solid #C9A227", borderRadius: "8px", color: "#F5F1E6" }} />
                    <Legend />
                    <Line type="monotone" dataKey="score" stroke="#C9A227" strokeWidth={3} dot={{ fill: "#C9A227", r: 5 }} name="Average Points" />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
              >
                <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                  Win Rate Distribution
                </h3>
                {winRateData.length ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={winRateData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={100} dataKey="value">
                        {winRateData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#1A1A1A", border: "1px solid #C9A227", borderRadius: "8px", color: "#F5F1E6" }} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-[#A89F8F]">
                    Win/loss appears after your name matches a speaker.
                  </div>
                )}
                <div className="mt-4 text-center">
                  <p className="text-4xl font-serif font-bold gold-text-gradient">{debateStats.winRate}%</p>
                  <p className="text-[#A89F8F]">Overall Win Rate</p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20 mb-8"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Performance by Mode
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={modePerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                  <XAxis dataKey="mode" stroke="#A89F8F" />
                  <YAxis stroke="#A89F8F" />
                  <Tooltip contentStyle={{ backgroundColor: "#1A1A1A", border: "1px solid #C9A227", borderRadius: "8px", color: "#F5F1E6" }} />
                  <Legend />
                  <Bar dataKey="wins" fill="#C9A227" name="Wins" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="losses" fill="#6B1D1D" name="Losses" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Recent Debate History
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#C9A227]/20">
                      <th className="text-left py-3 px-4 text-[#C9A227] font-semibold">Date</th>
                      <th className="text-left py-3 px-4 text-[#C9A227] font-semibold">Topic</th>
                      <th className="text-left py-3 px-4 text-[#C9A227] font-semibold">Mode</th>
                      <th className="text-center py-3 px-4 text-[#C9A227] font-semibold">Points</th>
                      <th className="text-center py-3 px-4 text-[#C9A227] font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {debates.map((debate) => (
                      <tr key={debate.id} className="border-b border-[#C9A227]/10 hover:bg-[#0B0B0B] transition-colors">
                        <td className="py-4 px-4 text-[#A89F8F] text-sm">{formatDate(debate.finishedAt)}</td>
                        <td className="py-4 px-4 text-[#F5F1E6]">{debate.topic}</td>
                        <td className="py-4 px-4 text-[#A89F8F] capitalize">{debate.mode}</td>
                        <td className="py-4 px-4 text-center text-[#F5F1E6] font-semibold">{debate.points}</td>
                        <td className="py-4 px-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${debate.didWin === true ? "bg-[#C9A227]/20 text-[#C9A227]" : debate.didWin === false ? "bg-[#6B1D1D]/20 text-[#6B1D1D]" : "bg-[#A89F8F]/20 text-[#A89F8F]"}`}>
                            {debate.didWin === true ? "Won" : debate.didWin === false ? "Lost" : "Completed"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </>
        ) : (
          <div className="bg-[#1A1A1A] rounded-lg p-10 border border-[#C9A227]/20 text-center">
            <Trophy className="w-12 h-12 text-[#C9A227]/40 mx-auto mb-4" />
            <p className="text-[#F5F1E6] font-semibold mb-1">No analytics yet</p>
            <p className="text-[#A89F8F]">Finish a debate and declare a winner to generate charts.</p>
          </div>
        )}
      </div>
    </div>
  );
}



