import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";

const EventForm = () => {
  const [eventData, setEventData] = useState({
    name: '',
    type: '',
    sport: '',
    description: '',
    location: '',
    date: '',
    startTime: '',
    endTime: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données de l\'événement:', eventData);
    // Ici vous pouvez ajouter la logique pour traiter les données
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-zinc-900">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Nom de l'Événement
              </label>
              <input
                type="text"
                name="name"
                value={eventData.name}
                onChange={handleChange}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Type d'Événement
              </label>
              <input
                type="text"
                name="type"
                value={eventData.type}
                onChange={handleChange}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Sport Concerné
              </label>
              <input
                type="text"
                name="sport"
                value={eventData.sport}
                onChange={handleChange}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Description de l'Événement
              </label>
              <textarea
                name="description"
                value={eventData.description}
                onChange={handleChange}
                rows={3}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Lieu de l'Événement
              </label>
              <input
                type="text"
                name="location"
                value={eventData.location}
                onChange={handleChange}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Date de l'Événement
              </label>
              <input
                type="date"
                name="date"
                value={eventData.date}
                onChange={handleChange}
                className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">
                  Début
                </label>
                <input
                  type="time"
                  name="startTime"
                  value={eventData.startTime}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">
                  Fin
                </label>
                <input
                  type="time"
                  name="endTime"
                  value={eventData.endTime}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-zinc-800 border border-zinc-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              Suivant
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default EventForm;