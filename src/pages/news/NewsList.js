  // src/pages/new/NewsList.js
  import React from 'react';
  import Layout from '../../layouts/LayoutComponent';
  import NewsContentComponent from '../../components/News/NewsContentComponent';


  const NewsList = () => {
    return (
      <div>
        
        <Layout>     
        <NewsContentComponent />
      </Layout>  

      </div>
    );
  };

  export default NewsList;
