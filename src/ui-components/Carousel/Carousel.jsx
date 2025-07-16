import React, { useState, useEffect } from "react";

const Carousel = ({ images = [], interval = 3000, className = "h-screen" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(intervalId);
  }, [images, interval]);

  if (images.length === 0) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-800 text-white ${className}`}
      >
        Aucune image à afficher
      </div>
    );
  }

  return (
    <div className={`relative w-full ${className}`}>
      <img
        src={images[currentIndex]}
        alt={`Carrousel ${currentIndex + 1}`}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-70 z-10" />
    </div>
  );
};

export default Carousel;
