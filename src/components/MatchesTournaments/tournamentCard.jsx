import React from "react";
import Button from "../../ui-components/Button/Button";

const TournamentCard = ({ tournament, onSelect, isSelected }) => {
  const { name, announce, details, image } = tournament;

  return (
    <div
      className={`border rounded-lg overflow-hidden shadow-lg bg-black cursor-pointer 
      ${isSelected ? "border-orange-500" : "border-gray-200"}`}
      onClick={onSelect}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Texte à gauche */}
        <div className="text-white flex flex-col justify-between h-full p-4">
          <div>
            <p className="font-bold text-lg">{name}</p>
            <p className="font-bold my-2 text-custom-orange">{announce}</p>
            <p>{details}</p>
          </div>
          <div className="my-3 flex justify-end">
            <Button
              text="Participer"
              backgroundColor="bg-white"
              textColor="text-black"
              padding="p-2"
            />
          </div>
        </div>

        {/* Image à droite */}
        <div className="h-full">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default TournamentCard;
