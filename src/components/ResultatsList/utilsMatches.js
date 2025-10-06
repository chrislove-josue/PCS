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

// Génération dates - version simple (7 prochains jours)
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
    days.push({
      dayName,
      dateLabel: `${day} ${monthName}`,
      fullLabel: `${dayName} ${day} ${monthName}`,
      rawDate: date,
    });
  }

  return days;
};

const getRandom = (array) => array[Math.floor(Math.random() * array.length)];

export const generateRandomScheduledMatches = () => {
  const days = generateNext7Days();
  const data = {};

  days.forEach(date => {
    data[date.fullLabel] = {};

    phases.forEach(phase => {
      const numJournees = 1; // on garde 1 journée par phase et date
      const journees = [];

      for (let j = 1; j <= numJournees; j++) {
        const games = [];
        // Nombre aléatoire de matchs programmés par journée (entre 3 et 6)
        const numMatches = Math.floor(Math.random() * 4) + 3; 

        for (let m = 0; m < numMatches; m++) {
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
            period: date.fullLabel,
            phase,
            status: "Programmé",
          });
        }

        journees.push({
          day: `${j}ère Journée`,
          games,
        });
      }

      data[date.fullLabel][phase] = journees;
    });
  });

  return data;
};
