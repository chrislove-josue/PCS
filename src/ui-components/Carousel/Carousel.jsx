import React, { useState, useEffect } from 'react';
import carosel1 from '../../assets/carosel1.jpg';
import carosel2 from '../../assets/carosel2.jpg';

const Carousel = ({ className = "h-screen" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [carosel1, carosel2];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      {/* Image active */}
      <img 
        src={images[currentIndex]} 
        alt={`Carrousel ${currentIndex + 1}`} 
        className="w-full h-full object-cover" 
      />

      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black bg-opacity-70 z-10" />
    </div>
  );
};

export default Carousel;
