import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { useSelector } from "react-redux";

const statusStyles = {
  accepted: "bg-emerald-50 text-[#008753] border-emerald-200",
  rejected: "bg-rose-50 text-rose-700 border-rose-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
};

const Appliedjobs = () => {
  const { allAppliedJobs = [] } = useSelector((store) => store.jobs);

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden">
      <Table>
        <TableCaption className="pb-4">
          Your recent job applications
        </TableCaption>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="font-semibold text-slate-700">
              Job Title
            </TableHead>
            <TableHead className="font-semibold text-slate-700">
              Company
            </TableHead>
            <TableHead className="font-semibold text-slate-700">
              Date Applied
            </TableHead>
            <TableHead className="text-right font-semibold text-slate-700">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-8 text-slate-500 text-sm"
              >
                You haven&apos;t applied to any jobs yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map((appliedJob) => {
              const statusKey = (appliedJob?.status || "pending").toLowerCase();
              const badgeClass =
                statusStyles[statusKey] ||
                "bg-slate-100 text-slate-700 border-slate-200";
              return (
                <TableRow key={appliedJob._id}>
                  <TableCell className="font-semibold text-slate-900">
                    {appliedJob.job?.title || "Untitled Role"}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {appliedJob.job?.company?.name || "Company"}
                  </TableCell>
                  <TableCell className="text-slate-500">
                    {appliedJob?.createdAt?.split("T")[0]}
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${badgeClass}`}
                    >
                      {appliedJob?.status || "pending"}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Appliedjobs;
