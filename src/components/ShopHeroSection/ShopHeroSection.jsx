import React from 'react';
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text';
import heroShop from '../../assets/heroShop.svg';
import SideBar from '../../ui-components/SideBar';
import { categoriesData } from '../../components/DataFront';

const ShopHeroSection = ({ onCategorySelect, selectedCategory }) => {
  const { title, categories } = categoriesData;

  return (
    <div 
      className="flex flex-col lg:flex-row justify-start w-full px-2 lg:px-8"
      style={{
        background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`
      }}
    >
      {/* SideBar */}
      <div className="w-full lg:w-1/4">
        <SideBar 
          title={title} 
          Categories={categories} 
          onCategorySelect={onCategorySelect}
          selectedCategory={selectedCategory}
        />
      </div>

      {/* ShopHero */}
      <div className="relative w-full h-[440px] lg:w-3/4">
        {/* Background Image */}
        <div className="absolute inset-0 bg-black/70 bg-cover bg-center">
          <img 
            src={heroShop} 
            alt="Hero Shop"
            className="absolute inset-0 object-cover w-full h-full"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center pl-4 md:left-24">
          {/* Text Content */}
          <Carousel_text 
            subtitle="Procurez-vous des"
            title="PRODUITS DÉRIVÉS POUR LES FANS"
            content="Découvrez notre sélection d'équipements de sport de haute qualité pour améliorer vos performances et atteindre vos objectifs."
            buttonText="VOIR LES ARTICLES"
            subtitleClass="text-[#FF4500] font-medium text-xl mb-1"
            titleClass="text-white text-4xl font-bold mb-1 w-[300px] md:text-5xl md:w-[350px] lg:text-7xl lg:w-[700px]"
            contentClass="text-white font-normal text-sm mb-8 md:w-[400px]"
            buttonClass="bg-[#FF4500] text-white px-8 py-3 text-xl font-semibold"
          />
        </div>
      </div>
    </div>
  );
};

export default ShopHeroSection;
