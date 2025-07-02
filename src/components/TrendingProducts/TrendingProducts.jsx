import React, { useState } from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import ProductCard from '../../ui-components/ProductCard/ProductCard';
import { productsData } from '../DataFront';

const TrendingProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Variable de produits visibles par taille d'écran
  const visibleProducts = {
    mobile: 2,  // 1 produit visible sur mobile
    tablet: 4,  // 3 produits visibles sur tablette
    pc: 5,      // 5 produits visibles sur PC
  };

  // Détecte la taille de l'écran pour ajuster le nombre de produits visibles
  const getVisibleProductCount = () => {
    if (window.innerWidth >= 1024) return visibleProducts.pc;
    if (window.innerWidth >= 768) return visibleProducts.tablet;
    return visibleProducts.mobile;
  };

  // Nombre de produits visibles basé sur la taille de l'écran
  const numVisible = getVisibleProductCount();

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + numVisible >= productsData.length ? 0 : prevIndex + numVisible
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex - numVisible < 0 ? productsData.length - numVisible : prevIndex - numVisible
    );
  };

  // Afficher uniquement les produits visibles
  const displayedProducts = productsData.slice(currentIndex, currentIndex + numVisible);

  return (
    <div className="w-full px-8 py-16"
        style={{
            background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`
        }}
    >
      <div className="flex justify-between items-center mb-12 pb-8 border-b-2 border-white-500">
        <h2 className="text-2xl font-semibold text-white lg:text-3xl">Produits en vogue</h2>
        <div className="flex gap-2">
          <button 
            onClick={prevSlide}
            className="p-2 bg-white"
          >
            <MdChevronLeft className="w-4 h-4 text-[#FF4500]" />
          </button>
          <button 
            onClick={nextSlide}
            className="p-2 bg-white"
          >
            <MdChevronRight className="w-4 h-4 text-[#FF4500]" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex  gap-2 overflow-x-auto">
          {displayedProducts.map((product) => (
            <div key={product.id} className="w-full w-1/1 sm:w-1/4 md:w-1/4 lg:w-1/5">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingProducts;
