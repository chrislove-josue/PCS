import React from 'react';
import Card from './Card';

const InvestorsPartnersSection = () => {
  return (
    <div className="p-12 bg-[#f5f5f5] rounded-lg shadow-lg w-full">

      <div className="flex items-center w-full max-w-6xl px-6 mx-auto mb-8">
        <div className="w-2 h-10 bg-[#FF4500] mr-4"></div>
        <h2 className="text-3xl font-bold text-black">
          Investisseurs Et Partenaires
        </h2>
      </div>

      {/* Section  */}
      <div className="flex flex-col items-stretch justify-between w-full max-w-6xl gap-10 px-4 mx-auto md:flex-row">

        {/* Cartes */}
        <div className="flex flex-col space-y-6 md:w-[55%] subtitle font-serif">
          <div className="w-full max-w-6xl mx-auto mb-8">
            <p className="text-sm text-black/70">
              Intéressé par un investissement lucratif dans le sport ? Premier Class Soccer vous propose :
            </p>
          </div>
          <Card title="Une Part des Bénéfices générés par les compétitions et les transactions." />
          <Card title="Des Commissions sur les Ventes et Rentes de Joueurs avec une prise en charge financière minimale." />
          <Card title="La Possibilité de Collaborer avec un Réseau en pleine expansion et de participer à la croissance du projet." />
        </div>

        {/* Image */}
        <div className="md:w-[40%] flex justify-center items-center rounded-lg overflow-hidden shadow-md">
          <img
            src="/assets/images/public/inverst.png"
            alt="Investisseurs et partenaires"
            className="object-cover w-full h-full rounded-lg"
          />
        </div>

      </div>

    </div>
  );
};

export default InvestorsPartnersSection;