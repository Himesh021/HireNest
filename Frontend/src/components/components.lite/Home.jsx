import React, { useEffect } from "react";
import Header from "./Header";
import Categories from "./Categories";
import PopularJobs from "./PopularJobs";
import RecentJobs from "./RecentJobs";
import RecommendedJobs from "./RecommendedJobs";
import LatestJobs from "./LatestJobs";
import Footer from "./Footer";
import useGetAlljobs from "@/hooks/useGetAlljobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { loading } = useGetAlljobs();
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <div className="bg-slate-50">
      <Header />
      <Categories />
      <LatestJobs loading={loading} />
      <PopularJobs />
      <RecentJobs />
      <RecommendedJobs />
      <Footer />
    </div>
  );
};

export default Home;
