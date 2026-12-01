import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Flame, MapPin } from "lucide-react";
import { setSearchedQuery } from "@/redux/jobSlice";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    type: "Full Time",
    location: "Remote",
    color: "bg-blue-50 text-blue-700",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Amazon",
    type: "Full Time",
    location: "Bangalore",
    color: "bg-amber-50 text-amber-700",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Adobe",
    type: "Part Time",
    location: "Delhi",
    color: "bg-rose-50 text-rose-700",
  },
  {
    id: 4,
    title: "Full Stack Engineer",
    company: "Microsoft",
    type: "Full Time",
    location: "Hyderabad",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    id: 5,
    title: "Data Scientist",
    company: "Meta",
    type: "Remote",
    location: "India",
    color: "bg-sky-50 text-sky-700",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "Netflix",
    type: "Full Time",
    location: "Remote",
    color: "bg-red-50 text-red-700",
  },
];

const PopularJobs = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleExplore = (query = "") => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00A264]">
              <Flame className="h-3.5 w-3.5" />
              Trending Now
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Popular Roles
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleExplore("")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A264] hover:text-[#008753] cursor-pointer"
          >
            View all jobs <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => handleExplore(job.title)}
              className="group cursor-pointer bg-slate-50/70 hover:bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-[#00A264] transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-11 w-11 rounded-xl font-bold text-base flex items-center justify-center shrink-0 ${job.color}`}
                  >
                    {job.company[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-[#00A264] transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm text-slate-500">{job.company}</p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#00A264] border border-emerald-200/70">
                  {job.type}
                </span>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200/70 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {job.location}
                </span>
                <span className="font-semibold text-[#00A264] group-hover:translate-x-0.5 transition-transform">
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularJobs;
