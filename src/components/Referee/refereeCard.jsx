import React from "react";

const RefereeCard = ({ referee , onSelect, isSelected }) => {
  const { certification, year, language, level, experience, fullName, type_referee, image } = referee;

  return (
    <div
      className={`border p-4 rounded-lg overflow-hidden mx-auto shadow-lg bg-gray-500 opacity-80 bg-opacity-15 cursor-pointer 
      ${isSelected ? " bg-orange-800" : "border-gray-200"}`}
      onClick={onSelect}
    >      {/* Conteneur principal */}
      <div className="flex items-center space-x-4">
        {/* Image du referee */}
        <img src={image} alt={fullName} className="h-16 w-16 rounded-full border-2 border-orange-500 shadow-md" />

        {/* Nom et type */}
        <div className="text-white">
          <h2 className="text-xl font-bold">{fullName}</h2>
        </div>
      </div>

      {/* Détails de l'arbitre */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2 text-white text-sm">
          <p className="text-orange-500 font-semibold">{type_referee}</p>
        <p><span className="font-semibold">Âge:</span> {year} ans</p>
        <p><span className="font-semibold">Année d'expérience:</span> {experience} ans</p>
        <p><span className="font-semibold">Certification:</span> {certification}</p>
        <p><span className="font-semibold">Niveau d'arbitrage:</span> {level}</p>
        <p><span className="font-semibold">Langue Parlée:</span> {language}</p>
      </div>
    </div>
  );
};

export default RefereeCard;
