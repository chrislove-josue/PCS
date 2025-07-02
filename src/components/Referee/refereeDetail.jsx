import React from "react";
import Button from "../../ui-components/Button/Button";

const RefereeDetail = ({ referee }) => {
  if (!referee) return <p className="text-white">Aucun arbitre  sélectionné.</p>;
  const { nationality, fullName, type_referee, profile, description } = referee;

  return (
    <div className="flex flex-col items-start p-6 border border-gray-300 container mx-auto">
      {/* Texte aligné à gauche */}
      <div className="text-left mb-4">
        <p className="text-xl text-white font-bold">{fullName}</p>
        <p className="text-lg my-2 text-custom-orange">{type_referee}</p>
        <p className="text-sm text-gray-200">Origine: {nationality}</p>
      </div>
      <div className="my-3 flex start">
            <Button
              text="Choisir cet Arbitre"
              backgroundColor="bg-[#FF4500]"
              textColor="text-gray-300"
              padding="p-3"
            />
          </div>
      {/* Section d'image et description */}
      <div className=" overflow-hidden w-full my-4">
        <img src={profile} alt={fullName} className="w-full h-64 object-cover" />
        
        <div className="mt-6">
          <p className="text-gray-100 leading-tight mb-4">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default RefereeDetail;
