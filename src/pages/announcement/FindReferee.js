// src/FindReferee.js
import React, { Fragment } from 'react';
// import Layout from '../../layouts/LayoutComponent';
//import Index from '../../components/Referee/Hero';
// import Carousel from '../../ui-components/Carousel/Carousel';
import PlayerCards from '../../components/Referee/PlayerCards/PlayerCards';
import Layout from '../../layouts/LayoutComponent';


const FindReferee = () => {
  return (
    <div className=''>
      <Fragment>
    <Layout>

      {/* <Index/> */}
       <PlayerCards/>
    </Layout>
    </Fragment>
    </div>
  );
};

export default FindReferee;
