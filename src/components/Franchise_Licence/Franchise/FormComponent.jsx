import React, { useState } from 'react';

function FormComponent() {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    experience: '',
    project: '',
    email: '',
    phone: '',
    file: null,
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.consent) {
      alert("Vous devez attester vouloir représenter PCS officiellement.");
      return;
    }
    console.log('Formulaire soumis:', formData);
  };

  return (
    <div className="p-4 bg-[#2e0710] text-white rounded-2xl shadow-lg max-w-2xl mx-auto font-sans">
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Nom */}
        <div className="space-y-1">
          <label className="block font-medium text-gray-300">Nom de la personne ou de l’entreprise</label>
          <input
            type="text"
            name="name"
            placeholder="Ex : Nextmux"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Pays */}
        <div className="space-y-1">
          <label className="block font-medium text-gray-300">Pays/Région</label>
          <input
            type="text"
            name="country"
            placeholder="Ex : Bénin"
            value={formData.country}
            onChange={handleChange}
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Expérience */}
        <div className="space-y-1">
          <label className="block font-medium text-gray-300">Expérience en gestion sportive ou évènementielle</label>
          <input
            type="text"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="Décrivez brièvement votre expérience"
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Projet */}
        <div className="space-y-1">
          <label className="block font-medium text-gray-300">Projet pour PCS dans la région</label>
          <input
            type="text"
            name="project"
            value={formData.project}
            onChange={handleChange}
            placeholder="Décrivez votre projet"
            className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Email et Téléphone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="block font-medium text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Ex : contact@exemple.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="space-y-1">
            <label className="block font-medium text-gray-300">Téléphone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Ex : +229 01 22 22 22 22"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-transparent text-gray-300 p-3 rounded border border-white h-[35px] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Fichier */}
        <div className="space-y-1">
          <label className="block font-medium text-gray-300 ">Téléversement de document (CV ou dossier)</label>
          <input
            type="file"
            name="file"
            onChange={handleChange}
            className="block w-full p-1 text-sm text-gray-300 border rounded file:bg-orange-500 file:text-white file:rounded file:border file:px-4 file:py-2 file:cursor-pointer"
          />
        </div>

        {/* Consentement */}
        <div className="flex items-start">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="w-4 h-4 mt-1 mr-3 text-orange-500 bg-transparent border-white rounded focus:ring-orange-500"
          />
          <label className="text-sm text-gray-300">
            J’atteste vouloir représenter PCS officiellement.
          </label>
        </div>

        {/* Bouton */}
        <div className="text-start">
          <button
            type="submit"
            className="px-6 py-2 text-sm font-semibold text-white transition-colors bg-orange-500 rounded hover:bg-orange-600"
          >
            Envoyer ma candidature
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormComponent;
