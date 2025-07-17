import React, { useState, useEffect } from 'react';
import realLogo from '../../assets/realLogo.png';
import barceloneLogo from '../../assets/barceloneLogo.png';

const NextMatchCard = () => {
  const [countdown, setCountdown] = useState({
    hours: 2,
    minutes: 3,
    seconds: 34
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let newSeconds = prev.seconds - 1;
        let newMinutes = prev.minutes;
        let newHours = prev.hours;

        if (newSeconds < 0) {
          newSeconds = 59;
          newMinutes -= 1;
        }
        if (newMinutes < 0) {
          newMinutes = 59;
          newHours -= 1;
        }
        if (newHours < 0) {
          clearInterval(timer);
          return prev;
        }

        return {
          hours: newHours,
          minutes: newMinutes,
          seconds: newSeconds
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-[90vw] sm:w-[400px] bg-transparent p-6 sm:p-12 shadow-xl border-2 rounded border-[#FF4500] relative mx-auto">
      <h2 className="text-white text-center text-xl sm:text-2xl font-normal mb-6 whitespace-nowrap">
        NOTRE PROCHAIN MATCH
      </h2>
      
      <div className="flex items-center justify-between mb-8 bg-gradient-to-l from-blue-500 p-3 sm:p-5">
        <div className="flex-1 text-center">
          <img 
            src={realLogo}
            alt="Real Madrid"
            className="mx-auto mb-2 h-12 w-12 sm:h-16 sm:w-16 object-contain"
          />
        </div>
        
        <div className="text-[#FF4500] text-4xl sm:text-6xl font-medium mx-4">VS</div>
        
        <div className="flex-1 text-center">
          <img 
            src={barceloneLogo}
            alt="Barcelona"
            className="mx-auto mb-2 h-12 w-12 sm:h-16 sm:w-16 object-contain"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
        {[
          { value: countdown.hours, label: 'HEURES' },
          { value: countdown.minutes, label: 'HEURES' },
          { value: countdown.seconds, label: 'MIN' }
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#FF4500] p-4 sm:p-6 text-center w-full"
          >
            <div className="text-white text-2xl sm:text-3xl font-medium">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="text-white text-[10px] sm:text-xs">{item.label}</div>
          </div>
        ))}
      </div>
      
      <p className="text-white text-center subtitle text-xs sm:text-sm">
        Rejoignez-nous pour vivre des moments <br /> inoubliables
      </p>
    </div>
  );
};

export default NextMatchCard;