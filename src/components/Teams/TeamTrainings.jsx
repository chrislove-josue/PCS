import React from 'react';
import { FaDownload } from 'react-icons/fa';

const TeamTrainings = () => {
  const convocations = [
    {
      match: 'Argentine - Brésil',
      dateTime: '10/09/2025 - 18:30',
      stadium: 'Maracanã, Rio de Janeiro',
    },
    {
      match: 'France - Allemagne',
      dateTime: '12/09/2025 - 20:45',
      stadium: 'Stade de France, Paris',
    },
    {
      match: 'Italie - Espagne',
      dateTime: '15/09/2025 - 21:00',
      stadium: 'San Siro, Milan',
    },
    {
      match: 'Sénégal - Maroc',
      dateTime: '18/09/2025 - 17:00',
      stadium: 'Stade Léopold Sédar Senghor, Dakar',
    },
    {
      match: 'Portugal - Pays-Bas',
      dateTime: '20/09/2025 - 19:00',
      stadium: 'Estádio da Luz, Lisbonne',
    },
  ];
  

  return (
    <section className="p-4 md:p-6 bg-[#2c1d1a]/60 rounded-md shadow-md text-sm">
      <h3 className="text-orange-600 font-bold text-base mb-4">Convocations</h3>

      <div className="overflow-x-auto rounded-lg border ">
  <table className="min-w-full table-fixed overflow-hidden">
    <thead className="bg-[#3b2d2a] text-white rounded-t-2xl">
      <tr className="border-b">
        <th className="px-6 py-2 text-left font-normal w-1/5">Match</th>
        <th className="px-6 py-2 text-left font-normal w-1/5">Date et heure</th>
        <th className="px-6 py-2 text-left font-normal w-1/5">Stade</th>
        <th className="px-6 py-2 text-right font-normal w-2/5">Actions</th>
      </tr>
    </thead>
    <tbody className="bg-[#332420] text-gray-200">
      {convocations.map((item, index) => (
        <tr
          key={index}
          className={`border-t hover:bg-[#3d2e2b] transition-colors ${
            index === convocations.length - 1 ? 'rounded-b-2xl' : ''
          }`}
        >
          <td className="px-6 py-1 text-left whitespace-nowrap">{item.match}</td>
          <td className="px-6 py-1 text-left whitespace-nowrap">{item.dateTime}</td>
          <td className="px-6 py-1 text-left whitespace-nowrap">{item.stadium}</td>
          <td className="px-6 py-1 text-right space-x-3 whitespace-nowrap">
            <button
              title="Télécharger"
              className="inline-flex items-center justify-center w-8 h-8 bg-[#59514e] hover:bg-orange-600 rounded text-white transition"
            >
              <FaDownload size={14} />
            </button>
            <button className="bg-[#59514e] hover:bg-orange-600 text-white px-4 py-2 mt-1 rounded text-xs transition">
              Voir
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    </section>
  );
};

export default TeamTrainings;
