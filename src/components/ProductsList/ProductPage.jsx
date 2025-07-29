import React, { useState } from 'react';
import ProductHero from './ProductHero';

const ProductPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategorySelect = (categoryId) => {
    // Si on reclique sur la même catégorie, on réinitialise le filtre
    setSelectedCategory(prev => prev === categoryId ? null : categoryId);
  };

  return (
    <div>
      <ProductHero 
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />
    </div>
  );
};

export default ProductPage;
