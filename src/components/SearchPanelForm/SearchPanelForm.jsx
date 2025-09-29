import React from 'react';

const SearchPanelForm = () => {
  return (
    <div className="px-3 p-1.5 rounded-2xl shadow-lg w-full">
      <form className="space-y-6">

        {/* Équipe intéressée */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Nom de l'Équipe Intéressée</label>
          <input 
            type="text" 
            placeholder="Paris SG" 
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
          />
        </div>

        {/* Montant Offert */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Montant Offert</label>
          <input 
            type="text" 
            placeholder="90M€" 
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
          />
        </div>

        {/* Coordonnées du responsable */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Coordonnées du Responsable</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input 
              type="text" 
              placeholder="Nom de l’organisateur" 
              className="bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
            />
            <input 
              type="tel" 
              placeholder="Téléphone" 
              className="bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
            />
          </div>
        </div>

        {/* Date limite */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Proposer une Date Limite pour Réponse</label>
          <input 
            type="date" 
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[40px] focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
            defaultValue="2025-09-23"
          />
        </div>

        {/* Conditions Spécifiques */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Conditions Spécifiques</label>
          <textarea 
            placeholder="Précisez les exigences ou critères particuliers..."
            className="w-full bg-transparent text-gray-300 p-3 rounded border h-[60px] border-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
          />
        </div>

        {/* Commentaires Additionnels */}
        <div className="space-y-2">
          <label className="block text-gray-300 font-medium">Commentaires Additionnels</label>
          <textarea 
            placeholder="Ajoutez des informations complémentaires..."
            className="w-full bg-transparent text-gray-300 p-3 rounded border h-[60px] border-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500]" 
          />
        </div>

        {/* Bouton */}
        <div className="pt-2">
        <button 
          type="submit" 
          className="bg-[#FF4500] text-white px-4 py-2 transition-colors mt-4 text-sm hover:bg-[#ff5a1f]"
        >
          Rechercher
        </button>
        </div>

      </form>
    </div>
  );
};

export default SearchPanelForm;
