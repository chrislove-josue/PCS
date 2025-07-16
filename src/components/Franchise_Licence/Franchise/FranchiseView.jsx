import React, { useState } from 'react';
import Franchise_List from './Franchise_List';
import FranchiseDetails from './FranchiseDetails';

function FranchiseView() {
  const [selectedFranchise, setSelectedFranchise] = useState(null);

  return selectedFranchise ? (
    <FranchiseDetails franchise={selectedFranchise} onBack={() => setSelectedFranchise(null)} />
  ) : (
    <Franchise_List onSelect={setSelectedFranchise} />
  );
}

export default FranchiseView;
