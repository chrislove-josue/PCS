import React, { useState } from 'react';
import LicenceComponent from './Licence/LicenceComponent';
import FranchiseComponent from './Franchise/FanchiseComponent';

function MainComponent() {
  const [showFranchise, setShowFranchise] = useState(false);

  return (
    <div className='pb-16 bg-black lg:pb-32 '>
      {!showFranchise ? (
        <FranchiseComponent onFranchiseClick={() => {
          setShowFranchise(true);
        }} />
      ) : (
        <LicenceComponent onLicenceClick={() => {
          setShowFranchise(false);
        }} />
      )}
    </div>
  );
}


export default MainComponent;