import React from 'react';
import { matchData } from '../DataFront'; // Assure-toi que `matchesData` contient les données
import world from '../../assets/world.svg';
// import ArticleCard from '../../ui-components/Cards/ArticleCard'; 
import ContentComponent from '../../ui-components/ContentComponent'; // Importation du composant ContentComponent

const CalendarContentComponent = () => { 
  return (
    <ContentComponent
      matchData={matchData}  // Passe les données des matchs
      worldImage={world}     // Passe l'image du monde
      category="Phase Nationale"  // Ajoute la catégorie "Phase Nationale" pour filtrer les matchs
    />
  );
};

export default CalendarContentComponent;
