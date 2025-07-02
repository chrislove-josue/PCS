import React from 'react';

const Button = ({
  backgroundColor = "bg-[#FF4500]",  // Couleur de fond par défaut
  textColor = "text-white",           // Couleur du texte par défaut
  text = "Click Me",                  // Texte du bouton
  padding = "",              // Padding par défaut
  width = "w-auto",                   // Largeur par défaut
  fontSize = "text-sm",          
  borderRadius = "rounded",           // Bordure arrondie par défaut
  className = "",                     // Classe personnalisée pour étendre les styles
}) => {

  return (
    <button
      className={`
        ${backgroundColor}             // Couleur de fond
        ${textColor}                   // Couleur du texte
        ${padding}                     // Padding
        ${width}                       // Largeur
        ${fontSize}                    // Taille de la police
        ${borderRadius}                // Bordure arrondie
        ${className}                   // Classes personnalisées supplémentaires
        font-semibold
        flex
        items-center
        justify-center
        transition-all duration-300
      `}
    >
      {text}
    </button>
  );
}

export default Button;
