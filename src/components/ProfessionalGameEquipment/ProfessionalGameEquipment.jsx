import React from 'react';
import Button from '../../ui-components/Button/Button';

const ProfessionalGameEquipment = () => {
  return (
    <div className="bg-black shadow-md flex flex-col w-74 sm:w-64 lg:w-64 p-4 mx-auto my-8 md:mx-0 md:w-64">
        <div className="text-white">
          <h2 className="text-3xl font-bold my-8 text-center sm:text-left">Équipement pour le jeu professionnel</h2>
        </div>
        <p className="text-white text-base font-normal leading-relaxed mb-10 text-center sm:text-left">
          Équipement pour le jeu professionnel
          Vendez vos objets Dota pour de l'argent RÉEL que vous méritez le meilleur et ne pouvez pas encaisser.
        </p>
        <div className="mb-2 flex justify-center">
              <Button
                text="ACHETER MAINTENANT"
                backgroundColor="bg-[#FF4500]"
                textColor="text-white"
                padding="px-6 py-2"
                width=""
                fontSize="text-sm"
                borderRadius="rounded"
                className=""
              />
            </div>
    </div>
  );
};

export default ProfessionalGameEquipment;
