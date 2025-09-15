import React from 'react';
import { FaPaperPlane, FaInstagram, FaTwitter, FaFacebookF, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-10 text-white bg-black opacity-95 subtitle">
      {/* Conteneur global avec la largeur définie */}
      <div className="max-w-6xl px-6 mx-auto">
        {/* Contenu principal en 3 colonnes */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Bloc gauche */}
          <div>
            <h3 className="mb-4 text-2xl font-semibold">Premier Class Soccer</h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-300">
              Le championnat innovant de football amateur pour révéler les talents de demain.
            </p>
            <div className="flex gap-4 text-xl text-gray-300">
              <a href="#"><FaInstagram className="hover:text-white transition" /></a>
              <a href="#"><FaTwitter className="hover:text-white transition" /></a>
              <a href="#"><FaFacebookF className="hover:text-white transition" /></a>
              <a href="#"><FaYoutube className="hover:text-white transition" /></a>
            </div>
          </div>

          {/* Bloc milieu */}
          <div>
            <h3 className="mb-4 text-2xl font-semibold">Liens Rapides</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-gray-300">
              <a href="#" className="">Concept</a>
              <a href="#" className="">Acheter un joueur</a>
              <a href="#" className="">Boutique</a>
              <a href="#" className="">Devenir Franchisé</a>
              <a href="#" className="">Equipes</a>
              <a href="#" className="">Rejoindre la team PCS</a>
              <a href="#" className="">Nous Contacter</a>
              <a href="#" className="">Les Partenaires</a>
            </div>
          </div>

          {/* Bloc droite */}
          <div>
            <h3 className="mb-4 text-2xl font-semibold">Newsletter</h3>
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
                className="p-3 text-white bg-[#782101] hover:bg-[#d12a00] transition"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        {/* Ligne séparatrice + copyright */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-300">
          © 2023 Premier Class Soccer. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
