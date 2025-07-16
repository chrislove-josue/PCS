// src/Shop.js
import React, { Fragment, useState } from 'react';
import Layout from '../layouts/LayoutComponent';
import ShopHeroSection from '../components/ShopHeroSection/ShopHeroSection';
import LimitedTimeOfferBanner from '../components/LimitedTimeOfferBanner/LimitedTimeOfferBanner';
import ProductCustomization from '../components/ProductCustomization/ProductCustomization';
import TrendingProducts from '../components/TrendingProducts/TrendingProducts';
import SpecialProducts from '../components/SpecialProducts/SpecialProducts';

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  return (
    <Fragment>
      <Layout>
        <ShopHeroSection 
        onCategorySelect={handleCategorySelect} 
        selectedCategory={selectedCategory} 
      />
        <TrendingProducts
        categoryFilter={selectedCategory}
      />
        <LimitedTimeOfferBanner
        categoryFilter={selectedCategory}  
      />
        <ProductCustomization 
        categoryFilter={selectedCategory}
      />
        <SpecialProducts 
        categoryFilter={selectedCategory}
      />
      </Layout>
    </Fragment>
  );
};

export default Shop;