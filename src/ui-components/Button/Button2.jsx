import React from 'react';

const Button2 = ({ text, className }) => {
  return (
    <button className={`bg-[#FF4500] text-white font-bold py-2 px-6 rounded-lg text-lg mx-auto ${className}`}>
      {text}
    </button>
  );
};

export default Button2;
