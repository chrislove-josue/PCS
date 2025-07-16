import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  if (!product) return null;

  const handleClick = () => {
    navigate(`/product/${product.id}`, {
      state: { product }
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span 
        key={i} 
        className={i < rating ? 'text-yellow-400' : 'text-gray-300'}
      >
        ★
      </span>
    ));
  };

  return (
    <div 
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer transition-transform hover:scale-105 group"
      onClick={handleClick}
    >
      <div className="relative pt-[100%] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:opacity-90 transition-opacity"
          loading="lazy"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-center mb-1">
          {renderStars(product.rating)}
          <span className="text-gray-400 text-xs ml-1">({product.rating}.0)</span>
        </div>
        
        <h3 className="text-white font-medium truncate">{product.name}</h3>
        
        <div className="mt-2 flex items-center justify-between">
          <span className="text-orange-500 font-bold">
            {product.price.toFixed(2)}€
          </span>
          {product.colors && (
            <div className="flex space-x-1">
              {product.colors.slice(0, 2).map((color, i) => (
                <div 
                  key={i}
                  className="w-3 h-3 rounded-full border border-gray-400"
                  style={{ 
                    backgroundColor: color === 'Blanc' ? '#fff' : 
                                  color === 'Noir' ? '#000' : 
                                  color === 'Bleu' ? '#2563eb' : '#ccc'
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);