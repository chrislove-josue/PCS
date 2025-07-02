// src/ResultsList.js
import React from "react";
import Layout from "../layouts/LayoutComponent";
import ResultContentComponent from "../components/calendar/ResultContentComponent";
import SideBar from "../ui-components/SideBar";
import { teamsCategories } from "../components/DataFront";
import ScheduleHeaderComponent from "../ui-components/ScheduleHeaderComponent";

const ResultsList = () => {
  return (
    <div>
      <Layout>
        <ScheduleHeaderComponent title="Resultats" />
        <div className="sm:flex min-h-screen w-full justify-between ">
          <SideBar  title="Trier par" Categories={teamsCategories} />
          {/* <ResultContentComponent /> */}
          <div className="flex-1">
    <ResultContentComponent />
             </div>
        </div>
      </Layout>
    </div>
  );
};

export default ResultsList;
