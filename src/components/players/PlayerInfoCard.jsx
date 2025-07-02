import React from 'react';

const PlayerInfoCard = () => {
  return (
    <div className="bg-[#D9D9D942] bg-opacity-60 p-4 rounded-lg shadow-lg max-w-lg mx-auto overflow-hidden">
     
      <div className="bg-[#D9D9D942] p-4 rounded-t-lg w-full text-center">
        <h3 className="text-xl font-bold">Données Personnelles</h3>
      </div>

      
      <div className="grid grid-cols-2 gap-y-2 p-4 w-full">
        {[
          { label: "Pays de Naissance:", value: "France" },
          { label: "Pied Fort:", value: "Pied Droit" },
          { label: "Continent de Naissance:", value: "Europe" },
          { label: "Origine:", value: "Africaine" }
        ].map((item, index) => (
          <React.Fragment key={index}>
            <p className="text-sm font-semibold text-left">{item.label}</p>
            <p className="text-lg text-right">{item.value}</p>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default PlayerInfoCard;
