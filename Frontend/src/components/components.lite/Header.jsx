import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search, Sparkles, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import FloatingTags from "./FloatingTags";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "../../redux/jobSlice";

const quickRoles = [
  "Frontend Developer",
  "Backend Developer",
  "UI/UX Designer",
  "Remote",
  "Full Stack",
];

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = (searchTerm = query) => {
    dispatch(setSearchedQuery(searchTerm.trim()));
    navigate("/browse");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchjobHandler(query);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 border-b border-slate-200/70">
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-emerald-200/30 blur-3xl"
      />

      {/* Subtle Edge Floating Pills */}
      <FloatingTags />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Top Eyebrow Badge */}
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-[#008753] text-xs sm:text-sm font-semibold mb-6 shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Career & Recruitment Platform
          </span>

          {/* Hero Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Find the{" "}
            <span className="text-[#00A264] relative inline-block">
              Dream Job
            </span>{" "}
            That Fits Your Ambition
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Explore curated roles from innovative startups and leading tech teams.
            Apply in seconds and track every step of your hiring journey.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 w-full max-w-2xl flex items-center bg-white border border-slate-200 rounded-2xl p-1.5 pl-4 shadow-lg shadow-slate-900/5 focus-within:border-[#00A264] focus-within:ring-4 focus-within:ring-[#00A264]/10 transition-all"
          >
            <Search className="h-5 w-5 text-slate-400 shrink-0 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by role, skill, or location (e.g., React, Remote)"
              className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none border-none py-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="p-1.5 mr-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <Button
              type="submit"
              className="rounded-xl bg-[#00A264] hover:bg-[#008b55] text-white px-5 sm:px-6 h-11 font-semibold shadow-sm shadow-emerald-600/20 shrink-0 cursor-pointer"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4 ml-1 hidden sm:inline" />
            </Button>
          </form>

          {/* Quick Role Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Popular:
            </span>
            {quickRoles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => searchjobHandler(role)}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-600 hover:border-[#00A264] hover:text-[#00A264] hover:bg-emerald-50/60 transition-colors cursor-pointer"
              >
                {role}
              </button>
            ))}
          </div>

          {/* Stats Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 w-full max-w-2xl grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                10k+
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Active Candidates
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#00A264]">
                500+
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Hiring Companies
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                95%
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Fast Response Rate
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
