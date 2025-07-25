// src/FindMatch.js
import React, { Fragment } from 'react';
import Layout from '../layouts/LayoutComponent';
import PlayerCards from '../components/PlayerCards/PlayerCards';
import SearchPanel from '../components/SearchPanel/SearchPanel';
// import TransfertsSearch from '../components/TransfertsSearch/TransfertsSearch';



const FindMatch = () => {
  return (
    <Fragment>
    <Layout>
      <PlayerCards/>
      <SearchPanel/>
    </Layout>
    </Fragment>
  );
};


export default FindMatch;
