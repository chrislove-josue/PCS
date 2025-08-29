import React from 'react';
import Card from '../../ui-components/Card/Card';
import view from '../../assets/view.png';
import flask from '../../assets/flask.png';
import target from '../../assets/target.png';
import Title from '../../ui-components/Title/Title';
import Button from '../../ui-components/Button/Button';
// import Carousel from '../../ui-components/Carousel/Carousel';

const AccueilConcept = () => {
  const cards = [
    {
      id: 1,
      icon: flask,
      title: "Mission",
      description: "Notre mission est de révéler les talents cachés et de fournir aux joueurs amateurs les moyens de se développer.."
    },
    {
      id: 2,
      icon: target,
      title: "Objectif",
      description: "Notre mission est de révéler les talents cachés et de fournir aux joueurs amateurs les moyens de se développer.."
    },
    {
      id: 3,
      icon: view,
      title: "Vision",
      description: "Notre mission est de révéler les talents cachés et de fournir aux joueurs amateurs les moyens de se développer.."
    }
  ];

  return (
    <div className="bg-[#3D3D3D] px-4 lg:px-10 h-auto  w-full">
      {/* <Carousel /> */}
      <div className="mx-auto max-w-9xl sm:px-6 md:px-16 lg:px-24 ">
        {/* En-tête avec le composant Title */}
        <div className="py-12">
          <Title
          className='md:first-line:text-[30px] font-semibold title'
            children="Concept de premier class soccer"
          />
          <p className="pt-4 text-2xl md:text-[38px] font-medium text-white title max-w-7xl">
            WHERE STRATEGY MEETS DIGITAL. YOUR SUCCESS STORY BEGINS WITH DIGIMAX.
          </p>
        </div>

        {/* Cartes */}
        <div className="flex grid justify-start grid-cols-1 gap-12 mb-8 md:grid-cols-3 ">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-lg"
              style={{ boxShadow: '0 2px 5px #FF4500' }} // Ombre orange
            >
              <Card
                icon={card.icon}
                title={card.title}
                description={card.description}
              />
            </div>
          ))}
        </div>

        {/* Bouton */}
        <div className="flex justify-end mb-12">
          <Button
            backgroundColor="bg-[#FF4500]"
            textColor="text-white"
            text="VOIR PLUS"
            padding="px-8 py-2"
            width="w-40"
            fontSize="text-sm"
            borderRadius="rounded"
            className=""
          />
        </div>

        <div className="">
          <Title
            children="Résultats Récents"
          />
        </div>
      </div>
    </div>
  );
};

export default AccueilConcept;