import { Link } from "react-router";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#C9A227]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-2xl font-serif font-bold gold-text-gradient mb-4">
              DEBATRIX
            </h3>
            <p className="text-[#A89F8F] text-sm">
              AI-enabled debate platform for intellectual discourse and competitive argumentation.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-[#C9A227] font-serif mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/dashboard" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#C9A227] font-serif mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  Debate Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[#C9A227] font-serif mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B0B0B] transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[#C9A227]/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#A89F8F] text-sm">
              © 2026 Debatrix. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-[#A89F8F] hover:text-[#C9A227] transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}



