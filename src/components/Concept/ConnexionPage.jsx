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
    <div className="max-w-lg mx-auto p-6  rounded-lg shadow-2xl">
      <h1 className="text-2xl font-bold mb-6 text-start text-gray-100">Connexion</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Champ Email */}
        <div>
          <label className="block text-sm font-medium text-gray-100 mb-1">Email</label>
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
          <label className="block text-sm font-medium text-gray-100 mb-1">Mot de passe</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Entrez votre mot de passe"
            required
          />
          <div className="text-right mt-1">
            <Link to="/mot-de-passe-oublie" className="text-sm text-orange-600 hover:underline">
              Mot de passe oublié?
            </Link>
          </div>
        </div>

        {/* Bouton Connexion */}
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-3 px-4 rounded-md hover:bg-orange-700 transition duration-200 font-medium"
        >
          Connexion
        </button>

        {/* Lien vers l'inscription */}
        <p className="text-center text-gray-300">
    Vous n'avez pas de compte?{' '}
    <button 
      onClick={onSwitchToRegister}
      className="text-orange-600 font-medium hover:underline focus:outline-none"
    >
      Créer un compte
    </button>
  </p>
      </form>
    </div>
  );
};

export default ConnexionPage;