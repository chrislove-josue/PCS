import React, { useState, useEffect, useCallback } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../ui-components/ProductCard/ProductCard";
import { productsData } from "../DataFront";

const slugify = (text) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, "-");

const TrendingProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  // Responsive behavior
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(5);
      else if (window.innerWidth >= 768) setVisibleCount(4);
      else setVisibleCount(2);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // Slide functions
  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) =>
      prevIndex >= productsData.length - visibleCount ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAnimating(false), 300);
  }, [isAnimating, visibleCount]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? productsData.length - visibleCount : prevIndex - 1
    );
    setTimeout(() => setIsAnimating(false), 300);
  }, [isAnimating, visibleCount]);

  // AutoPlay every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 10000); // 10 seconds

    return () => clearInterval(interval); // Clean up on unmount
  }, [nextSlide]);

  const handleProductClick = (productName) => {
    const slug = slugify(productName);
    navigate(`/products/${slug}`);
  };

  return (
    <div
      className="w-full px-8 py-16 overflow-hidden"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-12 pb-8 border-b-4 border-white/90">
        <h2 className="text-2xl font-semibold text-white lg:text-3xl">
          Produits en vogue
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className={`p-2 shadow ${
              isAnimating ? "bg-gray-300" : "bg-white"
            }`}
          >
            <MdChevronLeft className="w-4 h-4 text-orange-600" />
          </button>
          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className={`p-2 shadow ${
              isAnimating ? "bg-gray-300" : "bg-white"
            }`}
          >
            <MdChevronRight className="w-4 h-4 text-orange-600" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-4"
          style={{
            transform: `translateX(-${(100 / visibleCount) * currentIndex}%)`,
            width: `${(productsData.length * 100) / visibleCount}%`,
          }}
        >
          {productsData.map((product) => (
            <div
              key={product.id}
              className="w-full"
              style={{ width: `${100 / productsData.length}%` }}
              onClick={() => handleProductClick(product.name)}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingProducts;
