import React from 'react';

const ProductCard = ({ product }) => {
  // Vérification de sécurité pour éviter l'erreur undefined
  if (!product) {
    return null;
  }

  // Création d'un tableau pour le rendu des étoiles
  const renderStars = () => {
    return [...Array(5)].map((_, index) => (
      <span 
        key={index}
        className={`text-lg ${index < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Image Container */}
      <div className="w-full h-64 overflow-hidden">
  <img
    src={product.image}
    alt={product.name}
    className="w-full h-full object-contain opacity-75 hover:opacity-100 transition-opacity duration-300"
  />
</div>


      {/* Product Info */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex">
          {renderStars()}
        </div>

        {/* Product Name */}
        <h3 className="text-white text-lg font-medium">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-orange-500 text-lg font-bold">
          {product.price.toFixed(2)}$ {/* Remplacer par la devise souhaitée */}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
