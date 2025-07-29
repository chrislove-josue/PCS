import React from 'react';
import ProductHero from './ProductHero';

function ProductList({ onProductClick }) {
  return (
    <div>
      <ProductHero onProductClick={onProductClick} /> {/* 👈 Ajout de la prop */}
    </div>
  );
}

export default ProductList;
