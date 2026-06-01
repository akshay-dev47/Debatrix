import { motion } from "motion/react";
import { Trophy, Award, Crown, Medal, Star } from "lucide-react";
import { ImageWithFallback } from "../../../features/shared/components/figma/ImageWithFallback";

export function Leaderboard() {
  const topDebaters = [
    {
      rank: 1,
      name: "Marcus Chen",
      avatar: "👤",
      wins: 156,
      winRate: 94,
      totalDebates: 166,
      points: 8420,
      badge: "Grandmaster",
    },
    {
      rank: 2,
      name: "Elena Rodriguez",
      avatar: "👤",
      wins: 142,
      winRate: 91,
      totalDebates: 156,
      points: 7890,
      badge: "Master",
    },
    {
      rank: 3,
      name: "James Kim",
      avatar: "👤",
      wins: 134,
      winRate: 89,
      totalDebates: 151,
      points: 7540,
      badge: "Master",
    },
    {
      rank: 4,
      name: "Sarah Mitchell",
      avatar: "👤",
      wins: 128,
      winRate: 88,
      totalDebates: 145,
      points: 7210,
      badge: "Expert",
    },
    {
      rank: 5,
      name: "David Anderson",
      avatar: "👤",
      wins: 119,
      winRate: 86,
      totalDebates: 138,
      points: 6850,
      badge: "Expert",
    },
    {
      rank: 6,
      name: "Lisa Thompson",
      avatar: "👤",
      wins: 112,
      winRate: 84,
      totalDebates: 133,
      points: 6420,
      badge: "Expert",
    },
    {
      rank: 7,
      name: "Michael Wang",
      avatar: "👤",
      wins: 105,
      winRate: 82,
      totalDebates: 128,
      points: 6120,
      badge: "Advanced",
    },
    {
      rank: 8,
      name: "Emma Davis",
      avatar: "👤",
      wins: 98,
      winRate: 80,
      totalDebates: 122,
      points: 5780,
      badge: "Advanced",
    },
    {
      rank: 9,
      name: "Alex Johnson",
      avatar: "👤",
      wins: 89,
      winRate: 78,
      totalDebates: 114,
      points: 5320,
      badge: "Advanced",
    },
    {
      rank: 10,
      name: "Your Name",
      avatar: "👤",
      wins: 32,
      winRate: 68,
      totalDebates: 47,
      points: 2150,
      badge: "Intermediate",
      isCurrentUser: true,
    },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-[#C9A227]" />;
      case 2:
        return <Medal className="w-6 h-6 text-[#A89F8F]" />;
      case 3:
        return <Award className="w-6 h-6 text-[#B8962E]" />;
      default:
        return <Star className="w-5 h-5 text-[#A89F8F]" />;
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Grandmaster":
        return "bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#0B0B0B]";
      case "Master":
        return "bg-[#C9A227]/30 text-[#C9A227]";
      case "Expert":
        return "bg-[#D4AF37]/30 text-[#D4AF37]";
      case "Advanced":
        return "bg-[#B8962E]/30 text-[#B8962E]";
      default:
        return "bg-[#A89F8F]/30 text-[#A89F8F]";
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-12 noise-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-[#C9A227]" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E6]">
              Global <span className="gold-text-gradient">Leaderboard</span>
            </h1>
            <Trophy className="w-8 h-8 text-[#C9A227]" />
          </div>
          <p className="text-xl text-[#A89F8F]">
            The finest debaters competing for intellectual glory
          </p>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 2nd Place */}
            <div className="md:order-1 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative mb-4"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#A89F8F] to-[#6B6B6B] p-1">
                  <div className="w-full h-full rounded-full bg-[#1A1A1A] flex items-center justify-center text-5xl">
                    {topDebaters[1].avatar}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-[#A89F8F] flex items-center justify-center border-4 border-[#0B0B0B]">
                  <span className="text-[#0B0B0B] font-bold text-xl">2</span>
                </div>
              </motion.div>
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                {topDebaters[1].name}
              </h3>
              <div className={`px-4 py-1 rounded-full text-xs font-semibold mb-2 ${getBadgeColor(topDebaters[1].badge)}`}>
                {topDebaters[1].badge}
              </div>
              <p className="text-3xl font-serif font-bold gold-text-gradient mb-1">
                {topDebaters[1].points}
              </p>
              <p className="text-[#A89F8F] text-sm">{topDebaters[1].wins} wins • {topDebaters[1].winRate}% rate</p>
            </div>

            {/* 1st Place */}
            <div className="md:order-2 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="relative mb-4"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <Crown className="w-12 h-12 text-[#C9A227] animate-pulse" />
                </div>
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C9A227] p-1">
                  <div className="w-full h-full rounded-full bg-[#1A1A1A] flex items-center justify-center text-6xl">
                    {topDebaters[0].avatar}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full gold-gradient flex items-center justify-center border-4 border-[#0B0B0B] gold-glow">
                  <span className="text-[#0B0B0B] font-bold text-2xl">1</span>
                </div>
              </motion.div>
              <h3 className="text-2xl font-serif font-bold text-[#F5F1E6] mb-2">
                {topDebaters[0].name}
              </h3>
              <div className={`px-4 py-1 rounded-full text-xs font-semibold mb-2 ${getBadgeColor(topDebaters[0].badge)}`}>
                {topDebaters[0].badge}
              </div>
              <p className="text-4xl font-serif font-bold gold-text-gradient mb-1">
                {topDebaters[0].points}
              </p>
              <p className="text-[#A89F8F]">{topDebaters[0].wins} wins • {topDebaters[0].winRate}% rate</p>
            </div>

            {/* 3rd Place */}
            <div className="md:order-3 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="relative mb-4"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#B8962E] to-[#8B7023] p-1">
                  <div className="w-full h-full rounded-full bg-[#1A1A1A] flex items-center justify-center text-5xl">
                    {topDebaters[2].avatar}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-[#B8962E] flex items-center justify-center border-4 border-[#0B0B0B]">
                  <span className="text-[#0B0B0B] font-bold text-xl">3</span>
                </div>
              </motion.div>
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-2">
                {topDebaters[2].name}
              </h3>
              <div className={`px-4 py-1 rounded-full text-xs font-semibold mb-2 ${getBadgeColor(topDebaters[2].badge)}`}>
                {topDebaters[2].badge}
              </div>
              <p className="text-3xl font-serif font-bold gold-text-gradient mb-1">
                {topDebaters[2].points}
              </p>
              <p className="text-[#A89F8F] text-sm">{topDebaters[2].wins} wins • {topDebaters[2].winRate}% rate</p>
            </div>
          </div>
        </motion.div>

        {/* Rankings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-[#1A1A1A] rounded-lg border border-[#C9A227]/20 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#C9A227]/20 bg-[#0B0B0B]">
                  <th className="text-left py-4 px-6 text-[#C9A227] font-serif">Rank</th>
                  <th className="text-left py-4 px-6 text-[#C9A227] font-serif">Debater</th>
                  <th className="text-center py-4 px-6 text-[#C9A227] font-serif">Badge</th>
                  <th className="text-center py-4 px-6 text-[#C9A227] font-serif">Wins</th>
                  <th className="text-center py-4 px-6 text-[#C9A227] font-serif">Win Rate</th>
                  <th className="text-center py-4 px-6 text-[#C9A227] font-serif">Debates</th>
                  <th className="text-center py-4 px-6 text-[#C9A227] font-serif">Points</th>
                </tr>
              </thead>
              <tbody>
                {topDebaters.map((debater, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.05 }}
                    className={`border-b border-[#C9A227]/10 hover:bg-[#0B0B0B] transition-colors ${
                      debater.isCurrentUser ? "bg-[#C9A227]/5 border-l-4 border-l-[#C9A227]" : ""
                    }`}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {getRankIcon(debater.rank)}
                        <span className="text-[#F5F1E6] font-bold">{debater.rank}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#C9A227]/20 flex items-center justify-center text-xl">
                          {debater.avatar}
                        </div>
                        <span className={`font-semibold ${debater.isCurrentUser ? "text-[#C9A227]" : "text-[#F5F1E6]"}`}>
                          {debater.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(debater.badge)}`}>
                        {debater.badge}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center text-[#F5F1E6] font-semibold">
                      {debater.wins}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`font-semibold ${debater.winRate >= 90 ? "text-[#C9A227]" : "text-[#F5F1E6]"}`}>
                        {debater.winRate}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center text-[#A89F8F]">
                      {debater.totalDebates}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-[#C9A227] font-bold">
                        {debater.points.toLocaleString()}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Trophy Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="max-w-md mx-auto rounded-lg overflow-hidden border-2 border-[#C9A227]/30">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1598968429739-b1bb16b888b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waHklMjBnb2xkJTIwd2lubmVyfGVufDF8fHx8MTc3MTg4MDg5NHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Trophy"
              className="w-full h-64 object-cover opacity-70"
            />
          </div>
          <p className="mt-6 text-xl font-serif italic text-[#A89F8F]">
            "Victory belongs to the most persevering."
          </p>
          <p className="mt-2 text-[#C9A227]">— Napoleon Bonaparte</p>
        </motion.div>
      </div>
    </div>
  );
}


