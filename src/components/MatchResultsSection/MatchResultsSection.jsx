import React from "react";
import { MyCard, MyCardContent } from "../../ui-components/MyCard/MyCard";
import { Badge } from "../../ui-components/Badge/Badge";

const matchResults = [
  {
    time: "18:20",
    team1: {
      name: "Argentina",
      flag: "..//frame-26-5.png",
    },
    team2: {
      name: "Italy",
      flag: "..//frame-27-5.png",
    },
    score: "1 - 2",
    venue: "Le Parc des Princes",
    highlighted: true,
  },
  {
    time: "18:20",
    team1: {
      name: "Argentina",
      flag: "..//frame-26-5.png",
    },
    team2: {
      name: "Italy",
      flag: "..//frame-27-5.png",
    },
    score: "1 - 2",
    venue: "Le Parc des Princes",
    highlighted: false,
  },
  {
    time: "18:20",
    team1: {
      name: "Argentina",
      flag: "..//frame-26-5.png",
    },
    team2: {
      name: "Italy",
      flag: "..//frame-27-5.png",
    },
    score: "1 - 2",
    venue: "Le Parc des Princes",
    highlighted: true,
  },
  {
    time: "18:20",
    team1: {
      name: "Argentina",
      flag: "..//frame-26-5.png",
    },
    team2: {
      name: "Italy",
      flag: "..//frame-27-5.png",
    },
    score: "1 - 2",
    venue: "Le Parc des Princes",
    highlighted: false,
  },
  {
    time: "18:20",
    team1: {
      name: "Argentina",
      flag: "..//frame-26-5.png",
    },
    team2: {
      name: "Italy",
      flag: "..//frame-27-5.png",
    },
    score: "1 - 2",
    venue: "Le Parc des Princes",
    highlighted: true,
  },
];

const MatchResultsSection = () => {
  return (
    <section className="flex flex-col items-start w-full">
      {matchResults.map((match, index) => (
        <MyCard
          key={index}
          className={`w-full rounded-sm border-0 ${
            match.highlighted
              ? "bg-[linear-gradient(90deg,rgba(255,69,0,0.15)_0%,rgba(110,115,135,0)_100%)]"
              : "bg-transparent"
          }`}
        >
          <MyCardContent className="flex items-center justify-between gap-[190px] px-[61px] py-4">
            <div className="flex items-center gap-8 flex-1">
              <Badge
                variant="secondary"
                className="flex w-16 items-center justify-center gap-2 px-4 py-2 bg-[#ffffff1a] rounded-lg border-0"
              >
                <span className="text-[#ffffff] text-lg font-semibold text-center leading-normal">
                  {match.time}
                </span>
              </Badge>

              <div className="flex items-center gap-8 flex-1 justify-center">
                <div className="inline-flex items-center gap-[15px]">
                  <div
                    className="w-8 h-8 rounded-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${match.team1.flag})` }}
                  />
                  <span className="w-[120px] font-medium text-[#ffffff] text-base leading-normal">
                    {match.team1.name}
                  </span>
                </div>

                <Badge
                  variant="secondary"
                  className="flex w-16 items-center justify-center gap-2 px-4 py-1.5 bg-[#ff45001a] rounded-2xl border-0"
                >
                  <span className="text-[#ff4500] text-sm font-semibold text-center leading-normal">
                    {match.score}
                  </span>
                </Badge>

                <div className="inline-flex items-center justify-end gap-[15px]">
                  <span className="w-[120px] font-medium text-[#ffffff] text-base text-right leading-normal">
                    {match.team2.name}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${match.team2.flag})` }}
                  />
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-10">
              <span className="font-medium text-[#ffffffbf] text-sm leading-[16.8px] whitespace-nowrap">
                {match.venue}
              </span>
            </div>
          </MyCardContent>
        </MyCard>
      ))}
    </section>
  );
};

export default MatchResultsSection;
