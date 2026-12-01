import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";
import { Plus, Search } from "lucide-react";

const AdminJobs = () => {
  useGetAllAdminJobs();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input, dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Posted Jobs
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review active job listings and manage incoming applicants.
          </p>
        </div>

        <Button
          type="button"
          className="bg-[#00A264] hover:bg-[#008b55] text-white font-semibold rounded-xl h-10 px-5 gap-2 self-start sm:self-auto cursor-pointer"
          onClick={() => navigate("/admin/jobs/create")}
        >
          <Plus className="h-4 w-4" />
          Post New Job
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative max-w-xs">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              className="pl-9 rounded-xl bg-white border-slate-200"
              placeholder="Filter by role or company..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
        </div>
        <AdminJobsTable />
      </div>
    </div>
  );
};

export default AdminJobs;
