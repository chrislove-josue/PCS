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
const lieux = ["Stade de l'Amitié", "Stade Charles de Gaulle", "Stade Général Mathieu Kérékou", "Stade René Pleven", "Complexe UAC", "Terrain Akpakpa", "Stade Parakou", "Stade de Porto-Novo"];

const generateNext7Days = () => {
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const mois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const today = new Date();
  const days = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayName = jours[date.getDay()];
    const day = date.getDate().toString().padStart(2, '0');
    const monthName = mois[date.getMonth()];
    days.push(`${dayName} ${day} ${monthName}`);
  }

  return days;
};

const getRandom = (array) => array[Math.floor(Math.random() * array.length)];

const generateRandomMatches = () => {
    const days = generateNext7Days();
    const data = {};
  
    days.forEach(date => {
      data[date] = {};
  
      phases.forEach(phase => {
        const numTeams = Math.floor(Math.random() * 13) + 8; // Génère entre 8 et 20 équipes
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
  
            games.push({
              teamA,
              time: getRandom(horaires),
              teamB,
              group: getRandom(groupes),
              location: getRandom(lieux),
              period: date,     // 🆕 Date = période
              phase: phase,     // 🆕 Phase ajoutée pour Banner
              teamsCount: numTeams, // ✅ Nombre d'équipes dans la phase
              status: "Programmé",   // ou "En cours" ou autre
              logoSrc: "/path/to/logo.png", // fictif ici
            });
          }
  
          journees.push({
            day: `${j}ère Journée`,
            games,
          });
        }
  
        data[date][phase] = journees;
      });
    });
  
    return data;
  };
  

const MatchSchedule = ({ onMatchClick }) => {
  const dates = generateNext7Days();
  const [selectedPhase, setSelectedPhase] = useState(phases[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [generatedMatches, setGeneratedMatches] = useState({});

  useEffect(() => {
    setGeneratedMatches(generateRandomMatches());
  }, []);

  const currentMatches = generatedMatches[selectedDate]?.[selectedPhase];

  return (
    <div className="space-y-8 text-white">
      {/* Sélecteurs Phase */}
      <div className="flex justify-center gap-4 mb-6 border-b border-white/20">
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            className={`px-4 py-2 text-sm font-semibold transition ${
              selectedPhase === phase
                ? "border-b-4 border-orange-500 text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            {phase}
          </button>
        ))}
      </div>

      {/* Sélecteurs Date */}
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap min-w-[120px] transition ${
              selectedDate === date
                ? "bg-orange-600 text-white"
                : "bg-gray-700 text-white/70 hover:bg-orange-700/30"
            }`}
          >
            {date}
          </button>
        ))}
      </div>

      {/* Affichage Matchs */}
      {currentMatches?.map((day, index) => (
        <div key={index} className="space-y-4">
          <h3 className="text-lg font-bold">{day.day}</h3>
          <div className="space-y-3">
              {day.games.map((game, i) => (
                <div
                  key={i}
                  onClick={() => onMatchClick(game, selectedPhase, selectedDate)} // <- Ajout phase + date
                  className="flex flex-wrap items-center justify-between px-4 py-3 transition rounded-lg cursor-pointer bg-white/10 backdrop-blur-md hover:bg-white/20"
                >
                {/* Équipe A */}
                <div className="flex items-center gap-2 min-w-[100px]">
                  <img src={game.teamA.flag} className="w-6 h-4 rounded-sm" />
                  <span>{game.teamA.name}</span>
                </div>

                {/* Heure */}
                <span className="px-3 py-1 text-sm font-semibold bg-orange-600 rounded">
                  {game.time}
                </span>

                {/* Équipe B */}
                <div className="flex items-center gap-2 min-w-[100px]">
                  <img src={game.teamB.flag} className="w-6 h-4 rounded-sm" />
                  <span>{game.teamB.name}</span>
                </div>

                {/* Groupe */}
                <span className="text-sm text-white/60 hidden md:block min-w-[80px] text-right">
                  {game.group}
                </span>
              </div>
            ))}
          </div>
        </div>
      )) || (
        <div className="text-center text-white/70">
          Aucun match programmé pour cette date.
        </div>
      )}
    </div>
  );
};

export default MatchSchedule;
