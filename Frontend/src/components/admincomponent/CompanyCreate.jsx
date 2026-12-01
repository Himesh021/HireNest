import React, { useState } from "react";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { COMPANY_API_ENDPOINT } from "@/utils/data";
import { useDispatch, useSelector } from "react-redux";
import { setSingleCompany } from "@/redux/companyslice";
import { Input } from "../ui/input";
import axios from "axios";
import { toast } from "sonner";
import { ArrowLeft, Building2 } from "lucide-react";

const CompanyCreate = () => {
  const [companyName, setCompanyName] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((store) => store.auth);

  const registerNewCompany = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please login to continue");
      navigate("/login");
      return;
    }
    if (!companyName.trim()) {
      toast.error("Please enter a company name");
      return;
    }
    try {
      const res = await axios.post(
        `${COMPANY_API_ENDPOINT}/register`,
        { name: companyName },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to register company"
      );
    }
  };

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
        onSubmit={registerNewCompany}
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center shrink-0">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Register Your Company
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Enter your company name to get started. You can add logo, website,
              and location next.
            </p>
          </div>
        </div>

        <div>
          <Label htmlFor="company-name" className="text-slate-700 font-semibold">
            Company Name
          </Label>
          <Input
            id="company-name"
            type="text"
            placeholder="e.g., Acme Technologies"
            className="mt-1.5 h-11 rounded-xl bg-slate-50/70 border-slate-200"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={() => navigate("/admin/companies")}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="rounded-xl bg-[#00A264] hover:bg-[#008b55] text-white font-semibold px-6 cursor-pointer"
          >
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CompanyCreate;
