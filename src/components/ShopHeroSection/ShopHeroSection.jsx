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

          <div className="absolute inset-0 flex items-center pl-4 md:left-6">
            <Carousel_text
              subtitle="Procurez-vous des"
              title="PRODUITS DÉRIVÉS POUR LES FANS"
              content="Découvrez notre subtitle sélection d'équipements de sport de haute qualité pour améliorer vos performances et atteindre vos objectifs."
              buttonText="VOIR LES ARTICLES"
              onButtonClick={onButtonClick}
              subtitleClass="text-[#FF4500] title font-medium text-2xl mb-1"
              titleClass="text-white text-4xl title font-bold mb-1 w-[300px] text-left md:text-6xl md:w-[350px] lg:text-8xl lg:w-[600px]"
              contentClass="text-white subtitle mb-8 md:w-[550px]"
              buttonClass="bg-[#FF4500] title text-white px-6 py-3 text-xl font-semibold"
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
