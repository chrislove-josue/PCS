import React, { useState, useEffect, useRef } from "react";

// Constantes globales
const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const mois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

const phases = ["Phase Régionale", "Phase Départementale", "Phase Nationale"];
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

// Fonction pour générer les dates
const generateDates = (daysBefore = 30, daysAfter = 30) => {
  const today = new Date();
  const allDates = [];
  let todayLabel = "";

  for (let i = -daysBefore; i <= daysAfter; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const dayName = jours[date.getDay()];
    const day = date.getDate().toString().padStart(2, '0');
    const monthName = mois[date.getMonth()];
    const label = `${dayName} ${day} ${monthName}`;

    if (i === 0) {
      todayLabel = label;
    }

    allDates.push({ label, raw: date });
  }

  return { allDates, todayLabel };
};

// Générateur de données aléatoires
const getRandom = (array) => array[Math.floor(Math.random() * array.length)];

const generateRandomMatches = () => {
  const { allDates } = generateDates(30, 30);
  const data = {};

  allDates.forEach(({ label: dateStr, raw }) => {
    if (raw > new Date()) return;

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

// Composant principal
const PlayedMatch = ({ onMatchClick }) => {
  const initialDateData = generateDates(30, 30);
  const [allDates, setAllDates] = useState(initialDateData.allDates);
  const [selectedDate, setSelectedDate] = useState(initialDateData.todayLabel);
  const [selectedPhase, setSelectedPhase] = useState(phases[0]);
  const [generatedMatches, setGeneratedMatches] = useState({});

  const dateListRef = useRef(null);
  const todayRef = useRef(null);


  const loadMoreDates = (direction = "forward", count = 14) => {
    const firstDate = allDates[0].raw;
    const lastDate = allDates[allDates.length - 1].raw;
    const newDates = [];

    for (let i = 1; i <= count; i++) {
      const baseDate = direction === "backward" ? new Date(firstDate) : new Date(lastDate);
      const offset = direction === "backward" ? -i : i;
      baseDate.setDate(baseDate.getDate() + offset);

      const dayName = jours[baseDate.getDay()];
      const day = baseDate.getDate().toString().padStart(2, '0');
      const monthName = mois[baseDate.getMonth()];
      const label = `${dayName} ${day} ${monthName}`;

      newDates.push({ label, raw: new Date(baseDate) });
    }

    const updatedDates = direction === "backward"
      ? [...newDates.reverse(), ...allDates]
      : [...allDates, ...newDates];

    setAllDates(updatedDates);
  };

  useEffect(() => {
    const scrollContainer = dateListRef.current;

    const handleScroll = () => {
      if (!scrollContainer) return;

      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;

      if (scrollLeft < 50) {
        loadMoreDates("backward");
      }

      if (scrollLeft + clientWidth >= scrollWidth - 50) {
        loadMoreDates("forward");
      }
    };

    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, [allDates]);

  useEffect(() => {
    setGeneratedMatches(generateRandomMatches());
  }, []);

  useEffect(() => {
    if (todayRef.current && dateListRef.current) {
      const container = dateListRef.current;
      const todayButton = todayRef.current;

      const offsetLeft = todayButton.offsetLeft;
      const containerWidth = container.offsetWidth;

      container.scrollLeft = offsetLeft - containerWidth / 2 + todayButton.offsetWidth / 2;
    }
  }, [allDates]);

  const currentMatches = generatedMatches[selectedDate]?.[selectedPhase];
  const isFutureDate = new Date(allDates.find(d => d.label === selectedDate)?.raw) > new Date();

  return (
    <div className="space-y-8 text-white">
      {/* Phases */}
      <div className="flex justify-center gap-4 mb-6 border-b border-white/20">
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            className={`px-4 py-2 text-sm font-semibold transition ${selectedPhase === phase ? "border-b-4 border-orange-500 text-white" : "text-white/60 hover:text-white"
              }`}
          >
            {phase}
          </button>
        ))}
      </div>

      {/* Dates */}
      <div
        ref={dateListRef}
        className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide"
      >
        {allDates.map(({ label }) => (
          <button
            key={label}
            ref={label === selectedDate ? todayRef : null}
            onClick={() => setSelectedDate(label)}
            className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap min-w-[120px] transition ${selectedDate === label
                ? "bg-orange-600 text-white"
                : "bg-gray-700 text-white/70 hover:bg-orange-700/30"
              }`}
          >
            {label}
          </button>
        ))}

      </div>

      {/* Matchs */}
      {currentMatches?.length > 0 ? (
        currentMatches.map((day, index) => (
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
                      onClick={() => onMatchClick?.(game, selectedPhase, selectedDate)}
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
        ))
      ) : isFutureDate ? (
        <div className="text-center text-white/70">
          Les matchs pour cette date ne sont pas encore disponibles.
        </div>
      ) : (
        <div className="text-center text-white/70">Aucun match joué pour cette date.</div>
      )}
    </div>
  );
};

export default PlayedMatch;
