import { Bookmark, BookmarkCheck, Clock, MapPin } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useNavigate } from "react-router-dom";

const Job1 = ({ job }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const navigate = useNavigate();

  if (!job) return null;

  const daysAgo = (MongodbTime) => {
    if (!MongodbTime) return 0;
    const createdAt = new Date(MongodbTime);
    const currentTime = new Date();
    const timeDiff = currentTime.getTime() - createdAt.getTime();
    return Math.max(0, Math.floor(timeDiff / (1000 * 60 * 60 * 24)));
  };

  const days = daysAgo(job.createdAt);
  const companyName = job.company?.name || "Hiring Company";

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 transition-all duration-300 hover:shadow-xl hover:border-[#00A264] flex flex-col justify-between h-full gap-4">
      <div>
        {/* Top Row */}
        <div className="flex justify-between items-center text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
            <Clock className="h-3 w-3 text-[#00A264]" />
            {days === 0 ? "Posted today" : `${days}d ago`}
          </span>
          <button
            type="button"
            onClick={() => setIsBookmarked(!isBookmarked)}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark job"}
            className={`h-8 w-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isBookmarked
                ? "bg-emerald-50 border-emerald-200 text-[#00A264]"
                : "border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Company + Location */}
        <div className="flex items-center gap-3 mt-4">
          <Avatar className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50">
            <AvatarImage src={job?.company?.logo} alt={companyName} />
            <AvatarFallback className="rounded-xl bg-emerald-50 text-[#00A264] font-bold">
              {companyName[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 truncate">
              {companyName}
            </h3>
            <p
              className={`text-xs inline-flex items-center gap-1 ${
                job.location?.toLowerCase() === "remote"
                  ? "font-semibold text-[#00A264]"
                  : "text-slate-500"
              }`}
            >
              <MapPin className="h-3 w-3" />
              {job.location}
            </p>
          </div>
        </div>

        {/* Job Title + Description */}
        <div className="mt-4">
          <h2 className="text-lg font-bold text-slate-900 line-clamp-1">
            {job.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700">
            {job.position} Positions
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-700">
            {job.salary} LPA
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700">
            {job.experience}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-[#008753]">
            {job.jobType}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2.5 pt-3 border-t border-slate-100">
        <Button
          type="button"
          onClick={() => navigate(`/description/${job._id}`)}
          className="flex-1 bg-[#00A264] hover:bg-[#008b55] text-white font-semibold rounded-xl cursor-pointer"
        >
          View Details
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`flex-1 rounded-xl font-semibold cursor-pointer ${
            isBookmarked
              ? "border-[#00A264] bg-emerald-50 text-[#008753] hover:bg-emerald-100"
              : "border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          {isBookmarked ? "Saved" : "Save"}
        </Button>
      </div>
    </div>
  );
};

export default Job1;
