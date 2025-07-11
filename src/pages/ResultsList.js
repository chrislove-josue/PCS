// src/ResultsList.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
import ResultatsListComponent from '../components/ResultatsList/ResultatsListComponent';

const ResultsList = () => {
  return (
    <div>
      <Layout>
        <div className="">
        <ResultatsListComponent />
        
        </div>
      </Layout>
    </div>
  );
};

export default ResultsList;
