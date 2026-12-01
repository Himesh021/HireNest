import React, { useEffect, useState } from "react";
import FilterCard from "./Filtercard";
import Job1 from "./Job1";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import useGetAlljobs from "@/hooks/useGetAlljobs";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Briefcase, SlidersHorizontal, X } from "lucide-react";
import { Button } from "../ui/button";

const Jobs = () => {
  const { loading } = useGetAlljobs();
  const dispatch = useDispatch();
  const { alljobs: allJobs = [], searchedQuery } = useSelector(
    (store) => store.jobs
  );
  const [filterJobs, setFilterJobs] = useState([]);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  useEffect(() => {
    if (!allJobs || !Array.isArray(allJobs)) {
      setFilterJobs([]);
      return;
    }

    if (!searchedQuery || searchedQuery.trim() === "") {
      setFilterJobs(allJobs);
      return;
    }

    const query = searchedQuery.toLowerCase();
    const filteredJobs = allJobs.filter((job) => {
      return (
        job.title?.toLowerCase().includes(query) ||
        job.description?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.experience?.toString().toLowerCase().includes(query) ||
        job.salary?.toString().toLowerCase().includes(query) ||
        job.jobType?.toLowerCase().includes(query)
      );
    });

    setFilterJobs(filteredJobs);
  }, [allJobs, searchedQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore Open Positions
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {loading
              ? "Loading available roles..."
              : `Showing ${filterJobs.length} ${
                  filterJobs.length === 1 ? "job" : "jobs"
                }`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {searchedQuery && (
            <button
              type="button"
              onClick={() => dispatch(setSearchedQuery(""))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-[#00A264] border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <span>Filter: {searchedQuery}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowMobileFilter((prev) => !prev)}
            className="lg:hidden gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Sidebar Filters */}
        <aside
          className={`w-full lg:w-72 shrink-0 ${
            showMobileFilter ? "block" : "hidden lg:block"
          }`}
        >
          <div className="lg:sticky lg:top-24">
            <FilterCard />
          </div>
        </aside>

        {/* Job Cards Grid */}
        <div className="flex-1 w-full">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
                />
              ))}
            </div>
          ) : filterJobs.length <= 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
              <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center mb-3">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                No matching jobs found
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Try clearing or adjusting your active filter to see more roles.
              </p>
              {searchedQuery && (
                <Button
                  type="button"
                  onClick={() => dispatch(setSearchedQuery(""))}
                  className="mt-5 bg-[#00A264] hover:bg-[#008b55] text-white"
                >
                  Clear Filter
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 pb-8">
              {filterJobs.map((job) => (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  key={job._id}
                >
                  <Job1 job={job} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
