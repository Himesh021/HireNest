import React from "react";
import JobCards from "./JobCards";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight } from "lucide-react";

const LatestJobs = ({ loading }) => {
  const { alljobs = [] } = useSelector((store) => store.jobs);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#00A264]">
            Live Openings
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Latest <span className="text-[#00A264]">Job Openings</span>
          </h2>
        </div>

        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A264] hover:text-[#008753]"
        >
          Browse all openings <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-52 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
            >
              <div className="h-4 w-24 bg-slate-200 rounded mb-3" />
              <div className="h-5 w-48 bg-slate-200 rounded mb-4" />
              <div className="h-3 w-full bg-slate-100 rounded mb-2" />
              <div className="h-3 w-3/4 bg-slate-100 rounded mb-6" />
              <div className="flex gap-2">
                <div className="h-6 w-20 bg-slate-100 rounded-full" />
                <div className="h-6 w-20 bg-slate-100 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : alljobs.length <= 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center mb-3">
            <Briefcase className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            No live job postings yet
          </h3>
          <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
            New positions posted by recruiters will appear here automatically.
            Sign up as a recruiter to post your first opening.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              to="/browse"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#00A264] text-white hover:bg-[#008b55] transition-colors"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alljobs.slice(0, 6).map((job) => (
            <JobCards key={job._id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
};

export default LatestJobs;
