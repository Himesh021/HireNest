import React, { useState, useEffect } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { setSearchCompanyByText } from "@/redux/companyslice";
import { Plus, Search } from "lucide-react";

const Companies = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useGetAllCompanies();

  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input, dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Registered Companies
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your company profiles before posting open roles.
          </p>
        </div>

        <Button
          type="button"
          className="bg-[#00A264] hover:bg-[#008b55] text-white font-semibold rounded-xl h-10 px-5 gap-2 self-start sm:self-auto cursor-pointer"
          onClick={() => navigate("/admin/companies/create")}
        >
          <Plus className="h-4 w-4" />
          New Company
        </Button>
      </div>

      {/* Filter & Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative max-w-xs">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              placeholder="Filter companies by name..."
              className="pl-9 rounded-xl bg-white border-slate-200"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
        </div>
        <CompaniesTable />
      </div>
    </div>
  );
};

export default Companies;
