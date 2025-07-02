import React, { useState } from 'react';
import SearchBar from './SearchBar.jsx';
import DateCarousel from './DateCarrousel.jsx';

const ScheduleHeaderComponent = ({ title = "Calendrier" }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Fonction pour naviguer à la semaine précédente
  const handlePrev = () => {
    const prevDate = new Date(selectedDate);
    prevDate.setDate(prevDate.getDate() - 7); // Reculer de 7 jours
    setSelectedDate(prevDate);
  };

  // Fonction pour naviguer à la semaine suivante
  const handleNext = () => {
    const nextDate = new Date(selectedDate);
    nextDate.setDate(nextDate.getDate() + 7); // Avancer de 7 jours
    setSelectedDate(nextDate);
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col h-full">
      {/* Première section - Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {/* Left side - Title */}
        <div className="flex justify-start items-center">
          <h1 className="text-2xl sm:text-3xl font-bold uppercase">{title}</h1>
        </div>

        {/* Right side - Search bar */}
        <div className="flex justify-end items-center">
          <SearchBar />
        </div>
      </div>

      {/* Deuxième section - Utilisation du DateCarousel */}
      <DateCarousel
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
    </div>
  );
};

export default ScheduleHeaderComponent;
