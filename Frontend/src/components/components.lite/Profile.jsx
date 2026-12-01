import React, { useState } from "react";
import profilephoto from "../../assets/profilephoto.jpg";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Contact, Download, FileText, Mail, Pen } from "lucide-react";
import Appliedjobs from "./Appliedjobs";
import EditProfiileModal from "./EditProfiileModal";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAllAppliedJob";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const skills = user?.profile?.skills || [];
  const hasResume = Boolean(user?.profile?.resume);
  const initials =
    user?.fullname
      ?.split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "HN";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Profile Card */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-xs overflow-hidden">
        {/* Accent Header Strip */}
        <div className="h-24 bg-gradient-to-r from-[#00A264] via-emerald-500 to-teal-500" />

        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <Avatar className="h-24 w-24 rounded-2xl border-4 border-white shadow-md bg-white">
                <AvatarImage
                  src={user?.profile?.profilePhoto || profilephoto}
                  alt={user?.fullname || "Profile"}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-2xl bg-emerald-100 text-[#00A264] text-2xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="pt-2 sm:pb-1">
                <h1 className="text-2xl font-extrabold text-slate-900">
                  {user?.fullname || "Candidate"}
                </h1>
                <p className="text-sm text-slate-600 mt-0.5">
                  {user?.profile?.bio || "Add a short bio to stand out to recruiters."}
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setOpen(true)}
              variant="outline"
              className="self-start sm:self-auto gap-2 border-slate-200 hover:border-[#00A264] hover:text-[#00A264] cursor-pointer"
            >
              <Pen className="h-4 w-4" />
              Edit Profile
            </Button>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
            <a
              href={`mailto:${user?.email || ""}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-emerald-200 transition-colors"
            >
              <div className="h-9 w-9 rounded-lg bg-emerald-50 text-[#00A264] flex items-center justify-center shrink-0">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {user?.email || "Not provided"}
                </p>
              </div>
            </a>

            <a
              href={`tel:${user?.phoneNumber || ""}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-emerald-200 transition-colors"
            >
              <div className="h-9 w-9 rounded-lg bg-emerald-50 text-[#00A264] flex items-center justify-center shrink-0">
                <Contact className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {user?.phoneNumber || "Not provided"}
                </p>
              </div>
            </a>
          </div>

          {/* Skills & Resume */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-100">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.length > 0 ? (
                  skills.map((item, index) => (
                    <span
                      key={index}
                      className="bg-emerald-50 text-[#008753] border border-emerald-200/70 px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-500">
                    No skills added yet.
                  </span>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                Resume
              </h2>
              {hasResume ? (
                <a
                  href={user.profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00A264] text-white text-sm font-semibold hover:bg-[#008b55] shadow-xs transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>
                    {user?.profile?.resumeOriginalname ||
                      user?.profile?.resumeOriginalName ||
                      "View Resume"}
                  </span>
                  <Download className="h-3.5 w-3.5 opacity-80" />
                </a>
              ) : (
                <span className="text-sm text-slate-500">
                  No resume uploaded yet. Click Edit Profile to upload a PDF.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Applied Jobs */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-extrabold text-slate-900 mb-4">
          Applied Jobs
        </h2>
        <Appliedjobs />
      </div>

      <EditProfiileModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
