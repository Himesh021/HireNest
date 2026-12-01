import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "../../redux/jobSlice";
import {
  Code,
  PenTool,
  Megaphone,
  BarChart,
  ClipboardList,
  Layers,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Developers",
    description:
      "Software engineers, full-stack builders, and system architects across modern stacks.",
    icon: Code,
    query: "Developer",
  },
  {
    title: "Designers",
    description:
      "Product, UI/UX, brand, and interaction designers shaping delightful experiences.",
    icon: PenTool,
    query: "Designer",
  },
  {
    title: "Marketing Experts",
    description:
      "Growth strategists, content leads, and performance marketers driving scale.",
    icon: Megaphone,
    query: "Marketing",
  },
  {
    title: "Management Consultants",
    description:
      "Business strategists, analysts, and advisors with deep market expertise.",
    icon: BarChart,
    query: "Consultant",
  },
  {
    title: "Project Managers",
    description:
      "Technical and agile delivery leads keeping cross-functional teams aligned.",
    icon: ClipboardList,
    query: "Project Manager",
  },
  {
    title: "Product Managers",
    description:
      "Product owners and visionaries turning customer insights into shipped products.",
    icon: Layers,
    query: "Product Manager",
  },
];

const Categories = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSearch = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#00A264]">
          Browse by Discipline
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Leverage World-Class{" "}
          <span className="text-[#00A264]">Talent & Roles</span>
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base">
          Jump straight into high-demand career tracks tailored to your skills.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.title}
              type="button"
              onClick={() => handleSearch(cat.query)}
              className="text-left cursor-pointer p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:shadow-emerald-900/5 hover:border-[#00A264] hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center mb-5 group-hover:bg-[#00A264] group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#00A264] transition-colors">
                  {cat.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#00A264]">
                <span>Explore {cat.title}</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;
