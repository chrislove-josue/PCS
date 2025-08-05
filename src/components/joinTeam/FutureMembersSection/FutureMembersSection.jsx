import React from 'react';
import FutureMemberCard from './FutureMemberCard';

const FutureMembersSection = () => {
  return (
    <div 
      className="flex flex-col bg-gradient-to-b from-[#2e2e2e] to-[#1e1e1e] p-12 shadow-lg w-full bg-[url('/assets/Ellipse 2.svg')] bg-no-repeat bg-cover bg-center"
    >
      <div className="w-full max-w-6xl mx-auto  px-4">
        
        <div className="flex items-center mb-4">
          <div className="w-2 h-10 bg-[#FF4500] mr-4"></div> 
          <h1 className="text-white text-4xl font-bold">Pour Les Futures Membres Du Réseau</h1>
        </div>

        <h2 className="text-gray-300 text-lg mb-8">
          Rejoignez Notre Réseau Dynamique Et Bénéficiez :
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto  px-4">
        <FutureMemberCard text="Une Plateforme Innovante pour organiser et gérer des compétitions sportives." />
        <FutureMemberCard text="Un Support Complet et des outils performants pour réussir dans votre rôle." />
        <FutureMemberCard text="Des Opportunités de Réseautage et de collaboration avec des professionnels du sport." />
      </div>

      <div className="mt-8 w-full max-w-6xl mx-auto flex justify-end">
        <button className="bg-[#FF4500] text-white px-6 py-2 shadow-lg hover:bg-[#e03b00]">
          VOIR PLUS
        </button>
      </div>
    </div>
  );
};

export default FutureMembersSection;
