import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import useGetCompanyById from "@/hooks/useGetCompanyById";

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);

  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  const { singleCompany } = useSelector((store) => store.company);
  const { user, token } = useSelector((store) => store.auth);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role !== "Recruiter") {
      toast.error("Access denied. Only Recruiters can update companies.");
      navigate("/");
    }
  }, [user, navigate]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to update the company.");
      navigate("/login");
      return;
    }
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setLoading(true);
      const res = await axios.put(
        `${COMPANY_API_ENDPOINT}/update/${params.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (res.status === 200 && res.data.message) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      } else {
        throw new Error("Unexpected API response.");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.name || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: singleCompany.file || null,
      });
    }
  }, [singleCompany]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={() => navigate("/admin/companies")}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Companies
      </button>

      <form
        onSubmit={submitHandler}
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Company <span className="text-[#00A264]">Setup</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Keep your company profile accurate so candidates know who you are.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="company-setup-name" className="text-slate-700 font-semibold">
              Company Name
            </Label>
            <Input
              id="company-setup-name"
              type="text"
              name="name"
              value={input.name}
              onChange={changeEventHandler}
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
            />
          </div>

          <div>
            <Label htmlFor="company-setup-location" className="text-slate-700 font-semibold">
              Location
            </Label>
            <Input
              id="company-setup-location"
              type="text"
              name="location"
              value={input.location}
              onChange={changeEventHandler}
              placeholder="e.g., Bangalore / Remote"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
            />
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="company-setup-desc" className="text-slate-700 font-semibold">
              Description
            </Label>
            <Input
              id="company-setup-desc"
              type="text"
              name="description"
              value={input.description}
              onChange={changeEventHandler}
              placeholder="What does your company build?"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
            />
          </div>

          <div>
            <Label htmlFor="company-setup-website" className="text-slate-700 font-semibold">
              Website
            </Label>
            <Input
              id="company-setup-website"
              type="text"
              name="website"
              value={input.website}
              onChange={changeEventHandler}
              placeholder="https://example.com"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
            />
          </div>

          <div>
            <Label htmlFor="company-setup-logo" className="text-slate-700 font-semibold">
              Company Logo
            </Label>
            <Input
              id="company-setup-logo"
              type="file"
              accept="image/*"
              onChange={changeFileHandler}
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200 file:mr-3 file:text-[#00A264] file:font-semibold"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl bg-[#00A264] hover:bg-[#008b55] text-white font-semibold cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Updating...
            </>
          ) : (
            "Save Company Details"
          )}
        </Button>
      </form>
    </div>
  );
};

export default CompanySetup;
