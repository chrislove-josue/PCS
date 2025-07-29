// src/ResultsList.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
// import ResultContentComponent from '../components/calendar/ResultContentComponent';

import TeamsContentComponent from '../components/Teams/TeamsContentComponent';


const Teams = () => {
  return (
    <div>
    <Layout>
    <div>

      <TeamsContentComponent  />

  </div>
    </Layout>
    </div>
  );
};

export default Teams;


