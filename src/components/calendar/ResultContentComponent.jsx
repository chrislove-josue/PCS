import React from 'react';
import { matchData } from '../DataFront';  // Assure-toi que matchData contient les bonnes données
import world from '../../assets/world.svg';
import ContentComponent from '../../ui-components/ContentComponent';

const ResultContentComponent = () => {
  return (
    <div className="">

      {/* Appel du composant pour "Phase Régionale" */}
      <ContentComponent
        matchData={matchData} // Passe toutes les données ici
        worldImage={world}
        category="Phase Régionale"
      />

      {/* Appel du composant pour "Phase Départementale" */}
      <ContentComponent
        matchData={matchData} // Passe toutes les données ici
        worldImage={world}
        category="Phase Départementale"
      />

      {/* Appel du composant pour "Phase Nationale" */}
      <ContentComponent
        matchData={matchData} // Passe toutes les données ici
        worldImage={world}
        category="Phase Nationale"
      />
    </div>
  );
};

export default ResultContentComponent;
