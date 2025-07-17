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
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="block text-gray-300">Nom de l'Equipe Intéressée</label>
          <Select
            options={options}
            styles={customStyles}
            placeholder="Paris SG"
            className="text-gray-300 rounded"
            isSearchable={false}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Montant offert</label>
          <input
            type="text"
            placeholder="90M€"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
          />
        </div>



        <div className="space-y-2">
          <label className="block text-gray-300">Coordonées du responsable</label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nom de l'organisateur"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
            <input
              type="text"
              placeholder="Telephone"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
            <input
              type="text"
              placeholder="Email"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
            />
          </div>

        </div>
        <div className="space-y-2">
          <label className="block text-gray-300">Proposer une Date Limite pour Réponse</label>
          <input
            type="text"
            placeholder="23-09-2025"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[50px]" // Hauteur uniforme
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Conditions Spécifiques</label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit Sed Do Elusmod Tempor"
              className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[80px]" // Hauteur uniforme
            />
            
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-300">Dernier Transfert</label>
          <input
            type="text"
            placeholder="Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit Sed Do Elusmod Tempor"
            className="w-full bg-[#292425] text-gray-300 p-3 rounded border border-white h-[80px]" // Hauteur uniforme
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
