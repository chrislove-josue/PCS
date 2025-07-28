import React from "react";
import MatchResultsSection from "../MatchResultsSection/MatchResultsSection";

const MatchListPage = () => {
  return (
    <section className="w-full relative">
      <div className="px-8 md:px-16 pt-4">
        <div className="flex items-center gap-2">
          <img
            className="w-[30px] h-[30px]"
            alt="Mask group"
            src="/mask-group.png"
          />
          <div className="[font-family:'Sofia_Sans',Helvetica] font-bold text-white text-xs">
            World - Fifa Women&#39;s World Cup
          </div>
        </div>

        <div className="mt-8 w-full">
          <div className="flex w-full">
            <div className="w-[814px] border-b border-[#ffffffbf]">
              <div className="[font-family:'Smooch_Sans',Helvetica] font-bold text-[#ffffffbf] text-base">
                16e Journée
              </div>
            </div>
            <div className="w-[214px] border-b border-[#ffffffbf]">
              <div className="[font-family:'Smooch_Sans',Helvetica] font-bold text-[#ffffffbf] text-base">
                Stade
              </div>
            </div>
          </div>
        </div>

        <MatchResultsSection />
      </div>
    </section>
  );
};

export default MatchListPage;
