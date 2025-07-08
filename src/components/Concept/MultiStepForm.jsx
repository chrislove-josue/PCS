import React, { useState } from 'react';

const MultiStepForm = ({ onSwitchToLogin }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    profile: 'joueur',
    fullName: '',
    country: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const profileOptions = [
    { value: 'joueur', label: 'Joueur' },
    { value: 'arbitre', label: 'Arbitre' },
    { value: 'coach', label: 'Coach' },
    { value: 'franchise', label: 'Franchise' },
    { value: 'licence', label: 'Licence' },
    { value: 'proprietaire', label: 'Propriétaire de terrain' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis:', formData);
    // navigate('/dashboard');
  };

  return (
    <div className="max-w-lg mx-auto p-6  rounded-lg shadow-2xl">
      <h1 className="text-2xl font-bold mb-6 text-start text-white">Inscription</h1>

      {step === 1 ? (
        <div className="space-y-6">
          {/* Première étape - Sélecteur de profil */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Profil</h2>
            <select
              name="profile"
              value={formData.profile}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            >
              {profileOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Champs restants */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Nom et Prénom</h2>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Entrez votre nom complet"
              required
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Pays</h2>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Sélectionnez votre pays"
              required
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Téléphone</h2>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Entrez votre numéro"
              required
            />
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full bg-orange-600 text-white py-3 px-4 rounded-md hover:bg-orange-700 transition duration-200 font-medium"
          >
            Suivant
          </button>

          <p className="text-center text-gray-200">
            Vous avez déjà un compte?{' '}
            <button 
              onClick={onSwitchToLogin}
              className="text-orange-600 font-medium hover:underline focus:outline-none"
            >
              Se connecter
            </button>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Deuxième étape */}
          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Email</h2>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Entrez votre email"
              required
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Mot de passe</h2>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Créez un mot de passe"
              required
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-white">Confirmer votre mot de passe</h2>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-orange-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Confirmez votre mot de passe"
              required
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-orange-500 rounded"
              required
            />
            <label className="ml-2 block text-sm text-gray-100">
              Acceptation des termes et conditions
            </label>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-2 border border-orange-500 rounded-md text-gray-200 hover:bg-orange-500 transition duration-200"
            >
              Précédent
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition duration-200"
            >
              Inscription
            </button>
          </div>

          <p className="text-center text-gray-100">
            Vous avez déjà un compte?{' '}
            <button 
              onClick={onSwitchToLogin}
              className="text-orange-600 font-medium hover:underline focus:outline-none"
            >
              Se connecter
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default MultiStepForm;