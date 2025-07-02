import React, { useState, useEffect } from 'react';
import carosel1 from '../../assets/carosel1.jpg';
import carosel2 from '../../assets/carosel2.jpg';

const Carousel = () => {
  // État pour l'index de l'image courante
  const [currentIndex, setCurrentIndex] = useState(0);

  // Tableau des images
  const images = [carosel1, carosel2];

  // Fonction pour passer à l'image suivante
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Utilisation de useEffect pour faire défiler les images automatiquement toutes les 3 secondes
  useEffect(() => {
    const intervalId = setInterval(nextSlide, 3000); // Change d'image toutes les 3 secondes
    return () => clearInterval(intervalId); // Nettoyage lors du démontage du composant
  }, []);

  return (
    <div className="relative w-full h-screen">
      {/* Superposition sombre sur l'image */}
      <div className="absolute inset-0 bg-black bg-opacity-70" />

      {/* Image active */}
      <div className="w-full h-full overflow-hidden">
        <img 
          src={images[currentIndex]} 
          alt={`Carrousel ${currentIndex + 1}`} 
          className="w-full h-full object-cover" 
        />
      </div>
    </div>
  );
};

export default Carousel;

