import React from 'react';
import HeroSection from './Herosection';
import Carousel from '../../../ui-components/Carousel/Carousel';
// import FormComponent from './FormComponent';

function Franchise_List({ onSelect }) {
  const franchises = Array(6).fill({
    title: 'FOOTBALL FRANCHISE',
    region: "Région De L'île De France",
    teams: 22,
    date: 'Novembre 2024',
    tournament: 'Tournoi Régionale',
    owner: 'Youngteam Group',
    logo: '/assets/images/public/icone_franchise_list.png',
    location: 'Île de France - France',
  });

  return (
    <section className="">
      <section className="bg-black ext-white ">

      <div className="relative w-full bg-black">
  {/* Carousel arrière-plan */}
  <div className="absolute inset-0 z-0 h-full">
    <Carousel />
  </div>

  {/* Contenu au-dessus, prend autant de place que nécessaire */}
  <div className="relative z-10 max-w-6xl px-4 mx-auto">
    <HeroSection />
  </div>
</div>



        {/* Franchises Grid */}
      <div className='py-6'>
      <div className="grid grid-cols-1 gap-6 px-4 py-12 mx-auto max-w-7xl sm:grid-cols-2 lg:grid-cols-3">
          {franchises.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#1c1c1c] border border-orange-500 rounded-xl shadow-md text-white p-5"
            >
              <div className="flex items-center mb-4 space-x-4">
                <img src={item.logo} alt="Logo" className="object-contain w-12 h-12" />
                <div className="space-y-1">
                  <h2 className="text-lg font-bold">{item.title}</h2>
                  <p className="text-xs text-orange-400">{item.region}</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-neutral-300">
                <div className="flex justify-between">
                  <p>
                    <span className="font-semibold text-orange-500">Nombre D’équipes:</span>{' '}
                    {item.teams}
                  </p>
                  <p>
                    <span className="font-semibold text-orange-500">Création:</span>{' '}
                    {item.date}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p>
                    <span className="font-semibold text-orange-500">Tournoi:</span>{' '}
                    {item.tournament}
                  </p>
                  <p>
                    <span className="font-semibold text-orange-500">Propriétaire:</span>{' '}
                    {item.owner}
                  </p>
                </div>
              </div>

              <div className="flex justify-start mt-4 space-x-3">
                <button
                  onClick={() => onSelect(item)}
                  className="bg-white text-black text-xs font-medium px-4 py-1.5 rounded hover:bg-gray-200 transition"
                >
                  Voir détails
                </button>
                <button className="bg-orange-500 text-white text-xs font-medium px-4 py-1.5 rounded hover:bg-orange-600 transition">
                  Rejoindre
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      </section>
    </section>
  );
}

export default Franchise_List;
