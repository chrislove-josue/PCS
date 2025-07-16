import React, { useState, useEffect } from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import ProductCard from '../../ui-components/ProductCard/ProductCard';
import { productsData, categoriesData } from '../DataFront';

const TrendingProducts = ({ categoryFilter }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Filtrer les produits selon la catégorie sélectionnée
  const filteredProducts = categoryFilter
    ? productsData.filter(product => product.categoryId === categoryFilter)
    : productsData;

  // Mise à jour de la largeur de fenêtre
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Nombre de produits visibles selon la taille de l'écran
  const getVisibleProductCount = () => {
    if (windowWidth >= 1024) return 5;  // PC
    if (windowWidth >= 768) return 4;   // Tablette
    return 2;                           // Mobile
  };

  const numVisible = getVisibleProductCount();

  // Navigation dans le carrousel
  const nextSlide = () => {
    setCurrentIndex(prev => 
      prev + numVisible >= filteredProducts.length ? 0 : prev + numVisible
    );
  };

  const prevSlide = () => {
    setCurrentIndex(prev => 
      prev - numVisible < 0 ? filteredProducts.length - numVisible : prev - numVisible
    );
  };

  // Produits à afficher
  const displayedProducts = filteredProducts.slice(
    currentIndex, 
    currentIndex + numVisible
  );

  // Réinitialiser l'index si les produits filtrés changent
  useEffect(() => {
    setCurrentIndex(0);
  }, [categoryFilter, filteredProducts.length]);

  // Fonction pour obtenir le nom de la catégorie
  const getCategoryName = (categoryId) => {
    const category = categoriesData.categories.find(c => c.id === categoryId);
    return category ? category.title : '';
  };

  return (
    <div 
      className="w-full px-8 py-16"
      style={{
        background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`
      }}
    >
      <div className="flex justify-between items-center mb-12 pb-8 border-b-2 border-white-500">
        <h2 className="text-2xl font-semibold text-white lg:text-3xl">
          {categoryFilter 
            ? `Produits en vogue - ${getCategoryName(categoryFilter)}`
            : 'Produits en vogue'}
        </h2>
        {filteredProducts.length > numVisible && (
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              className="p-2 bg-white rounded hover:bg-gray-200 transition"
            >
              <MdChevronLeft className="w-4 h-4 text-[#FF4500]" />
            </button>
            <button 
              onClick={nextSlide}
              className="p-2 bg-white rounded hover:bg-gray-200 transition"
            >
              <MdChevronRight className="w-4 h-4 text-[#FF4500]" />
            </button>
          </div>
        )}
      </div>

      <div className="relative overflow-hidden">
        {filteredProducts.length === 0 ? (
          <p className="text-white text-center py-8">
            Aucun produit disponible dans cette catégorie
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {displayedProducts.map((product) => (
              <div 
                key={product.id} 
                className="flex flex-col h-full"
              >
                <ProductCard product={product} className="h-full" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrendingProducts;