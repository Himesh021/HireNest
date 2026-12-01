import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

const JobCards = ({ job }) => {
  const navigate = useNavigate();
  if (!job) return null;

  const companyName = job.company?.name || "Hiring Company";

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="group bg-white border border-slate-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:border-[#00A264] cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Top section */}
        <div className="flex justify-between items-start gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-[#00A264] font-bold flex items-center justify-center shrink-0 border border-emerald-100">
              {companyName[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {companyName}
              </p>
              <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-slate-400" />
                {job.location}
              </p>
            </div>
          </div>

          <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#008753] border border-emerald-200/70">
            {job.jobType}
          </span>
        </div>

        {/* Job title */}
        <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#00A264] transition-colors flex items-center justify-between gap-2">
          <span className="truncate">{job.title}</span>
          <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#00A264] shrink-0 transition-colors" />
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {job.description}
        </p>
      </div>

      {/* Metadata Badges */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700">
          {job.position} Positions
        </span>
        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-700">
          {job.salary} LPA
        </span>
        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700">
          {job.experience}
        </span>
      </div>
    </div>
  );
};

export default JobCards;
