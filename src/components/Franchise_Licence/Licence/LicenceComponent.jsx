import React, { useState } from 'react';
import Licence_List from './Licence_List';
import LicenceDetails from './LicenceDetails';

function LicenceComponent() {
    const [selectedLicence, setSelectedLicence] = useState(null);

    return (
      <div>
        {selectedLicence ? (
          <LicenceDetails licences={selectedLicence}
          />
        ) : (
          <Licence_List onSelect={setSelectedLicence} />
        )}
      </div>
    );
}

export default LicenceComponent
