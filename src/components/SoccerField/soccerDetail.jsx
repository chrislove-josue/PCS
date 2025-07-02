import React from "react";

const SoccerDetail = ({ soccer }) => {
  if (!soccer) return <p className="text-white">Aucun stade sélectionné.</p>;

  const { name, type, address, image, description } = soccer;

  return (
    <div className="border border-gray-300 rounded-lg text-white mx-auto p-6 container">
      <div className="text-left text-gray-300">
        <p className="text-xl uppercase font-bold">{name}</p>
        <p className="text-lg my-2">{type}</p>
        <p className="text-sm">{address}</p>
      </div>

      <div className="my-4 space-y-1">
        <h2 className="text-[#FF4500] title  font-bold text-4xl">INFORMATIONS</h2>
        <p className="border-t-2 border mt-0.5 border-[#FF4500] w-40"></p>
      </div>

      <div className="w-full mt-4 overflow-hidden rounded-lg">
        <img src={image} alt={name} className="w-full h-64 object-cover" />
      </div>

      <div className="mt-4">
        <p className="text-lg font-semibold">Description</p>
        <p className="text-gray-300 text-sm mt-2">{description}</p>
      </div>
    </div>
  );
};

export default SoccerDetail;
