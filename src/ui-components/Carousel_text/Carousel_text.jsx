import React from 'react';

const Carousel_text = ({
  className = '',
  subtitleClass = 'text-4xl',
  titleClass = 'text-7xl',
  contentClass = 'text-lg',
  buttonClass = 'mt-6',
  subtitle,
  title,
  content,
  buttonText,
  onButtonClick,  // <-- ajout de la prop
}) => {
  return (
    <div className={`flex flex-col items-start w-full max-w-xl ${className}`}>
      <div className={`${subtitleClass} title`}>{subtitle}</div>
      <div className={`${titleClass}`}>{title}</div>
      <div className={`${contentClass}`}>{content}</div>
      <button
        className={`${buttonClass}`}
        onClick={onButtonClick}   // <-- gestion du clic
      >
        {buttonText}
      </button>
    </div>
  );
};

export default Carousel_text;
