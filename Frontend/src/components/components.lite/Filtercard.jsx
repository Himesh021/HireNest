import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { RotateCcw } from "lucide-react";

const filterData = [
  {
    filterType: "Location",
    array: [
      "Remote",
      "Bangalore",
      "Hyderabad",
      "Pune",
      "Delhi",
      "Mumbai",
      "Chennai",
      "Kolhapur",
    ],
  },
  {
    filterType: "Technology",
    array: [
      "MERN",
      "React",
      "Fullstack",
      "Node",
      "Python",
      "Java",
      "Data Scientist",
      "Frontend",
      "Backend",
      "Mobile",
    ],
  },
  {
    filterType: "Experience",
    array: ["0-3 years", "3-5 years", "5-7 years", "7+ years"],
  },
  {
    filterType: "Salary",
    array: ["0-50k", "50k-100k", "100k-200k", "200k+"],
  },
];

const Filter = () => {
  const { searchedQuery } = useSelector((store) => store.jobs);
  const [selectedValue, setSelectedValue] = useState(searchedQuery || "");
  const dispatch = useDispatch();

  useEffect(() => {
    setSelectedValue(searchedQuery || "");
  }, [searchedQuery]);

  const handleChange = (value) => {
    setSelectedValue(value);
    dispatch(setSearchedQuery(value));
  };

  const handleReset = () => {
    setSelectedValue("");
    dispatch(setSearchedQuery(""));
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h2 className="font-bold text-base text-slate-900">Filter Jobs</h2>
        {selectedValue && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A264] hover:text-[#008753] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      <RadioGroup
        value={selectedValue}
        onValueChange={handleChange}
        className="mt-4 space-y-5"
      >
        {filterData.map((data, index) => (
          <div key={data.filterType} className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {data.filterType}
            </h3>

            <div className="space-y-1.5">
              {data.array.map((item, indx) => {
                const itemId = `filter-${index}-${indx}`;
                const isSelected = selectedValue === item;
                return (
                  <label
                    key={itemId}
                    htmlFor={itemId}
                    className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-emerald-50 text-[#008753] font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <RadioGroupItem value={item} id={itemId} />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default Filter;
