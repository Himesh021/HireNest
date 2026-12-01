import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Github, Linkedin, Twitter, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#00A264] text-white">
                <Briefcase className="h-4 w-4" />
              </span>
              <span>
                Hire<span className="text-[#00A264]">Nest</span>
              </span>
            </Link>
            <p className="mt-4 text-slate-400 text-sm leading-relaxed">
              Connecting ambitious talent with forward-thinking companies. Find
              your next role or build your dream team.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-[#00A264] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-slate-400 hover:text-[#00A264] transition-colors">
                  All Jobs
                </Link>
              </li>
              <li>
                <Link to="/browse" className="text-slate-400 hover:text-[#00A264] transition-colors">
                  Browse Roles
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-slate-400 hover:text-[#00A264] transition-colors">
                  Candidate Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacypolicy"
                  className="text-slate-400 hover:text-[#00A264] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/termsofservices"
                  className="text-slate-400 hover:text-[#00A264] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-slate-400 hover:text-[#00A264] transition-colors"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-slate-400 hover:text-[#00A264] transition-colors"
                >
                  Recruiter Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-3 mb-4">
              {[
                { icon: Globe, label: "Website" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="h-9 w-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#00A264] hover:bg-[#00A264]/15 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Curated roles across engineering, design, product, and data.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HireNest. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacypolicy" className="hover:text-slate-300 transition-colors">
              Privacy
            </Link>
            <Link to="/termsofservices" className="hover:text-slate-300 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
