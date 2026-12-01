import React, { useEffect, useMemo, useState } from "react";
import Job1 from "./Job1";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAlljobs";
import { Briefcase, Search, X } from "lucide-react";

const Browse = () => {
  const { loading } = useGetAllJobs();
  const { alljobs = [], searchedQuery } = useSelector((store) => store.jobs);
  const dispatch = useDispatch();
  const [localQuery, setLocalQuery] = useState(searchedQuery || "");

  useEffect(() => {
    setLocalQuery(searchedQuery || "");
  }, [searchedQuery]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  const filteredJobs = useMemo(() => {
    if (!localQuery.trim()) return alljobs;
    const q = localQuery.toLowerCase();
    return alljobs.filter(
      (job) =>
        job.title?.toLowerCase().includes(q) ||
        job.description?.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q) ||
        job.jobType?.toLowerCase().includes(q) ||
        job.company?.name?.toLowerCase().includes(q)
    );
  }, [alljobs, localQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Browse Opportunities
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {loading
              ? "Searching openings..."
              : `Found ${filteredJobs.length} ${
                  filteredJobs.length === 1 ? "result" : "results"
                }${localQuery ? ` for "${localQuery}"` : ""}`}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              dispatch(setSearchedQuery(e.target.value));
            }}
            placeholder="Search role, skill, or location..."
            className="w-full h-10 pl-10 pr-9 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00A264] focus:ring-2 focus:ring-[#00A264]/15"
          />
          {localQuery && (
            <button
              type="button"
              onClick={() => {
                setLocalQuery("");
                dispatch(setSearchedQuery(""));
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
            />
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center mb-3">
            <Briefcase className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            No matching jobs found
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {localQuery
              ? `No openings currently match "${localQuery}". Try another keyword.`
              : "No jobs are currently posted in the database."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <Job1 key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Browse;
