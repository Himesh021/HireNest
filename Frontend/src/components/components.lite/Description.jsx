import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { JOB_API_ENDPOINT, APPLICATION_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";

const Description = () => {
  const { id: jobId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singleJob } = useSelector((store) => store.jobs);
  const { user } = useSelector((store) => store.auth);

  const [loading, setLoading] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const applyJobHandler = async () => {
    if (!user) {
      toast.error("Please login to apply for this job");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/apply/${jobId}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsApplied(true);
        const updatedJob = {
          ...singleJob,
          applications: [
            ...(singleJob.applications || []),
            { applicant: { _id: user?._id } },
          ],
        };
        dispatch(setSingleJob(updatedJob));
        toast.success("Applied successfully");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Already applied");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          const applied = res.data.job.applications?.some(
            (app) => app?.applicant?._id?.toString() === user?._id?.toString()
          );
          setIsApplied(Boolean(applied));
        }
      } catch (error) {
        toast.error("Failed to load job details");
      } finally {
        setLoading(false);
      }
    };

    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  if (!singleJob) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to listings
      </button>

      {/* Top Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#008753] border border-emerald-200">
                {singleJob.jobType}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                {singleJob.location}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {singleJob.title}
            </h1>

            <div className="flex flex-wrap gap-3 items-center mt-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">
                {singleJob.position} Open Positions
              </span>
              <span className="text-slate-300">•</span>
              <span className="font-semibold text-amber-700">
                {singleJob.salary} LPA
              </span>
              <span className="text-slate-300">•</span>
              <span>{singleJob.experience} Experience</span>
            </div>
          </div>

          <Button
            disabled={isApplied || loading}
            onClick={applyJobHandler}
            className={`rounded-xl px-7 h-11 font-semibold text-white shrink-0 cursor-pointer ${
              isApplied
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-[#00A264] hover:bg-[#008b55] shadow-md shadow-emerald-600/20"
            }`}
          >
            {isApplied ? (
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Already Applied
              </span>
            ) : loading ? (
              "Applying..."
            ) : (
              "Apply Now"
            )}
          </Button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Main Description & Requirements */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-3">
              Job Description
            </h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {singleJob.description}
            </p>

            {Array.isArray(singleJob.requirements) &&
              singleJob.requirements.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 mb-3">
                    Key Requirements
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {singleJob.requirements.map((req, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-100 text-slate-800 border border-slate-200/70"
                      >
                        {req.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* Sticky Sidebar Overview */}
        <aside className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs h-fit lg:sticky lg:top-24">
          <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
            Job Overview
          </h2>
          <div className="mt-4 space-y-4 text-sm">
            <Detail icon={Briefcase} label="Openings">
              {singleJob.position} Positions
            </Detail>
            <Detail icon={MapPin} label="Location">
              {singleJob.location}
            </Detail>
            <Detail icon={IndianRupee} label="Compensation">
              {singleJob.salary} LPA
            </Detail>
            <Detail icon={Clock} label="Experience">
              {singleJob.experience}
            </Detail>
            <Detail icon={Users} label="Applicants">
              {singleJob.applications?.length || 0} applied
            </Detail>
            <Detail icon={Calendar} label="Posted On">
              {singleJob.createdAt?.split("T")[0]}
            </Detail>
          </div>
        </aside>
      </div>
    </div>
  );
};

const Detail = ({ icon: Icon, label, children }) => (
  <div className="flex items-start gap-3">
    <div className="h-8 w-8 rounded-lg bg-emerald-50 text-[#00A264] flex items-center justify-center shrink-0">
      <Icon className="h-4 w-4" />
    </div>
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-semibold text-slate-900">{children}</p>
    </div>
  </div>
);

export default Description;
