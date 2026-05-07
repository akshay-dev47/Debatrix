import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useParams, useNavigate } from "react-router";
import { 
  Clock, 
  Users, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  FileText,
  Settings,
  Crown,
  Timer
} from "lucide-react";

export function DebateRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [currentSpeaker, setCurrentSpeaker] = useState("proposition");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const debate = {
    topic: "Artificial Intelligence poses more threats than opportunities to humanity",
    format: "Oxford Style",
    moderator: "Dr. Marcus Chen",
    participants: {
      proposition: [
        { name: "Sarah Mitchell", role: "Lead Speaker", avatar: "👤" },
        { name: "James Rodriguez", role: "Rebuttal", avatar: "👤" }
      ],
      opposition: [
        { name: "Elena Vasquez", role: "Lead Speaker", avatar: "👤" },
        { name: "David Kim", role: "Rebuttal", avatar: "👤" }
      ]
    }
  };

  const speakerQueue = [
    { name: "Sarah Mitchell", side: "Proposition", duration: "5:00", status: "current" },
    { name: "Elena Vasquez", side: "Opposition", duration: "5:00", status: "next" },
    { name: "James Rodriguez", side: "Proposition", duration: "3:00", status: "upcoming" },
    { name: "David Kim", side: "Opposition", duration: "3:00", status: "upcoming" }
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20 pb-8 noise-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[#C9A227] hover:text-[#D4AF37] mb-4 transition-colors"
          >
            ← Back to Dashboard
          </button>
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-5 h-5 text-[#C9A227]" />
                  <span className="text-[#C9A227] text-sm">{debate.format}</span>
                </div>
                <h1 className="text-2xl font-serif font-bold text-[#F5F1E6] mb-2">
                  {debate.topic}
                </h1>
                <p className="text-[#A89F8F]">
                  Moderated by <span className="text-[#C9A227]">{debate.moderator}</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-4 py-2 rounded-lg bg-[#C9A227]/20 text-[#C9A227] font-semibold">
                  Live
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timer Widget */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#1A1A1A] rounded-lg p-8 border border-[#C9A227]/20 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Timer className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-lg font-serif text-[#F5F1E6]">Speaking Time</h3>
              </div>
              <div className="relative inline-block">
                <svg className="w-48 h-48" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#1A1A1A"
                    strokeWidth="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="url(#goldGradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${(timeLeft / 180) * 565} 565`}
                    transform="rotate(-90 100 100)"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="50%" stopColor="#C9A227" />
                      <stop offset="100%" stopColor="#B8962E" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-serif font-bold gold-text-gradient">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                    isRunning
                      ? "bg-[#6B1D1D] text-[#F5F1E6] hover:bg-[#6B1D1D]/80"
                      : "gold-gradient text-[#0B0B0B] hover:scale-105"
                  }`}
                >
                  {isRunning ? "Pause" : "Start"}
                </button>
                <button
                  onClick={() => {
                    setTimeLeft(180);
                    setIsRunning(false);
                  }}
                  className="px-8 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
                >
                  Reset
                </button>
              </div>
            </motion.div>

            {/* Participants */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Debate Participants
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Proposition */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227]" />
                    <h4 className="text-[#C9A227] font-semibold">For the Motion</h4>
                  </div>
                  <div className="space-y-3">
                    {debate.participants.proposition.map((participant, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0B0B0B] rounded-lg p-4 border border-[#C9A227]/10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#C9A227]/20 flex items-center justify-center text-xl">
                            {participant.avatar}
                          </div>
                          <div>
                            <p className="text-[#F5F1E6] font-semibold">{participant.name}</p>
                            <p className="text-[#A89F8F] text-sm">{participant.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Opposition */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-[#6B1D1D]" />
                    <h4 className="text-[#6B1D1D] font-semibold">Against the Motion</h4>
                  </div>
                  <div className="space-y-3">
                    {debate.participants.opposition.map((participant, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0B0B0B] rounded-lg p-4 border border-[#6B1D1D]/10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#6B1D1D]/20 flex items-center justify-center text-xl">
                            {participant.avatar}
                          </div>
                          <div>
                            <p className="text-[#F5F1E6] font-semibold">{participant.name}</p>
                            <p className="text-[#A89F8F] text-sm">{participant.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Moderator Controls
              </h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                    isMuted
                      ? "bg-[#6B1D1D] text-[#F5F1E6]"
                      : "bg-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/30"
                  }`}
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  {isMuted ? "Unmute" : "Mute"}
                </button>
                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                    !isVideoOn
                      ? "bg-[#6B1D1D] text-[#F5F1E6]"
                      : "bg-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/30"
                  }`}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  {isVideoOn ? "Stop Video" : "Start Video"}
                </button>
                <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/30 transition-all">
                  <MessageSquare className="w-5 h-5" />
                  Chat
                </button>
                <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/30 transition-all">
                  <Settings className="w-5 h-5" />
                  Settings
                </button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Speaker Queue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <h3 className="text-xl font-serif font-bold text-[#F5F1E6] mb-6">
                Speaker Queue
              </h3>
              <div className="space-y-3">
                {speakerQueue.map((speaker, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border ${
                      speaker.status === "current"
                        ? "bg-[#C9A227]/10 border-[#C9A227]"
                        : "bg-[#0B0B0B] border-[#C9A227]/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#F5F1E6] font-semibold">{speaker.name}</span>
                      <span className="text-[#C9A227] text-sm">{speaker.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#A89F8F] text-sm">{speaker.side}</span>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          speaker.status === "current"
                            ? "bg-[#C9A227] text-[#0B0B0B]"
                            : speaker.status === "next"
                            ? "bg-[#C9A227]/20 text-[#C9A227]"
                            : "bg-[#1A1A1A] text-[#A89F8F]"
                        }`}
                      >
                        {speaker.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Notes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-lg font-serif font-bold text-[#F5F1E6]">Notes</h3>
              </div>
              <textarea
                placeholder="Take notes during the debate..."
                className="w-full h-40 bg-[#0B0B0B] border border-[#C9A227]/20 rounded-lg p-4 text-[#F5F1E6] placeholder-[#A89F8F] focus:border-[#C9A227] focus:outline-none resize-none"
              />
            </motion.div>

            {/* Score Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-[#C9A227]/20 to-[#1A1A1A] rounded-lg p-6 border border-[#C9A227]/30"
            >
              <h3 className="text-lg font-serif font-bold text-[#F5F1E6] mb-4">
                Audience Voting
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#C9A227]/20 text-[#C9A227] hover:bg-[#C9A227]/30 transition-all">
                  <span className="flex items-center gap-2">
                    <ThumbsUp className="w-5 h-5" />
                    For the Motion
                  </span>
                  <span className="font-bold">62%</span>
                </button>
                <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#6B1D1D]/20 text-[#6B1D1D] hover:bg-[#6B1D1D]/30 transition-all">
                  <span className="flex items-center gap-2">
                    <ThumbsDown className="w-5 h-5" />
                    Against the Motion
                  </span>
                  <span className="font-bold">38%</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}