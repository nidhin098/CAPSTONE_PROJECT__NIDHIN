import React from "react";
import Appbar from "./Appbar";
import DashboardCard from "./DashboardCard";
import CareFeatureCard from "./CareFeatureCard";
import Footer from "./Footer";

const Dashboard = () => {
  return (
    <div style={{ backgroundColor: "#ffffff", overflowX: "hidden" }}>
      <Appbar />
      <DashboardCard />
      <CareFeatureCard />
      <Footer />
    </div>
  );
};

export default Dashboard;
