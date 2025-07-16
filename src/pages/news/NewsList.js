// src/pages/new/NewsList.js
import React from 'react';
import Layout from '../../layouts/LayoutComponent';
import NewsContentComponent from '../../components/News/NewsContentComponent';

const NewsList = () => {
  return (
    <div>
      <Layout>
        <NewsContentComponent
          title="Actualités sur la competition premier class soccer"
          category="Football"
        />
        <NewsContentComponent
          title="Actualités générale"
          category="Générale"
        />
      </Layout>
    </div>
  );
};

export default NewsList;