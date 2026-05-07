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
import { TrendingUp, TrendingDown, Trophy, Target, Calendar, Flame } from "lucide-react";
export function Analytics() {
  const performanceData = [
    { month: "Aug", score: 65, debates: 5 },
    { month: "Sep", score: 72, debates: 8 },
    { month: "Oct", score: 68, debates: 7 },
    { month: "Nov", score: 78, debates: 9 },
    { month: "Dec", score: 82, debates: 10 },
    { month: "Jan", score: 85, debates: 12 },
    { month: "Feb", score: 88, debates: 11 },
  ];

  const winRateData = [
    { name: "Wins", value: 32, color: "#C9A227" },
    { name: "Losses", value: 15, color: "#6B1D1D" },
  ];

  const topicPerformance = [
    { topic: "Politics", wins: 12, losses: 3 },
    { topic: "Technology", wins: 8, losses: 5 },
    { topic: "Philosophy", wins: 6, losses: 4 },
    { topic: "Economics", wins: 4, losses: 2 },
    { topic: "Ethics", wins: 2, losses: 1 },
  ];

  const debateHistory = [
    {
      date: "Feb 20, 2026",
      topic: "Democracy is the best form of government",
      result: "Won",
      score: 87,
      opponent: "Michael Chen",
    },
    {
      date: "Feb 18, 2026",
      topic: "Climate action requires economic sacrifice",
      result: "Lost",
      score: 72,
      opponent: "Sarah Johnson",
    },
    {
      date: "Feb 15, 2026",
      topic: "Technology has improved quality of life",
      result: "Won",
      score: 91,
      opponent: "David Martinez",
    },
    {
      date: "Feb 12, 2026",
      topic: "Universal healthcare is a human right",
      result: "Won",
      score: 84,
      opponent: "Emma Williams",
    },
    {
      date: "Feb 10, 2026",
      topic: "Social media does more harm than good",
      result: "Lost",
      score: 68,
      opponent: "James Anderson",
    },
  ];

  const stats = [
    {
      icon: Trophy,
      label: "Total Wins",
      value: "32",
      change: "+3 this month",
      changeType: "positive",
    },
    {
      icon: Target,
      label: "Avg Score",
      value: "85.2",
      change: "+2.3 points",
      changeType: "positive",
    },
    {
      icon: Calendar,
      label: "Total Debates",
      value: "47",
      change: "+5 this month",
      changeType: "positive",
    },
    {
      icon: Flame,
      label: "Win Streak",
      value: "5",
      change: "Current",
      changeType: "neutral",
    },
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
            Performance <span className="gold-text-gradient">Analytics</span>
          </h1>
          <p className="text-[#A89F8F]">
            Track your progress and identify areas for improvement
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
                className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#0B0B0B]" />
                  </div>
                  {stat.changeType === "positive" ? (
                    <TrendingUp className="w-5 h-5 text-[#C9A227]" />
                  ) : stat.changeType === "negative" ? (
                    <TrendingDown className="w-5 h-5 text-[#6B1D1D]" />
                  ) : null}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Performance Over Time */}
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
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A1A",
                    border: "1px solid #C9A227",
                    borderRadius: "8px",
                    color: "#F5F1E6",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#C9A227"
                  strokeWidth={3}
                  dot={{ fill: "#C9A227", r: 5 }}
                  name="Average Score"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Win Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
          >
            <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
              Win Rate Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={winRateData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {winRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A1A",
                    border: "1px solid #C9A227",
                    borderRadius: "8px",
                    color: "#F5F1E6",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-4xl font-serif font-bold gold-text-gradient">68%</p>
              <p className="text-[#A89F8F]">Overall Win Rate</p>
            </div>
          </motion.div>
        </div>

        {/* Topic Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20 mb-8"
        >
          <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
            Performance by Topic
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topicPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
              <XAxis dataKey="topic" stroke="#A89F8F" />
              <YAxis stroke="#A89F8F" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #C9A227",
                  borderRadius: "8px",
                  color: "#F5F1E6",
                }}
              />
              <Legend />
              <Bar dataKey="wins" fill="#C9A227" name="Wins" radius={[8, 8, 0, 0]} />
              <Bar dataKey="losses" fill="#6B1D1D" name="Losses" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Debate History */}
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
                  <th className="text-left py-3 px-4 text-[#C9A227] font-semibold">Opponent</th>
                  <th className="text-center py-3 px-4 text-[#C9A227] font-semibold">Score</th>
                  <th className="text-center py-3 px-4 text-[#C9A227] font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                {debateHistory.map((debate, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#C9A227]/10 hover:bg-[#0B0B0B] transition-colors"
                  >
                    <td className="py-4 px-4 text-[#A89F8F] text-sm">{debate.date}</td>
                    <td className="py-4 px-4 text-[#F5F1E6]">{debate.topic}</td>
                    <td className="py-4 px-4 text-[#A89F8F]">{debate.opponent}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-[#F5F1E6] font-semibold">{debate.score}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          debate.result === "Won"
                            ? "bg-[#C9A227]/20 text-[#C9A227]"
                            : "bg-[#6B1D1D]/20 text-[#6B1D1D]"
                        }`}
                      >
                        {debate.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
