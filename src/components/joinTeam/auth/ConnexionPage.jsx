import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ConnexionPage = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique de connexion ici
    console.log('Données de connexion:', formData);
  };

  return (
    <div className="max-w-lg p-6 mx-auto rounded-lg shadow-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-100 text-start">Connexion</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Champ Email */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-100">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Entrez votre email"
            required
          />
        </div>

        {/* Champ Mot de passe */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-100">Mot de passe</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Entrez votre mot de passe"
            required
          />
          <div className="mt-1 text-right">
            <Link to="#" className="text-sm text-orange-600 hover:underline">
              Mot de passe oublié?
            </Link>
          </div>
        </div>

        {/* Bouton Connexion */}
        <button
          type="submit"
          className="w-full px-4 py-3 font-medium text-white transition duration-200 bg-orange-600 rounded-md hover:bg-orange-700"
        >
          Connexion
        </button>

        {/* Lien vers l'inscription */}
        <p className="text-center text-gray-300">
          Vous n'avez pas de compte?{' '}
          <button
            type="button" // Très important !
            onClick={onSwitchToRegister}
            className="font-medium text-orange-600 hover:underline focus:outline-none"
          >
            Créer un compte
          </button>


        </p>
      </form>
    </div>
  );
};

export default ConnexionPage;