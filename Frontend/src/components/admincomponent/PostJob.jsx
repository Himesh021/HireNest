import React, { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Loader2 } from "lucide-react";

const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 1,
    companyId: "",
  });
  const navigate = useNavigate();
  const { companies = [] } = useSelector((store) => store.company);
  const [loading, setLoading] = useState(false);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find(
      (company) => company.name.toLowerCase() === value
    );
    if (selectedCompany) {
      setInput({ ...input, companyId: selectedCompany._id });
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_ENDPOINT}/post`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      } else {
        toast.error(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      if (error.response && error.response.data) {
        toast.error(error.response.data.message || "Something went wrong");
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={() => navigate("/admin/jobs")}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Posted Jobs
      </button>

      <form
        onSubmit={submitHandler}
        className="p-6 sm:p-8 bg-white border border-slate-200 shadow-xs rounded-3xl space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center shrink-0">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Post a New Job
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Fill in the role details below to publish it to candidates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="job-title" className="text-slate-700 font-semibold">
              Job Title
            </Label>
            <Input
              id="job-title"
              type="text"
              name="title"
              value={input.title}
              placeholder="e.g., Senior Frontend Engineer"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label htmlFor="job-location" className="text-slate-700 font-semibold">
              Location
            </Label>
            <Input
              id="job-location"
              type="text"
              name="location"
              value={input.location}
              placeholder="e.g., Remote / Bangalore"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="job-desc" className="text-slate-700 font-semibold">
              Description
            </Label>
            <Input
              id="job-desc"
              name="description"
              value={input.description}
              placeholder="Summarize responsibilities and impact..."
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="job-req" className="text-slate-700 font-semibold">
              Requirements (comma-separated)
            </Label>
            <Input
              id="job-req"
              type="text"
              name="requirements"
              value={input.requirements}
              placeholder="e.g., React, TypeScript, Tailwind CSS"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label htmlFor="job-salary" className="text-slate-700 font-semibold">
              Salary (LPA)
            </Label>
            <Input
              id="job-salary"
              type="number"
              name="salary"
              value={input.salary}
              placeholder="e.g., 14"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label htmlFor="job-position" className="text-slate-700 font-semibold">
              Open Positions
            </Label>
            <Input
              id="job-position"
              type="number"
              name="position"
              value={input.position}
              placeholder="e.g., 2"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label htmlFor="job-exp" className="text-slate-700 font-semibold">
              Experience (Years)
            </Label>
            <Input
              id="job-exp"
              type="number"
              name="experience"
              value={input.experience}
              placeholder="e.g., 2"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label htmlFor="job-type" className="text-slate-700 font-semibold">
              Job Type
            </Label>
            <Input
              id="job-type"
              type="text"
              name="jobType"
              value={input.jobType}
              placeholder="e.g., Full Time"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              onChange={changeEventHandler}
            />
          </div>

          {companies.length > 0 && (
            <div className="sm:col-span-2">
              <Label className="text-slate-700 font-semibold block mb-1.5">
                Company
              </Label>
              <Select onValueChange={selectChangeHandler}>
                <SelectTrigger className="w-full rounded-xl bg-slate-50/70 border-slate-200 h-10">
                  <SelectValue placeholder="Select a Company" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {companies.map((company) => (
                      <SelectItem
                        key={company._id}
                        value={company.name.toLowerCase()}
                      >
                        {company.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 text-sm font-semibold text-white bg-[#00A264] hover:bg-[#008b55] rounded-xl cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Posting Job...
            </>
          ) : (
            "Publish Job Opening"
          )}
        </Button>

        {companies && companies.length === 0 && (
          <p className="text-sm font-semibold text-center text-rose-600 bg-rose-50 border border-rose-200 rounded-xl py-2.5 px-4">
            Please register a company first before posting jobs.
          </p>
        )}
      </form>
    </div>
  );
};

export default PostJob;
