import React, { useState } from 'react';
import ShopHeroSection from '../ShopHeroSection/ShopHeroSection';
import ProductList from '../ProductsList/ProductList';
import ProductDetailInline from '../ProductDetail/ProductDetailInline';

const ShopPage = () => {
  const [showProductList, setShowProductList] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); // 👈

  const handleShowProducts = () => {
    setShowProductList(true);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setShowProductList(true);
    setSelectedProduct(null); // reset produit sélectionné
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product); // 👈 on affiche les détails
  };

  const handleBackToList = () => {
    setSelectedProduct(null); // 👈 on revient à la liste
  };

  return (
    <div>
      {selectedProduct ? (
        <ProductDetailInline product={selectedProduct} onBack={handleBackToList} />
      ) : showProductList ? (
        <ProductList 
          category={selectedCategory} 
          onProductClick={handleProductClick} // 👈 on transmet
        />
      ) : (
        <ShopHeroSection 
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
          onButtonClick={handleShowProducts}
        />
      )}
    </div>
  );
};

export default ShopPage;
