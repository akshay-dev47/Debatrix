import { motion } from "motion/react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0B0B0B] flex flex-col items-center justify-center z-50">

      {/* Outer slow rotating ring */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C9A227] border-r-[#C9A227]/30"
        />

        {/* Middle glow ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 rounded-full border border-[#C9A227]/20 border-b-[#C9A227]/60"
        />

        {/* Pulsing gold glow behind token */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-32 h-32 rounded-full bg-[#C9A227]/20 blur-xl"
        />

        {/* Token image */}
        <motion.img
          src="/Debatrix_Token.png"
          alt="Debatrix"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-28 h-28 object-contain relative z-10 drop-shadow-lg"
        />
      </div>

      {/* App name */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-8 text-2xl font-serif font-bold tracking-widest"
        style={{
          background: "linear-gradient(135deg, #C9A227, #D4AF37, #B8962E)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        DEBATRIX
      </motion.p>

      {/* Animated dots */}
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#C9A227]"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}


