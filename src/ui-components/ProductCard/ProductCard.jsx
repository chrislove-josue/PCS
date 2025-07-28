import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  if (!product) return null;

  const handleClick = () => {
    navigate(`/product/${product.id}`, {
      state: { product },
    });
  };

  const renderStars = () => {
    return [...Array(4)].map((_, index) => (
      <span 
        key={index}
        className={`text-sm ${index < product.rating ? 'text-white' : 'text-white'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div
      onClick={handleClick}
      className="w-full overflow-hidden cursor-pointer transition-transform hover:scale-105"
    >
      {/* Image Container */}
      <div className="relative mb-4 w-full h-[300px] border-4 border-orange-500 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
              
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-3">
        {/* Rating */}
        <div className="flex">
          {renderStars()}
        </div>

        {/* Product Name */}
        <h3 className="text-white text-sm font-medium mt-1 line-clamp-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-orange-500 text-sm font-bold mt-1">
          {product.price.toFixed(2)}$
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
