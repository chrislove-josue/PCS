// src/Shop.js
import React, { Fragment } from 'react';
import Layout from '../layouts/LayoutComponent';
import ShopHeroSection from '../components/ShopHeroSection/ShopHeroSection';
import LimitedTimeOfferBanner from '../components/LimitedTimeOfferBanner/LimitedTimeOfferBanner';
import ProductCustomization from '../components/ProductCustomization/ProductCustomization';
import TrendingProducts from '../components/TrendingProducts/TrendingProducts';
import SpecialProducts from '../components/SpecialProducts/SpecialProducts';


const Shop = () => {
  return (
    <Fragment>
    <Layout>
        <ShopHeroSection/>
        <TrendingProducts/>
        <LimitedTimeOfferBanner/>
        <ProductCustomization/>
        <SpecialProducts/>
    </Layout>
    </Fragment>
  );
};

export default Shop;
