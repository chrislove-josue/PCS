import React from 'react';
import { FaChevronRight } from "react-icons/fa6";

const SearchProfile = () => {
  return (
    <div className="bg-neutral-900 p-6 max-w-xl mx-auto">
      {/* Titre */}
      <h2 className="text-orange-600 text-2xl font-bold mb-6">
        Profil Recherché
      </h2>

      {/* Formulaire */}
      <form className="space-y-6">
        {/* Type de profil */}
        <div className="space-y-2">
          <label className="block text-gray-300">Joueurs ou coach</label>
          <div className="relative">
            <select 
              className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 appearance-none"
              defaultValue="Joueurs"
            >
              <option value="Joueurs">Joueurs</option>
              <option value="Coach">Coach</option>
            </select>
            <FaChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 rotate-90"/>
          </div>
        </div>

        {/* Nom */}
        <div className="space-y-2">
          <label className="block text-gray-300">Nom</label>
          <input
            type="text"
            placeholder="Lionel Messi"
            className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
          />
        </div>

        {/* Club Actuel */}
        <div className="space-y-2">
          <label className="block text-gray-300">Club Actuel</label>
          <input
            type="text"
            placeholder="Paris SG"
            className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
          />
        </div>

        {/* Valeur Estimée */}
        <div className="space-y-2">
          <label className="block text-gray-300">Valeur Estimée</label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="90M€"
              className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="100M€"
              className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Statistique */}
        <div className="space-y-2">
          <label className="block text-gray-300">Statistique</label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="10 Buts"
              className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
            />
            <input
              type="text"
              placeholder="20 Buts"
              className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Dernier Transfert */}
        <div className="space-y-2">
          <label className="block text-gray-300">Dernier Transfert</label>
          <input
            type="text"
            placeholder="2023"
            className="w-full bg-neutral-800 text-gray-300 p-3 rounded border border-neutral-700 placeholder-gray-500"
          />
        </div>
      </form>
    </div>
  );
};

export default SearchProfile;