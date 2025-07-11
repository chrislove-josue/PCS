import React, { useState, useMemo } from "react";
import EventsMatch from "./EventsMatch";

const allTeams = [
  { name: "Argentina", flag: "https://flagcdn.com/w40/ar.png" },
  { name: "Brazil", flag: "https://flagcdn.com/w40/br.png" },
  { name: "France", flag: "https://flagcdn.com/w40/fr.png" },
  { name: "Italy", flag: "https://flagcdn.com/w40/it.png" },
  { name: "Germany", flag: "https://flagcdn.com/w40/de.png" },
  { name: "Spain", flag: "https://flagcdn.com/w40/es.png" },
  { name: "Portugal", flag: "https://flagcdn.com/w40/pt.png" },
  { name: "Netherlands", flag: "https://flagcdn.com/w40/nl.png" },
];

const groupes = ["A", "B"];

// Static match data for testing
const defaultMatch = {
  teamA: { name: "Argentina", flag: "https://flagcdn.com/w40/ar.png", percentage: "73%", score: 4 },
  teamB: { name: "Italy", flag: "https://flagcdn.com/w40/it.png", percentage: "27%", score: 1 },
};

const MatchDetails = ({ onBack }) => {
  const [tab, setTab] = useState("CLASSEMENT");

  const tabs = ["COMPOSITION", "CLASSEMENT", "ÉVÈNEMENTS"];

  // Génération aléatoire des classements par groupe
  const classementParGroupe = useMemo(() => {
    const shuffledTeams = [...allTeams].sort(() => 0.5 - Math.random());
    const groupCount = groupes.length;
    const teamsPerGroup = Math.ceil(shuffledTeams.length / groupCount);
    const groupsData = {};

    groupes.forEach((g, idx) => {
      const groupTeams = shuffledTeams.slice(idx * teamsPerGroup, (idx + 1) * teamsPerGroup);
      groupsData[g] = groupTeams.map((team) => ({
        ...team,
        pts: Math.floor(Math.random() * 16) + 1,
        j: 4,
        g: Math.floor(Math.random() * 4),
        n: Math.floor(Math.random() * 2),
        p: Math.floor(Math.random() * 2),
        b: Math.floor(Math.random() * 6),
      })).sort((a, b) => b.pts - a.pts);
    });

    return groupsData;
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Onglets */}
      <div className="flex justify-center gap-6 border-b border-white/20">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-2 font-semibold text-sm ${
              tab === t ? "border-b-2 border-orange-500 text-white" : "text-white/60 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Contenu des onglets */}
      <div className="mt-4">
        {tab === "CLASSEMENT" && (
          <div className="space-y-10">
            {Object.entries(classementParGroupe).map(([groupName, teams]) => (
              <div key={groupName} className="bg-[#1f1c1b] p-4 rounded-md shadow-md">
                <h4 className="mb-4 text-xl font-bold text-orange-400 uppercase">Groupe {groupName}</h4>

                {/* En-têtes */}
                <div className="grid grid-cols-8 gap-2 pb-2 text-xs font-semibold border-b text-white/70 border-white/20">
                  <span className="col-span-2">Équipe</span>
                  <span>PTS</span>
                  <span>J</span>
                  <span>G</span>
                  <span>N</span>
                  <span>P</span>
                  <span>B</span>
                </div>

                {/* Équipes */}
                {teams.map((team, idx) => (
                  <div
                    key={idx}
                    className={`grid grid-cols-8 gap-2 py-2 items-center border-b border-white/10 text-sm ${
                      idx % 2 === 0 ? "bg-white/5" : "bg-transparent"
                    }`}
                  >
                    <div className="flex items-center col-span-2 gap-2">
                      <span className="w-5 text-xs text-white/50">#{idx + 1}</span>
                      <img src={team.flag} alt={team.name} className="w-5 h-4 rounded-sm" />
                      <span className="truncate">{team.name}</span>
                    </div>
                    <span className="font-bold text-orange-500">{team.pts}</span>
                    <span>{team.j}</span>
                    <span>{team.g}</span>
                    <span>{team.n}</span>
                    <span>{team.p}</span>
                    <span>{team.b}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {tab === "COMPOSITION" && (
          <div className="text-sm text-white/70">[ composition des équipes...]</div>
        )}

        {tab === "ÉVÈNEMENTS" && <EventsMatch match={defaultMatch} />}
      </div>

      {/* Retour */}
      <div className="pt-4">
        <button
          onClick={onBack}
          className="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded hover:bg-orange-700"
        >
          ⬅ Retour aux matchs
        </button>
      </div>
    </div>
  );
};

export default MatchDetails;