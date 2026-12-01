import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { setSearchedQuery } from "@/redux/jobSlice";

const jobs = [
  {
    id: 1,
    title: "React Developer",
    company: "StartupX",
    location: "Remote",
    posted: "2 hours ago",
  },
  {
    id: 2,
    title: "Node.js Engineer",
    company: "TechCorp",
    location: "Pune",
    posted: "5 hours ago",
  },
  {
    id: 3,
    title: "AI Engineer",
    company: "OpenAI Labs",
    location: "Bangalore",
    posted: "1 day ago",
  },
  {
    id: 4,
    title: "UI Designer",
    company: "DesignPro",
    location: "Delhi",
    posted: "2 days ago",
  },
  {
    id: 5,
    title: "Data Analyst",
    company: "FinTech Ltd",
    location: "Mumbai",
    posted: "3 days ago",
  },
  {
    id: 6,
    title: "Backend Developer",
    company: "CloudNet",
    location: "Hyderabad",
    posted: "4 days ago",
  },
];

const RecentJobs = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSelect = (query = "") => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00A264]">
            <Clock className="h-3.5 w-3.5" />
            Freshly Added
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Recent Opportunities
          </h2>
        </div>

        <button
          type="button"
          onClick={() => handleSelect("")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A264] hover:text-[#008753] cursor-pointer"
        >
          View all <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            onClick={() => handleSelect(job.title)}
            className="group border border-slate-200 rounded-2xl p-6 bg-white hover:shadow-lg hover:border-[#00A264] transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-slate-500">
                {job.company}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-slate-100 text-slate-600 font-medium">
                <Clock className="h-3 w-3 text-[#00A264]" />
                {job.posted}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00A264] transition-colors">
              {job.title}
            </h3>

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {job.location}
              </span>
              <span className="font-semibold text-slate-700 group-hover:text-[#00A264] transition-colors">
                Browse similar →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentJobs;
