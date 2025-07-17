import React from 'react';
import { FaChevronRight } from 'react-icons/fa'; // Import des icônes

const Footer = () => {
  return (
    <footer className="py-10 text-white bg-custom-gray">
      <div className="grid grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 mx-auto max-w-6xl">
        {/* Première card - Contact Info */}
        <div className="p-6 ">
          <h3 className="mb-4 text-xl font-semibold">Contact Info</h3>
          <p>Voici un texte de contact ou des informations pour contacter l'entreprise...</p>
        </div>

        {/* Deuxième card - Ressources */}
        <div className='p-6 '>
          <h3 className="mb-4 text-xl font-semibold">Ressources</h3>
          <div className="grid grid-cols-2">
            <div className="gap-6 mb-6">
              <div>
                <p><a href="#" className="text-white hover:underline"> CGV/CGU</a></p>
                <p><a href="#" className="text-white hover:underline"> Nous-contacter</a></p>
                <p><a href="#" className="text-white hover:underline"> Qui sommes-nous?</a></p>
                <p><a href="#" className="text-white hover:underline"> Besoin d'aide </a></p>
              </div>
            </div>
            <div>
              <p><a href="#" className="text-white hover:underline"> Acheter un joueur</a></p>
              <p><a href="#" className="text-white hover:underline"> Devenir franchisé</a></p>
              <p><a href="#" className="text-white hover:underline">La licence</a></p>
              <p><a href="#" className="text-white hover:underline"> Les partenaires  </a></p>
            </div>
          </div>
        </div>

        {/* Troisième card - Newsletter */}
        <div  className='p-6'> 
          <h3 className="mb-4 text-xl font-semibold">Newsletter</h3>
          <p>Abonnez-vous pour recevoir nos dernières nouvelles.</p>
          <form className="mt-6 sm:flex sm:max-w-md">
            <label htmlFor="email-address" className="sr-only">Email address</label>
          <div className='flex gap-x-4 '>
            
            <input
              type="email"
              name="email"
              id="email-address"
              autoComplete="email"
              required
              className="w-full px-2 text-base leading-7 text-gray-900 placeholder-gray-400 bg-white border-gray-300 rounded-sm sm:text-sm sm:leading-6"
              placeholder="E-Mail Address"
            />
            <div className="rounded-sm ">
              <div className="flex justify-end sm:block">
                <button
                  className="px-3 py-2 rounded-md bg-custom-orange"
                  type="submit"
                >
                  <FaChevronRight className="text-white" />
                </button>
              </div>
            </div>
            
          </div>
          </form>
        </div>

      </div>

      <div className="mt-10 text-base text-center">
        <p>Copyright 2024<span className='ml-2'>Premier Class Soccer</span>. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;