import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminJobsTable = () => {
  const { allAdminJobs = [], searchJobByText } = useSelector(
    (store) => store.jobs
  );
  const navigate = useNavigate();
  const [filterJobs, setFilterJobs] = useState(allAdminJobs);

  useEffect(() => {
    const filteredJobs = (allAdminJobs || []).filter((job) => {
      if (!searchJobByText) return true;
      return (
        job.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
        job?.company?.name
          ?.toLowerCase()
          .includes(searchJobByText.toLowerCase())
      );
    });
    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);

  if (!allAdminJobs) {
    return <div className="p-8 text-center text-slate-500">Loading...</div>;
  }

  return (
    <Table>
      <TableCaption className="pb-4">Your recently posted jobs</TableCaption>
      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead className="font-semibold text-slate-700">
            Company Name
          </TableHead>
          <TableHead className="font-semibold text-slate-700">Role</TableHead>
          <TableHead className="font-semibold text-slate-700">
            Posted On
          </TableHead>
          <TableHead className="text-right font-semibold text-slate-700">
            Action
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {filterJobs.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={4}
              className="text-center py-10 text-slate-500 text-sm"
            >
              No jobs posted yet. Click &quot;Post New Job&quot; to publish an
              opening.
            </TableCell>
          </TableRow>
        ) : (
          filterJobs.map((job) => (
            <TableRow key={job._id}>
              <TableCell className="font-semibold text-slate-900">
                {job?.company?.name || "Company"}
              </TableCell>
              <TableCell className="text-slate-700">{job.title}</TableCell>
              <TableCell className="text-slate-500">
                {job.createdAt?.split("T")[0]}
              </TableCell>
              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                      aria-label="Job actions"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    sideOffset={6}
                    className="w-40 p-1.5 rounded-xl bg-white border border-slate-200 shadow-lg space-y-1"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/admin/companies/${job?.company?._id || job._id}`)
                      }
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4 text-slate-500" />
                      <span>Company</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/admin/jobs/${job._id}/applicants`)
                      }
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#00A264] hover:bg-emerald-50 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Applicants</span>
                    </button>
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default AdminJobsTable;
