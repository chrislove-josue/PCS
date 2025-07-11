import React, { useState, useEffect } from "react";

const phases = ["Phase Régionale", "Phase Départementale", "Phase Nationale"];

const teams = [
  { name: "Argentina", flag: "https://flagcdn.com/w40/ar.png" },
  { name: "Brazil", flag: "https://flagcdn.com/w40/br.png" },
  { name: "France", flag: "https://flagcdn.com/w40/fr.png" },
  { name: "Italy", flag: "https://flagcdn.com/w40/it.png" },
  { name: "Germany", flag: "https://flagcdn.com/w40/de.png" },
  { name: "Spain", flag: "https://flagcdn.com/w40/es.png" },
  { name: "Portugal", flag: "https://flagcdn.com/w40/pt.png" },
  { name: "Netherlands", flag: "https://flagcdn.com/w40/nl.png" },
];

const groupes = ["Groupe A", "Groupe B", "Groupe C", "Groupe D"];
const horaires = ["18:00", "19:30", "20:45", "22:00"];
const lieux = [
  "Stade de l'Amitié",
  "Stade Charles de Gaulle",
  "Stade Général Mathieu Kérékou",
  "Stade René Pleven",
  "Complexe UAC",
  "Terrain Akpakpa",
  "Stade Parakou",
  "Stade de Porto-Novo",
];

const generatePrevious7Days = () => {
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const mois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const today = new Date();
  const days = [];

  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dayName = jours[date.getDay()];
    const day = date.getDate().toString().padStart(2, '0');
    const monthName = mois[date.getMonth()];
    days.push({ label: `${dayName} ${day} ${monthName}`, raw: date });
  }

  return days.reverse();
};

const getRandom = (array) => array[Math.floor(Math.random() * array.length)];

const generateRandomMatches = () => {
  const days = generatePrevious7Days();
  const data = {};

  days.forEach(({ label: dateStr, raw }) => {
    data[dateStr] = {};

    phases.forEach((phase) => {
      const numTeams = Math.floor(Math.random() * 13) + 8;
      const numJournees = Math.floor(Math.random() * 2) + 1;
      const journees = [];

      for (let j = 1; j <= numJournees; j++) {
        const games = [];

        for (let m = 0; m < 2; m++) {
          let teamA = getRandom(teams);
          let teamB = getRandom(teams);
          while (teamA.name === teamB.name) {
            teamB = getRandom(teams);
          }

          const scoreA = Math.floor(Math.random() * 6);
          const scoreB = Math.floor(Math.random() * 6);
          const total = scoreA + scoreB || 1;
          const percentageA = Math.round((scoreA / total) * 100);
          const percentageB = 100 - percentageA;

          const readableDate = `${raw.getDate().toString().padStart(2, "0")}/${(raw.getMonth() + 1).toString().padStart(2, "0")}/${raw.getFullYear()}`;

          games.push({
            phase,
            period: dateStr,
            location: getRandom(lieux),
            teamsCount: numTeams,
            status: "Terminé",
            date: readableDate,
            time: getRandom(horaires),
            logoSrc: "/assets/images/public/logo_matchs.png",
            teamA: { ...teamA, score: scoreA, percentage: `${percentageA}%` },
            teamB: { ...teamB, score: scoreB, percentage: `${percentageB}%` },
            group: getRandom(groupes),
          });
        }

        journees.push({
          day: `${j}ère Journée`,
          games,
        });
      }

      data[dateStr][phase] = journees;
    });
  });

  return data;
};

const PlayedMatch = ({ onMatchClick }) => {
  const dates = generatePrevious7Days();
  const [selectedPhase, setSelectedPhase] = useState(phases[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0].label);
  const [generatedMatches, setGeneratedMatches] = useState({});

  useEffect(() => {
    setGeneratedMatches(generateRandomMatches());
  }, []);

  const currentMatches = generatedMatches[selectedDate]?.[selectedPhase];

  return (
    <div className="space-y-8 text-white">
      <div className="flex justify-center gap-4 mb-6 border-b border-white/20">
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            className={`px-4 py-2 text-sm font-semibold transition ${
              selectedPhase === phase ? "border-b-4 border-orange-500 text-white" : "text-white/60 hover:text-white"
            }`}
          >
            {phase}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {dates.map(({ label }) => (
          <button
            key={label}
            onClick={() => setSelectedDate(label)}
            className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap min-w-[120px] transition ${
              selectedDate === label ? "bg-orange-600 text-white" : "bg-gray-700 text-white/70 hover:bg-orange-700/30"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {currentMatches?.map((day, index) => (
        <div key={index} className="space-y-4">
          <h3 className="text-lg font-bold">{day.day}</h3>

          <div className="w-full overflow-x-auto rounded-lg">
            <table className="min-w-full text-sm text-white rounded-lg bg-white/5 backdrop-blur-md">
              <thead className="bg-white/10 text-white/70">
                <tr>
                  <th className="px-4 py-2 text-left">Équipe A</th>
                  <th className="px-4 py-2 text-center">Score</th>
                  <th className="px-4 py-2 text-right">Équipe B</th>
                  <th className="hidden px-4 py-2 text-right md:table-cell">Groupe</th>
                </tr>
              </thead>
              <tbody>
                {day.games.map((game, i) => (
                  <tr
                    key={i}
                    onClick={() => onMatchClick(game, selectedPhase, selectedDate)}
                    className="transition cursor-pointer hover:bg-white/10"
                  >
                    <td className="flex items-center gap-2 px-4 py-3">
                      <img src={game.teamA.flag} className="w-6 h-4 rounded-sm" />
                      <span>{game.teamA.name}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-center text-orange-500">
                      {game.teamA.score} - {game.teamB.score}
                    </td>
                    <td className="flex items-center justify-end gap-2 px-4 py-3">
                      <span>{game.teamB.name}</span>
                      <img src={game.teamB.flag} className="w-6 h-4 rounded-sm" />
                    </td>
                    <td className="hidden px-4 py-3 text-right text-white/60 md:table-cell">
                      {game.group}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )) || (
        <div className="text-center text-white/70">
          Aucun match joué pour cette date.
        </div>
      )}
    </div>
  );
};

export default PlayedMatch;