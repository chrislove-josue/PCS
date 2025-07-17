import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import product1 from '../../assets/product1.svg';
import product2 from '../../assets/product2.svg';
import product3 from '../../assets/product3.svg';
import product4 from '../../assets/product4.svg';
import product6 from '../../assets/product6.svg';

import { ChevronLeft, ChevronRight } from 'lucide-react';



const similarProducts = [
  { name: "Chaussures moulées", price: "100,00€", image: product1 },
  { name: "Gourde", price: "100,00€", image: product2 },
  { name: "Porte clés", price: "100,00€", image: product3 },
  { name: "Maillot du Real", price: "100,00€", image: product4 },
  { name: "Coup", price: "100,00€", image: product6 },
];

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 4 }, (_, index) => (
      <span
        key={index}
        className={`text-sm ${index < rating ? 'text-white' : 'text-white'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="bg-black text-white min-h-screen p-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Image produit */}
        <img src="/assets/images/public/maillot.png"
          alt="Maillot du Real"
          className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-contain" />

        {/* Détails produit */}
        <div>
          <h1 className="text-3xl font-bold mb-2">MAILLOT DU REAL</h1>
          <p className="text-orange-500 font-semibold text-xl">100,00€</p>
          <button className="mt-3 px-4 py-2 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">
            Personnaliser
          </button>

          <div className="mt-6">
            <p className="text-gray-300 text-sm">Catégorie : Maillot · Réal</p>
            <div className="flex items-center gap-3 mt-2">
              <span>Couleurs :</span>
              <div className="w-5 h-5 rounded-full bg-yellow-500 border"></div>
              <div className="w-5 h-5 rounded-full bg-white border"></div>
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-1">Taille :</p>
            <div className="flex flex-wrap gap-2">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  className="px-3 py-1 border border-gray-500 hover:bg-orange-500"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="bg-gray-700 px-2 py-1 rounded"
            >
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => handleQuantityChange(1)}
              className="bg-gray-700 px-2 py-1 rounded"
            >
              <Plus size={16} />
            </button>

            <button className="ml-6 px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded">
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      <div className="bg-black text-white px-8 py-12">
        {/* Header avec navigation */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">De la même catégorie</h2>
          <div className="flex gap-2">
            <button className="w-12 h-12 bg-white text-black rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="w-12 h-12 bg-orange-500 text-white rounded flex items-center justify-center hover:bg-orange-600 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-5 gap-6">
          {similarProducts.map((product, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              {/* Image du produit avec bordure orange */}
              <div className="relative mb-4 w-full h-[300px] border-4 border-orange-500 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Étoiles de notation */}
              <div className="flex gap-1 mb-2">
                {renderStars(product.rating)}
              </div>

              {/* Nom du produit */}
              <h3 className="text-white font-medium mb-1 text-sm">
                {product.name}
              </h3>

              {/* Prix */}
              <p className="text-orange-500 font-semibold text-sm">
                {product.price}
              </p>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
};

export default ProductDetail;
