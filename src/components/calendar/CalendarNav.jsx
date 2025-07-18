import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState } from "react";

const CalendarNav = () => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(3);

  const days = [
    "Août 19 Lundi",
    "Août 20 Mardi",
    "Août 21 Mercredi",
    "Août 22 Jeudi",
    "Août 23 Vendredi",
    "Août 24 Samedi",
    "Août 25 Dimanche",
  ];

  return (
    <div className="mt-4 flex items-center justify-center gap-1 overflow-x-auto text-sm text-center no-scrollbar">
      <button className="px-2 text-gray-400 hover:text-white">
        <div className="bg-white w-8 h-8 pl-2 flex items-center rounded-md">
          <FaChevronLeft className="text-black" />
        </div>
      </button>

      {days.map((day, i) => (
        <button
          key={i}
          onClick={() => setSelectedDayIndex(i)}
          className={`min-w-[120px] min-h-[60px] inline-table px-4 py-1 rounded transition-colors ${
            i === selectedDayIndex
              ? "bg-orange-600 text-white"
              : "bg-white/10 text-gray-300 hover:bg-white/20"
          }`}
        >
          {day}
        </button>
      ))}

      <button className="px-2 text-gray-400 hover:text-white">
        <div className="bg-white w-8 h-8 pl-2 flex items-center rounded-md">
          <FaChevronRight className="text-black" />
        </div>
      </button>
    </div>
  );
};

export default CalendarNav;
