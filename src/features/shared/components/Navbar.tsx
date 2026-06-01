import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../../lib/firebase";
import { useAuth } from "../../../context/AuthContext";
import { Menu, X, Trophy, BarChart3, User, Shuffle, Zap } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isLanding = location.pathname === "/";
  const isAuthenticated = !!user;

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth");
    setIsOpen(false);
  };

  const navLinks = isAuthenticated
    ? [
        { to: "/dashboard", label: "Dashboard", icon: Menu },
        { to: "/mode", label: "Debate", icon: Zap },
        { to: "/topics", label: "Topics", icon: Shuffle },
        { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
        { to: "/analytics", label: "Analytics", icon: BarChart3 },
        { to: "/profile", label: "Profile", icon: User },
      ]
    : [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0B]/98 backdrop-blur-2xl border-b border-[#C9A227]/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-24">
         <Link to="/" className="flex items-center flex-shrink-0">
  <img
    src="/debatrix-logo.png"
    alt="Debatrix"
    className="h-14 w-auto object-contain transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(201,162,39,0.8)]"
  />
</Link>

          <div className="hidden md:flex items-center space-x-10">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        location.pathname === link.to
                          ? "text-[#C9A227]"
                          : "text-[#F5F1E6] hover:text-[#C9A227]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="tracking-wide">{link.label}</span>
                    </Link>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="px-8 py-3 rounded-lg bg-[#6B1D1D] text-[#F5F1E6] hover:bg-[#6B1D1D]/80 transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {isLanding && (
                  <>
                    <a href="#features" className="text-[#F5F1E6] hover:text-[#C9A227] transition-colors tracking-wide">Features</a>
                    <a href="#how-it-works" className="text-[#F5F1E6] hover:text-[#C9A227] transition-colors tracking-wide">How It Works</a>
                  </>
                )}
                <Link to="/auth" className="px-8 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#C9A227] hover:bg-[#1A1A1A] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#1A1A1A] border-t border-[#C9A227]/20"
        >
          <div className="px-6 py-6 space-y-3">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3 rounded-lg text-[#F5F1E6] hover:bg-[#0B0B0B] transition-all"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 rounded-lg bg-[#6B1D1D] text-[#F5F1E6] hover:bg-[#6B1D1D]/80 transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {isLanding && (
                  <>
                    <a href="#features" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-[#F5F1E6] hover:bg-[#0B0B0B] rounded-lg transition-colors">Features</a>
                    <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-[#F5F1E6] hover:bg-[#0B0B0B] rounded-lg transition-colors">How It Works</a>
                  </>
                )}
                <Link to="/auth" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg border-2 border-[#C9A227] text-[#C9A227] text-center hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}


