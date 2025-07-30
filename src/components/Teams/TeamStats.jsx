import React, { useState } from 'react';

const TeamStats = () => {
  const [season, setSeason] = useState('2024–2025');
  const [competitionFilter, setCompetitionFilter] = useState('Toutes');

  const statsData = [
    {
      competition: "La liga",
      matches: 15,
      goals: 8,
      assists: 5,
      redCards: 2,
      yellowCards: 1,
      playTime: "125min"
    },
    {
      competition: "Coupe de France",
      matches: 23,
      goals: 8,
      assists: 5,
      redCards: 2,
      yellowCards: 1,
      playTime: "125min"
    },
    {
      competition: "Matchs amicaux internationaux",
      matches: 14,
      goals: 8,
      assists: 5,
      redCards: 2,
      yellowCards: 1,
      playTime: "125min"
    },
    {
      competition: "Can",
      matches: 17,
      goals: 8,
      assists: 5,
      redCards: 2,
      yellowCards: 1,
      playTime: "125min"
    }
  ];

  const filteredStats = competitionFilter === 'Toutes'
    ? statsData
    : statsData.filter(stat => stat.competition === competitionFilter);

  return (
    <section className="md!:p-6 p-2 rounded-md text-gray-300">
      <div className="mt-6 py-4">
        <h3 className="text-lg font-semibold text-orange-500">Statistiques par saison</h3>

        <div className="flex flex-col md:flex-row md:items-end md:justify-end mb-6 gap-4">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Saison */}
            <div className='flex flex-col space-y-2'>
              <label className="text-sm text-white">Saison</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="bg-white/50 text-black/50 border border-white/50 px-2 py-1 rounded"
              >
                <option value="2024–2025">2024–2025</option>
                <option value="2023–2024">2023–2024</option>
              </select>
            </div>

            {/* Compétition */}
            <div className='flex flex-col space-y-2'>
              <label className="text-sm text-white">Compétition</label>
              <select
                value={competitionFilter}
                onChange={(e) => setCompetitionFilter(e.target.value)}
                className="bg-white/50 text-black/50 border border-white/50 px-2 py-1 rounded"
              >
                <option value="Toutes">Toutes</option>
                {[...new Set(statsData.map((s) => s.competition))].map((comp, i) => (
                  <option key={i} value={comp}>{comp}</option>
                ))}
              </select>
            </div>

            <div>
              <button
                className="bg-orange-500 hover:bg-orange-600 mt-6 text-white px-4 py-0.5"
              >
                Chercher
              </button>
            </div>
          </div>
        </div>

        {/* Tableau des statistiques */}
        <div className="overflow-x-auto subtitle text-sm rounded-md border border-border-white/50 overflow-hidden">
  <table className="w-full text-left">
    <thead className="bg-white/50 text-white/80">
      <tr>
        <th className="p-2 whitespace-nowrap">Compétition</th>
        <th className="p-2 whitespace-nowrap">Matchs</th>
        <th className="p-2 whitespace-nowrap">Buts</th>
        <th className="p-2 whitespace-nowrap">Passes</th>
        <th className="p-2 whitespace-nowrap">Ctn Rouge</th>
        <th className="p-2 whitespace-nowrap">Ctn Jaune</th>
        <th className="p-2 whitespace-nowrap">Temps de jeu</th>
      </tr>
    </thead>
    <tbody>
      {filteredStats.map((stat, index) => (
        <tr key={index} className="border-t border-white/50 hover:bg-white/50 text-gray-200">
          <td className="p-2 whitespace-nowrap">{stat.competition}</td>
          <td className="p-2 whitespace-nowrap">{stat.matches}</td>
          <td className="p-2 whitespace-nowrap">{String(stat.goals).padStart(2, '0')}</td>
          <td className="p-2 whitespace-nowrap">{String(stat.assists).padStart(2, '0')}</td>
          <td className="p-2 whitespace-nowrap">{String(stat.redCards).padStart(2, '0')}</td>
          <td className="p-2 whitespace-nowrap">{String(stat.yellowCards).padStart(2, '0')}</td>
          <td className="p-2 whitespace-nowrap">{stat.playTime}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      </div>
    </section>
  );
};

export default TeamStats;
