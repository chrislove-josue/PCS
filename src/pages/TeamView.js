import React, { useState } from "react";
import Layout from "../layouts/LayoutComponent";
import TeamHeader from "../components/TeamHeader/TeamHeader";
import TeamTabs from "../components/TeamsTabs/TeamTabs";
import CoachSection from "../components/CoachSection/CoachSection";
import PlayersList from "../components/PlayersList/PlayersList";
import MatchListPage from "../components/MatchCard/MatchListPage";

const TeamView = () => {
  const [activeTab, setActiveTab] = useState("membres");

  const renderTabContent = () => {
    switch (activeTab) {
      case "membres":
        return (
          <div>
            <CoachSection />
            <PlayersList />
          </div>
        );
      case "matchs":
        return (
          <div>
            <MatchListPage />
          </div>
        );
      case "statistique":
        return (
          <div className="text-white text-center py-8">
            <p>Statistiques de l'équipe à venir...</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="relative w-full min-h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/90 z-10 pointer-events-none" />
        </div>

        <div className="absolute top-1/2 left-1/2 w-[900px] h-[1000px] -translate-x-1/2 -translate-y-1/2 bg-orange-600/20 rounded-full blur-3xl z-20 pointer-events-none" />

        <div className="relative z-30">
          <div className="min-h-screen bg-background text-foreground">
            <div className="container mx-auto my-10 px-4 py-6 max-w-4xl">
              <TeamHeader />
              <TeamTabs activeTab={activeTab} onTabChange={setActiveTab} />
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TeamView;
