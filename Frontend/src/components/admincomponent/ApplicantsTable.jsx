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
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Check, MoreHorizontal, X } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);

  const statusHandler = async (status, id) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/status/${id}/update`,
        { status }
      );
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update status");
    }
  };

  const list = applicants?.applications || [];

  return (
    <Table>
      <TableCaption className="pb-4">
        Candidates who applied for this role
      </TableCaption>
      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead className="font-semibold text-slate-700">
            Full Name
          </TableHead>
          <TableHead className="font-semibold text-slate-700">Email</TableHead>
          <TableHead className="font-semibold text-slate-700">
            Contact
          </TableHead>
          <TableHead className="font-semibold text-slate-700">Resume</TableHead>
          <TableHead className="font-semibold text-slate-700">Date</TableHead>
          <TableHead className="text-right font-semibold text-slate-700">
            Action
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {list.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={6}
              className="text-center py-10 text-slate-500 text-sm"
            >
              No candidates have applied to this job yet.
            </TableCell>
          </TableRow>
        ) : (
          list.map((item) => (
            <TableRow key={item._id}>
              <TableCell className="font-semibold text-slate-900">
                {item?.applicant?.fullname}
              </TableCell>
              <TableCell className="text-slate-600">
                {item?.applicant?.email}
              </TableCell>
              <TableCell className="text-slate-600">
                {item?.applicant?.phoneNumber}
              </TableCell>
              <TableCell>
                {item.applicant?.profile?.resume ? (
                  <a
                    className="text-[#00A264] font-semibold hover:underline"
                    href={item?.applicant?.profile?.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download
                  </a>
                ) : (
                  <span className="text-slate-400">N/A</span>
                )}
              </TableCell>
              <TableCell className="text-slate-500">
                {item?.applicant?.createdAt?.split("T")[0]}
              </TableCell>
              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                      aria-label="Update applicant status"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    sideOffset={6}
                    className="w-36 p-1.5 rounded-xl bg-white border border-slate-200 shadow-lg space-y-1"
                  >
                    {shortlistingStatus.map((status) => (
                      <button
                        type="button"
                        key={status}
                        onClick={() => statusHandler(status, item?._id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                          status === "Accepted"
                            ? "text-[#008753] hover:bg-emerald-50"
                            : "text-rose-600 hover:bg-rose-50"
                        }`}
                      >
                        {status === "Accepted" ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <X className="w-4 h-4" />
                        )}
                        <span>{status}</span>
                      </button>
                    ))}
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

export default ApplicantsTable;
