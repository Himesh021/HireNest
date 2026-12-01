import React, { useState, useEffect } from "react";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

const CompaniesTable = () => {
  const { companies = [], searchCompanyByText } = useSelector(
    (store) => store.company
  );
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const filtered = companies.filter((company) => {
      if (!searchCompanyByText) return true;
      return company.name
        ?.toLowerCase()
        .includes(searchCompanyByText.toLowerCase());
    });
    setFilteredCompanies(filtered);
  }, [companies, searchCompanyByText]);

  if (!companies) {
    return <div className="p-8 text-center text-slate-500">Loading...</div>;
  }

  return (
    <Table>
      <TableCaption className="pb-4">
        Your recent registered companies
      </TableCaption>

      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead className="font-semibold text-slate-700">Logo</TableHead>
          <TableHead className="font-semibold text-slate-700">
            Company Name
          </TableHead>
          <TableHead className="font-semibold text-slate-700">
            Created On
          </TableHead>
          <TableHead className="text-right font-semibold text-slate-700">
            Action
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {filteredCompanies.length <= 0 ? (
          <TableRow>
            <TableCell
              colSpan={4}
              className="text-center py-10 text-slate-500 text-sm"
            >
              No companies found. Click &quot;New Company&quot; to register one.
            </TableCell>
          </TableRow>
        ) : (
          filteredCompanies.map((company) => (
            <TableRow key={company._id}>
              <TableCell>
                <Avatar className="h-10 w-10 rounded-xl border border-slate-200">
                  <AvatarImage src={company.logo} alt={company.name} />
                  <AvatarFallback className="rounded-xl bg-emerald-50 text-[#00A264] font-bold">
                    {company.name?.[0]?.toUpperCase() || "C"}
                  </AvatarFallback>
                </Avatar>
              </TableCell>

              <TableCell className="font-semibold text-slate-900">
                {company.name}
              </TableCell>

              <TableCell className="text-slate-500">
                {company.createdAt?.split("T")[0]}
              </TableCell>

              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                      aria-label="Company actions"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    align="end"
                    sideOffset={6}
                    className="w-36 p-1.5 rounded-xl bg-white border border-slate-200 shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/companies/${company._id}`)}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4 text-[#00A264]" />
                      <span>Edit Details</span>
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

export default CompaniesTable;
