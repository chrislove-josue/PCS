import React from 'react';
import Select from 'react-select';

const SearchPanelForm = () => {
  // Options pour le select
  const options = [
    { value: 'joueurs', label: 'Joueurs' },
    { value: 'coach', label: 'Coach' }
  ];

  // Styles personnalisés pour React Select
  const customStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: '#292425',
      borderColor: 'white',
      height: '50px', // Fixe la hauteur du champ Select
      '&:hover': {
        borderColor: 'white'
      },
      padding: '0 10px', // Ajoute un peu de padding pour le texte
    }),
    option: (base, { isFocused, isSelected }) => ({
      ...base,
      backgroundColor: isSelected 
        ? '#782101' 
        : isFocused 
          ? '#782101' 
          : '#292425',
      color: 'white',
      '&:active': {
        backgroundColor: '#782101'
      }
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: '#292425'
    }),
    singleValue: (base) => ({
      ...base,
      color: '#e5e7eb'
    }),
    input: (base) => ({
      ...base,
      color: '#e5e7eb'
    })
  };

  return (
    <div className="bg-[#292425] p-8 rounded-lg">
      <h2 className="text-[#FF4500] font-bold text-2xl mb-6 title">Profil Recherché</h2>
      
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="block text-gray-300">Joueurs ou coach</label>
          <Select
            options={options}
            styles={customStyles}
            placeholder="Sélectionner..."
            className="text-gray-300 rounded"
            isSearchable={false}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Nom</label>
          <input 
            type="text"
            placeholder="Lionel Messi"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Club Actuel</label>
          <input 
            type="text"
            placeholder="Paris SG"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Valeur Estimée</label>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text"
              placeholder="90M€"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
            <input 
              type="text"
              placeholder="100M€"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Statistique</label>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text"
              placeholder="10 Buts"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
            <input 
              type="text"
              placeholder="20 Buts"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Dernier Transfert</label>
          <input 
            type="text"
            placeholder="2023"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
          />
        </div>

        <button 
          type="submit" 
          className="bg-[#FF4500] text-white font-bold px-8 py-2 transition-colors mt-4 text-sm hover:bg-[#ff5a1f] rounded"
        >
          Rechercher
        </button>
      </form>
    </div>
  );
};

export default SearchPanelForm;
