import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { setSearchedQuery } from "@/redux/jobSlice";

const jobs = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "TechNova",
    match: "95% Match",
    location: "Remote",
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    company: "AI Labs",
    match: "92% Match",
    location: "Bangalore",
  },
  {
    id: 3,
    title: "Frontend Engineer",
    company: "Designify",
    match: "90% Match",
    location: "Delhi",
  },
  {
    id: 4,
    title: "Backend Developer",
    company: "CloudCore",
    match: "89% Match",
    location: "Hyderabad",
  },
  {
    id: 5,
    title: "Data Scientist",
    company: "Finlytics",
    match: "88% Match",
    location: "Mumbai",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "InfraStack",
    match: "87% Match",
    location: "Remote",
  },
];

const RecommendedJobs = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSelect = (query = "") => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00A264]">
              <Sparkles className="h-3.5 w-3.5" />
              Tailored Picks
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Recommended For You
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleSelect("")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A264] hover:text-[#008753] cursor-pointer"
          >
            Explore all <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => handleSelect(job.title)}
              className="group border border-slate-200 rounded-2xl p-6 bg-gradient-to-br from-white to-emerald-50/30 hover:shadow-lg hover:border-[#00A264] transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-100/80 text-[#008753] px-3 py-1 rounded-full">
                  <Sparkles className="h-3 w-3" />
                  {job.match}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {job.location}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00A264] transition-colors">
                {job.title}
              </h3>

              <p className="text-slate-500 text-sm mt-1">{job.company}</p>

              <div className="flex justify-end mt-5 pt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-[#00A264] group-hover:translate-x-1 transition-transform">
                  View matching roles →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedJobs;
