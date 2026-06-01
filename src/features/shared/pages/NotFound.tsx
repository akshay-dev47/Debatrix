import { Link } from "react-router";
import { motion } from "motion/react";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center noise-grain">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-serif font-bold gold-text-gradient mb-4">
            404
          </h1>
          <h2 className="text-3xl font-serif font-bold text-[#F5F1E6] mb-4">
            Debate Not Found
          </h2>
          <p className="text-xl text-[#A89F8F] mb-8">
            The page you're looking for has been defeated in intellectual combat and no longer exists.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg gold-gradient text-[#0B0B0B] font-semibold hover:scale-105 transition-transform"
            >
              <Home className="w-5 h-5" />
              Return Home
            </Link>
            <Link
              to="/dashboard"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 transition-all"
            >
              <Search className="w-5 h-5" />
              Go to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


