import React from "react";
import Button from "../../ui-components/Button/Button";

const SoccerCard = ({ stadium, onSelect, isSelected }) => {
  const { name, address, dimensions, capacity, year, image } = stadium;

  return (
    <div
      className={`border rounded-lg overflow-hidden mx-auto shadow-lg bg-black cursor-pointer 
      ${isSelected ? "border-orange-500" : "border-gray-600"}`}
      onClick={onSelect}
    >
      <div className="p-4">
        <div className="text-white grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          <div className="text-sm">
            <p className="font-bold text-lg">{name}</p>
            <p className="font-bold my-2 text-custom-orange">{address}</p>
            <p>Capacité: {capacity} places</p>
            <p className="my-2">Dimensions: {dimensions}</p>
            <p>Année de construction: {year}</p>
            <div className="my-3 flex justify-end">
              <Button
                text="Réserver"
                backgroundColor="bg-white"
                textColor="text-gray-700"
                padding="p-2"
              />
            </div>
          </div>
          <div className="h-full">
            <img src={image} alt={name} className="rounded-lg w-full h-40 object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoccerCard;
