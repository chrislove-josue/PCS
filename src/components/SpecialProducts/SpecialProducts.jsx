import React, { useState, useCallback, useEffect } from 'react';
import ProfessionalGameEquipment from '../ProfessionalGameEquipment/ProfessionalGameEquipment';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import { productsData } from '../DataFront';
import ProductCard from '../../ui-components/ProductCard/ProductCard';

const SpecialProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isAnimating, setIsAnimating] = useState(false);

  // Mise à jour du nombre de produits visibles en fonction de la taille d'écran
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(4);
      else if (window.innerWidth >= 768) setVisibleCount(3);
      else setVisibleCount(2);
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? productsData.length - visibleCount : prevIndex - 1
    );
    setTimeout(() => setIsAnimating(false), 300);
  }, [visibleCount, isAnimating]);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === productsData.length - visibleCount ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAnimating(false), 300);
  }, [visibleCount, isAnimating]);

  return (
    <div className="lg:w-full lg:flex md:flex px-8 py-16 justify-between bg-[linear-gradient(90deg,#FF4500_-90%,#000000_40%,#000000_100%)] "
      
    >
      <div className="w-full md:w-1/4 h-full lg:w-1/4">
        <ProfessionalGameEquipment />
      </div>

      <div className="flex flex-col lg:w-3/4 md:w-[430px]">
        <div className="mb-12 pb-8 border-b-2 border-white-500 flex justify-between">
          <h2 className="text-2xl font-semibold text-white lg:text-3xl">Produit Spéciaux</h2>
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              disabled={currentIndex === 0 || isAnimating}
              className={`p-2 transition-colors duration-200 ${
                currentIndex === 0 ? 'bg-gray-300' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <MdChevronLeft className="w-4 h-4 text-orange-600" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentIndex === productsData.length - visibleCount || isAnimating}
              className={`p-2 transition-colors duration-200 ${
                currentIndex === productsData.length - visibleCount 
                  ? 'bg-gray-300' 
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <MdChevronRight className="w-4 h-4 text-orange-600" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div 
            className="flex gap-2 transition-transform duration-700 ease-in-out"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
              width: `${(productsData.length / visibleCount) * 100}%`
            }}
          >
            {productsData.map((product) => (
              <div 
                key={product.id} 
                className={`flex-shrink-0`}
                style={{ width: `${100 / productsData.length}%` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialProducts;