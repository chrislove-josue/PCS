import React, { useState } from 'react';
import Franchise_List from './Franchise_List';
import FranchiseDetails from './FranchiseDetails';

function FanchiseComponent() {
  const [selectedFranchise, setSelectedFranchise] = useState(null);

  return (
    <div>
      {selectedFranchise ? (
        <FranchiseDetails
          franchise={selectedFranchise}
          onBack={() => setSelectedFranchise(null)}
        />
      ) : (
        <Franchise_List onSelect={setSelectedFranchise} />
      )}
    </div>
  );
}

export default FanchiseComponent;
