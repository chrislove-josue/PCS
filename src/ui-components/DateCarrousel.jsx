import React, { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'; // Importation des icônes

// DateCarousel - Composant pour afficher les dates du carrousel
const DateCarousel = ({ selectedDate, setSelectedDate, handlePrev, handleNext }) => {
  const [dates, setDates] = useState([]);

  // Calculer les dates de la semaine en fonction de la selectedDate
  const calculateWeekDates = (date) => {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay()); // Assurer que le début de la semaine soit un dimanche
    const weekDates = [];

    // Créer un tableau avec les 7 jours de la semaine
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      weekDates.push(currentDay);
    }

    return weekDates;
  };

  useEffect(() => {
    // Calculer les dates of the  week à partir de la selectedDate
    const weekDates = calculateWeekDates(selectedDate);
    setDates(weekDates);
  }, [selectedDate]);

  return (
    <div className="flex justify-between items-center  ">
      {/* Bouton précédent avec icône and couleur orange */}
      <button 
        onClick={handlePrev} 
        className=" text-black bg-white  h-8 w-8 pl-1 "
      >
        <FaChevronLeft size={20} />
      </button>

      {/* Affichage des dates sous forme de carrousel */}
      <div className="flex overflow-x-scroll gap-2 nonescrollbar ">
        {dates.map((date, index) => (
          <div key={index} className="flex-shrink-0">
            <div
              className={`p-2 text-center  ${
                date.toDateString() === selectedDate.toDateString()
                  ? 'bg-custom-orange text-white'
                  : 'bg-gray-800 text-white'
              }`}
            >
              <h3>{date.toDateString()}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Bouton suivant avec icône et couleur orange */}
      <button 
        onClick={handleNext} 
        className=" text-black bg-white  h-8 w-8 pl-2"
      >
        <FaChevronRight size={20} />
      </button>
    </div>
  );
};

export default DateCarousel;
