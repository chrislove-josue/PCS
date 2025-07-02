import React from "react";

const TournamentDetail = ({ tournament }) => {
   if (!tournament) return <p className="text-white">Aucun arbitre  sélectionné.</p>;
  const { name, announce, image, description } = tournament;

  return (
    <div className="border border-gray-300 rounded-lg text-white mx-auto p-6 container">
      <div className="text-left">
        <p className="text-xl font-bold">{name}</p>
        <p className="text-lg my-2 text-custom-orange">{announce}</p>
      </div>

      <div className="my-4 space-y-1">
        <h2 className="text-[#FF4500] title font-bold text-4xl">INFORMATIONS</h2>
        <p className="border-t-2 border mt-0.5 border-[#FF4500] w-40"></p>
      </div>

      <div className="w-full mt-4 overflow-hidden rounded-lg">
        <img src={image} alt={name} className="w-full h-72 object-cover" />
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </div>
  );
};

export default TournamentDetail;
