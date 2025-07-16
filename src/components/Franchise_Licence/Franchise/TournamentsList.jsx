import React, { useState } from 'react';

function TournamentsList() {
  const [activeCategory, setActiveCategory] = useState('enCours');

  const now = new Date();

  // Liste initiale de tournois
  const initialTournaments = [
    { date: '01-07-2025', name: 'Tournoi Régional', team: 'FC Etoile', result: '3e place' },
    { date: '25-07-2025', name: 'Challenge Août', team: 'FC Etoile', result: 'Prévu' },
  ];

  // Fonction pour convertir DD-MM-YYYY -> Date
  const parseDate = (dateStr) => new Date(dateStr.split('-').reverse().join('-'));

  // Fonction pour formater Date -> DD-MM-YYYY
  const formatDate = (dateObj) =>
    dateObj.toLocaleDateString('fr-FR').split('/').join('-');

  // Génère un tournoi réaliste pour une période donnée
  const generateTournament = (period) => {
    const date = new Date(now);
    if (period === 'passes') date.setDate(date.getDate() - 5);
    if (period === 'enCours') date.setDate(date.getDate()); // aujourd'hui
    if (period === 'aVenir') date.setDate(date.getDate() + 5);

    const names = {
      passes: 'Tournoi Historique',
      enCours: 'Coupe du Jour',
      aVenir: 'Compétition Future',
    };

    const results = {
      passes: '1re place',
      enCours: 'En cours',
      aVenir: 'Prévu',
    };

    return {
      date: formatDate(date),
      name: names[period],
      team: 'FC Généré',
      result: results[period],
    };
  };

  // Crée une copie des tournois, qu’on pourra enrichir si nécessaire
  let allTournaments = [...initialTournaments];

  // Vérifie quelles périodes sont vides
  const hasTournamentIn = {
    passes: allTournaments.some((t) => parseDate(t.date) < now && !isToday(parseDate(t.date))),
    enCours: allTournaments.some((t) => isToday(parseDate(t.date))),
    aVenir: allTournaments.some((t) => parseDate(t.date) > now),
  };

  // Ajoute un tournoi si une période est vide
  Object.entries(hasTournamentIn).forEach(([key, has]) => {
    if (!has) {
      allTournaments.push(generateTournament(key));
    }
  });

  // Fonction utilitaire pour vérifier si une date est aujourd’hui
  function isToday(date) {
    return date.toDateString() === now.toDateString();
  }

  // Statut basé sur la date
  const getStatus = (dateStr) => {
    const date = parseDate(dateStr);
    if (isToday(date)) return 'enCours';
    return date < now ? 'passes' : 'aVenir';
  };

  const filtered = {
    tous: allTournaments,
    passes: allTournaments.filter((t) => getStatus(t.date) === 'passes'),
    enCours: allTournaments.filter((t) => getStatus(t.date) === 'enCours'),
    aVenir: allTournaments.filter((t) => getStatus(t.date) === 'aVenir'),
  };

  const renderTable = (list) => (
    <div className="overflow-x-auto">
      <table className="min-w-full mt-4 text-sm text-left text-white">
        <thead className="bg-gray-800 text-gray-300 uppercase">
          <tr>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Nom</th>
            <th className="px-4 py-2">Équipe</th>
            <th className="px-4 py-2">Statut</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-[#111] divide-y divide-gray-700">
          {list.map((tournament, index) => (
            <tr key={index}>
              <td className="px-4 py-2">{tournament.date}</td>
              <td className="px-4 py-2">{tournament.name}</td>
              <td className="px-4 py-2">{tournament.team}</td>
              <td className="px-4 py-2 text-green-400">{tournament.result}</td>
              <td className="px-4 py-2">
                <button className="text-orange-500 hover:underline">Détails</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      {/* Onglets */}
      <div className="flex space-x-6 text-sm font-semibold text-white border-b border-gray-700">
        <button
          className={`pb-2 ${activeCategory === 'passes' ? 'text-orange-400 border-b-2 border-orange-500' : ''}`}
          onClick={() => setActiveCategory('passes')}
        >
          Passés
        </button>
        <button
          className={`pb-2 ${activeCategory === 'enCours' ? 'text-orange-400 border-b-2 border-orange-500' : ''}`}
          onClick={() => setActiveCategory('enCours')}
        >
          En cours
        </button>
        <button
          className={`pb-2 ${activeCategory === 'aVenir' ? 'text-orange-400 border-b-2 border-orange-500' : ''}`}
          onClick={() => setActiveCategory('aVenir')}
        >
          À venir
        </button>
      </div>

      {/* Contenu */}
      <div className="mt-4">{renderTable(filtered[activeCategory])}</div>
    </div>
  );
}

export default TournamentsList;
