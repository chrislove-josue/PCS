import React from 'react';
import { MoreVertical } from 'lucide-react';

const PlayerCard = ({ player }) => {
  const {
    firstName,
    lastName,
    nationality,
    price,
    description,
    image  // L'image venant de l'API
  } = player;

  return (
    <div className="relative bg-black rounded order-2 border-orange-600 overflow-hidden w-72">
      {/* Image du joueur */}
      <div className="relative h-64">
        <img 
          src={image} 
          alt={`${firstName} ${lastName}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "/api/placeholder/400/320"; // Image par défaut en cas d'erreur
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>
      
      {/* Menu */}
      <div className="absolute top-0 right-0 p-2">
        <button 
          className="text-white hover:bg-white/10 rounded-full p-1 transition-colors"
          aria-label="Plus d'options"
        >
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Informations du joueur */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h2 className="text-xl font-bold mb-1">
          {`${firstName} ${lastName}`.toUpperCase()}
        </h2>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-orange-500 text-sm">
            Joueur {nationality}
          </span>
          <span className="text-orange text-sm">
            {price}
          </span>
        </div>
        
        <p className="text-sm text-white mb-3 line-clamp-2">
          {description}
        </p>
        
        {/* Boutons d'action */}
        <div className="flex gap-2">
          <button className="bg-white/20 hover:bg-white/30 px-4 py-1 rounded transition-colors text-black">
            Voir détails
          </button>
          <button className="bg-orange-600 hover:bg-orange-700 px-4 py-1 rounded transition-colors text-white">
            Faire une offre
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
