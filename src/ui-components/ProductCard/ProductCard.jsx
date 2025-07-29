import React from 'react';

const ProductCard = ({ product, onClick }) => {
  if (!product) return null;

  const handleClick = () => {
    if (onClick) {
      onClick(product); // 👉 appeler la fonction transmise
    }
  };

  const renderStars = () => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        className={`text-sm ${index < product.rating ? 'text-white' : 'text-gray-600'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div onClick={handleClick} className="w-full overflow-hidden cursor-pointer">
      <div className="relative mb-4 w-full h-[300px] border-4 border-orange-800 hover:border-transparent rounded-lg overflow-hidden transition-all duration-300">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover opacity-50 hover:opacity-90 transition duration-700 ease-in-out"
          loading="lazy"
        />
      </div>

      <div className="p-3">
        <div className="flex">{renderStars()}</div>
        <h3 className="text-white text-sm font-medium mt-1 line-clamp-2">{product.name}</h3>
        <p className="text-orange-500 text-sm font-bold mt-1">{product.price.toFixed(2)}€</p>
      </div>
    </div>
  );
};

export default ProductCard;
