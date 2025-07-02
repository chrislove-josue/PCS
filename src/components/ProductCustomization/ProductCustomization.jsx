import React from 'react';
import Button from '../../ui-components/Button/Button';
import heroShop from '../../assets/heroShop.svg'

const ProductCustomization = () => {
  const cards = [
    {
      title: "PERSONNALISEZ LES ARTICLES CHOISIS",
      buttonText: "EN SAVOIR PLUS MAINTENANT",
      image: heroShop
    },
    {
      title: "PRODUITS DÉRIVÉS POUR LES FANS",
      buttonText: "EN SAVOIR PLUS MAINTENANT",
      image: heroShop
    }
  ];

  return (
    <div 
      className="flex flex-col md:flex-row gap-6 p-8 bg-white"
      style={{
        background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          className={`relative overflow-hidden group cursor-pointer h-64 ${
            index === 0 ? 'w-full md:w-3/5' : 'w-full md:w-2/5'
          }`}
        >
          {/* Image with overlay */}
          <div className="absolute inset-0">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50" />
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col justify-center px-10 md:px-6">
            <h2 className="text-white text-2xl font-bold mb-6 text-left md:w-64 lg:w-96 lg:text-4xl lg:w-96">
              {card.title}
            </h2>
            <div className="text-left w-64">
              <Button
                text="ACHETER MAINTENANT"
                backgroundColor="bg-[#FF4500]"
                textColor="text-white"
                padding="px-8 py-2"
                width="w-50"
                fontSize="text-sm"
                borderRadius="rounded"
                className=""
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCustomization;



