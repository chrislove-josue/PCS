import React from "react";



const PlayerCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
      {data.map((player) => (
        <div
          key={player.id}
          className="bg-gray-800 text-white rounded-2xl shadow-lg overflow-hidden border border-orange-500"
        >
          <div className="relative">
            <img
              src={player.image}
              alt={player.name}
              className="w-full h-48 object-cover"
            />
          </div>
          <div className="p-4">
            <h2 className="text-2xl font-bold">{player.name}</h2>
            <p className="text-orange-400">{player.role}</p>
            <p className="text-xl font-semibold text-red-500">{player.value}</p>
            <p className="mt-2 text-sm text-gray-300">{player.description}</p>
            <div className="mt-4 flex justify-between">
              <button className="bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-600">
                Voir plus
              </button>
              <button className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-500">
                Négocier
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlayerCard;
