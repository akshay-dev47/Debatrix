import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  User, Mail, Calendar, Trophy, Target, Flame, Award,
  Edit2, Save, X, Settings, Bell, Shield, LogOut,
} from "lucide-react";
import { signOut, updateProfile } from "firebase/auth";
import { auth } from "../../../lib/firebase";
import { useAuth } from "../../../context/AuthContext";
import {
  UserDebateRecord,
  getUserDebateStats,
  loadUserDebates,
} from "../../../lib/userDebates";

export function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);
  const [debates, setDebates] = useState<UserDebateRecord[]>([]);

  useEffect(() => {
    if (!user) return;
    loadUserDebates(user.uid)
      .then(setDebates)
      .catch((error) => console.error("Failed to load profile debates:", error));
  }, [user]);

  const debateStats = getUserDebateStats(debates);

  const stats = [
    { icon: Trophy, label: "Total Wins", value: String(debateStats.wins), color: "#C9A227" },
    { icon: Target, label: "Win Rate", value: `${debateStats.winRate}%`, color: "#D4AF37" },
    { icon: Flame, label: "Current Streak", value: String(debateStats.currentStreak), color: "#6B1D1D" },
    { icon: Award, label: "Total Debates", value: String(debateStats.totalDebates), color: "#B8962E" },
  ];

  const achievements = [
    { title: "First Victory", description: "Won your first debate", icon: Trophy, earned: debateStats.wins >= 1 },
    { title: "Winning Streak", description: "Win 5 debates in a row", icon: Flame, earned: debateStats.currentStreak >= 5 },
    { title: "Dedicated Debater", description: "Complete 10 debates", icon: Award, earned: debateStats.totalDebates >= 10 },
    { title: "Century Club", description: "Participate in 100 debates", icon: Target, earned: debateStats.totalDebates >= 100 },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth");
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateProfile(user, { displayName: editName });
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    } finally {
      setSaving(false);
    }
  };

  const joinDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Unknown";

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
            Your <span className="gold-text-gradient">Profile</span>
          </h1>
          <p className="text-[#A89F8F]">Manage your account and track your achievements</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <div className="text-center mb-6">
                <div className="w-32 h-32 rounded-full gold-gradient p-1 mx-auto mb-4">
                  <div className="w-full h-full rounded-full bg-[#0B0B0B] flex items-center justify-center">
                    <User className="w-16 h-16 text-[#C9A227]" />
                  </div>
                </div>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      title="Edit your display name"
                      placeholder="Enter your name"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#0B0B0B] border border-[#C9A227]/30 rounded-lg text-[#F5F1E6] text-center focus:border-[#C9A227] focus:outline-none"
                    />
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-4 py-2 rounded-lg gold-gradient text-[#0B0B0B] font-semibold text-sm flex items-center gap-1"
                      >
                        <Save className="w-4 h-4" />
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 rounded-lg bg-[#0B0B0B] border border-[#C9A227]/30 text-[#F5F1E6] text-sm flex items-center gap-1"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-serif font-bold text-[#F5F1E6] mb-1">
                      {user?.displayName || "Debater"}
                    </h2>
                    <div className="inline-block px-4 py-1 rounded-full bg-[#C9A227]/20 text-[#C9A227] text-sm font-semibold">
                      Newcomer
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#A89F8F]">
                  <Mail className="w-5 h-5 text-[#C9A227]" />
                  <span>{user?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[#A89F8F]">
                  <Calendar className="w-5 h-5 text-[#C9A227]" />
                  <span>Joined {joinDate}</span>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="w-full mt-6 px-6 py-3 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <Edit2 className="w-5 h-5" />
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full mt-3 px-6 py-3 rounded-lg bg-[#6B1D1D]/20 border border-[#6B1D1D]/40 text-red-400 font-semibold hover:bg-[#6B1D1D]/30 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-4">Quick Settings</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0B0B0B] text-[#F5F1E6] hover:bg-[#C9A227]/10 transition-colors">
                  <Settings className="w-5 h-5 text-[#C9A227]" />
                  Account Settings
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0B0B0B] text-[#F5F1E6] hover:bg-[#C9A227]/10 transition-colors">
                  <Bell className="w-5 h-5 text-[#C9A227]" />
                  Notifications
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0B0B0B] text-[#F5F1E6] hover:bg-[#C9A227]/10 transition-colors">
                  <Shield className="w-5 h-5 text-[#C9A227]" />
                  Privacy & Security
                </button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
                  >
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${stat.color}20` }}>
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                    <p className="text-3xl font-serif font-bold text-[#F5F1E6] mb-1">{stat.value}</p>
                    <p className="text-[#A89F8F] text-sm">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">Achievements</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                      <div key={index} className={`p-4 rounded-lg border bg-[#0B0B0B] border-[#C9A227]/10 ${achievement.earned ? "" : "opacity-50"}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#1A1A1A]">
                          <Icon className={`w-6 h-6 ${achievement.earned ? "text-[#C9A227]" : "text-[#A89F8F]"}`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-[#F5F1E6] font-semibold mb-1">{achievement.title}</h4>
                          <p className="text-[#A89F8F] text-sm">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">Recent Debates</h3>
              {debates.length ? (
                <div className="space-y-3">
                  {debates.slice(0, 5).map((debate) => (
                    <div key={debate.id} className="bg-[#0B0B0B] rounded-lg border border-[#C9A227]/10 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[#F5F1E6] font-semibold">{debate.topic}</p>
                          <p className="text-[#A89F8F] text-sm capitalize">{debate.mode} debate</p>
                        </div>
                        <span className="text-[#C9A227] font-semibold">
                          {debate.didWin === true ? "Won" : debate.didWin === false ? "Lost" : "Completed"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Trophy className="w-12 h-12 text-[#C9A227]/30 mb-4" />
                  <p className="text-[#A89F8F]">No debates yet.</p>
                  <p className="text-[#A89F8F] text-sm mt-1">Join or create a debate room to get started.</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}


