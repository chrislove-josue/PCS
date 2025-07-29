import React from 'react'; // ✅ Pas besoin de useState ici
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text';
import heroShop from '../../assets/heroShop.svg';
import SideBar from '../../ui-components/SideBar';
import { categoriesData } from '../DataFront';
import TrendingProducts from '../TrendingProducts/TrendingProducts';
import LimitedTimeOfferBanner from '../LimitedTimeOfferBanner/LimitedTimeOfferBanner';
import ProductCustomization from '../ProductCustomization/ProductCustomization';
import SpecialProducts from '../SpecialProducts/SpecialProducts';

const ShopHeroSection = ({ onCategorySelect, selectedCategory, onButtonClick }) => {
  const { title, categories } = categoriesData;

  return (
   <section    style={{
    background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`,
  }}>
     <section className='mx-auto max-w-6xl'  >
      <div
        className="flex flex-col md:flex-row justify-start w-full px-2  lg:px-8"
       
      >
        <div className="w-full md:w-1/4">
          <SideBar
            title={title}
            Categories={categories}
            onCategorySelect={onCategorySelect}
            selectedCategory={selectedCategory}
          />
        </div>

        <div className="relative w-full h-[440px] md:w-3/4">
          <div className="absolute inset-0 bg-black/70 bg-cover bg-center">
            <img
              src={heroShop}
              alt="Hero Shop"
              className="absolute inset-0 object-cover w-full h-full"
            />
          </div>

          <div className="absolute inset-0 flex items-center pl-4 md:left-24">
            <Carousel_text
              subtitle="Procurez-vous des"
              title="PRODUITS DÉRIVÉS POUR LES FANS"
              content="Découvrez notre sélection d'équipements de sport de haute qualité pour améliorer vos performances et atteindre vos objectifs."
              buttonText="VOIR LES ARTICLES"
              onButtonClick={onButtonClick}
              subtitleClass="text-[#FF4500] font-medium text-xl mb-1"
              titleClass="text-white text-4xl font-bold mb-1 w-[300px] md:text-5xl md:w-[350px] lg:text-7xl lg:w-[700px]"
              contentClass="text-white font-normal text-sm mb-8 md:w-[400px]"
              buttonClass="bg-[#FF4500] text-white px-8 py-3 text-xl font-semibold"
            />
          </div>
        </div>
      </div>

      <TrendingProducts categoryFilter={selectedCategory} />
      <LimitedTimeOfferBanner categoryFilter={selectedCategory} />
      <ProductCustomization categoryFilter={selectedCategory} />
      <SpecialProducts categoryFilter={selectedCategory} />
    </section>
   </section>
  );
};

export default ShopHeroSection;
