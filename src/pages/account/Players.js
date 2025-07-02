import React, { Fragment, useState } from 'react';
import Layout from '../../layouts/LayoutComponent';
import PlayersList from '../../components/players/PlayersList';
import PlayerProfile from '../../components/players/PlayerProfile';

const PlayersPage = () => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const handleShowProfile = (player) => {
    setSelectedPlayer(player);
  };

  const handleCloseProfile = () => {
    setSelectedPlayer(null);
  };

  return (
    <Fragment>
      <Layout>
        {selectedPlayer ? (
          <PlayerProfile player={selectedPlayer} onClose={handleCloseProfile} />
        ) : (
          <PlayersList onShowProfile={handleShowProfile} />
        )}
      </Layout>
    </Fragment>
  );
};

export default PlayersPage;
