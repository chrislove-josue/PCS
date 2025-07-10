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
    <div className="flex flex-col h-full p-6 text-white bg-black ">
      {/* Première section - Title */}
      <div className="grid grid-cols-1 gap-6 mb-6 sm:grid-cols-2">
        {/* Left side - Title */}
        <div className="flex items-center justify-start">
          <h1 className="text-2xl font-bold uppercase md:text-3xl lg:text-4xl">{title}</h1>
        </div>

        {/* Right side - Search bar */}
        <div className="flex items-center justify-end">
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
