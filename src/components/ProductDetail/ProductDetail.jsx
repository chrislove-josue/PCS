import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <div className="bg-black text-white min-h-screen p-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Image produit */}
        <div className="bg-white rounded-lg p-4">
          <img src="/images/maillot.png" alt="Maillot du Real" className="w-full" />
        </div>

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
              {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                <button key={size} className="px-3 py-1 border border-gray-500 hover:bg-orange-500">
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => handleQuantityChange(-1)} className="bg-gray-700 px-2 py-1 rounded"><Minus size={16} /></button>
            <span>{quantity}</span>
            <button onClick={() => handleQuantityChange(1)} className="bg-gray-700 px-2 py-1 rounded"><Plus size={16} /></button>

            <button className="ml-6 px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded">
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      <div className="mt-16">
        <h2 className="text-xl font-semibold mb-4">De la même catégorie</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Exemple de produit similaire */}
          {["Chaussures moulées", "Gourde", "Porte clés", "Coup"].map((item, index) => (
            <div key={index} className="bg-gray-900 p-4 rounded hover:bg-gray-800">
              <img src={`/images/product-${index + 1}.jpg`} alt={item} className="w-full h-40 object-cover mb-2" />
              <p className="text-sm">{item}</p>
              <p className="text-orange-500 text-sm">100,00€</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
