import React from 'react';
import { FaChevronRight } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-10 text-white bg-black opacity-75 subtitle">
      <div className="grid grid-cols-1 gap-8 px-6 md:grid-cols-3 max-w-6xl mx-auto">
        
        {/* Contact Info */}
        <div>
          <h3 className="mb-4 text-2xl title font-semibold">Contact Info</h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-300">
            lorem ipsum dolor sit amet consectetur adipiscing elit dolor
          </p>
          <p className="text-sm leading-relaxed text-gray-300">
            lorem ipsum dolor sit amet consectetur adipiscing elit dolor lorem ipsum dolor sit amet consectetur adipiscing elit dolor
          </p>
        </div>

        {/* Ressources */}
        <div>
          <h3 className="mb-4 text-2xl title font-semibold">Ressources</h3>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="space-y-2">
              <p><a href="#" className="hover:underline">CGU/CGV</a></p>
              <p><a href="#" className="hover:underline">Nous Contacter</a></p>
              <p><a href="#" className="hover:underline">Qui sommes-nous</a></p>
              <p><a href="#" className="hover:underline">Besoin d'aide</a></p>
            </div>
            <div className="space-y-2">
              <p><a href="#" className="hover:underline">Acheter un joueur</a></p>
              <p><a href="#" className="hover:underline">Devenir Franchisé</a></p>
              <p><a href="#" className="hover:underline">La Licence</a></p>
              <p><a href="#" className="hover:underline">Les Partenaires</a></p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 text-2xl title font-semibold">Newsletter</h3>
          <p className="text-sm text-gray-300 mb-4">
            Entre votre mail pour vous abonner à notre newsletter pour rester informer
          </p>
          <form className="flex items-center gap-2">
            <input
              type="email"
              placeholder="Entrez votre mail"
              className="flex-1 px-4 py-2 text-sm text-black bg-gray-200 rounded-sm outline-none"
              required
            />
            <button
              type="submit"
              className="px-3 py-2 text-white bg-[#ff5a00] rounded-sm hover:bg-orange-600 transition"
            >
              <FaChevronRight />
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-sm text-gray-300">
        Copyright 2024 <span className="ml-1">premiere class soccer</span>
      </div>
    </footer>
  );
};

export default Footer;
