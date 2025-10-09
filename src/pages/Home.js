// src/Home.js
import React, { Fragment } from 'react';
import Layout from '../layouts/LayoutComponent';
import BestPlayersComponent from '../components/home/BestPlayersComponent';
import AccueilHero from '../components/AccueilHero/AccueilHero';
import AccueilConcept from '../components/AccueilConcept/AccueilConcept';
import MatchList from '../components/MatchList/MatchList';
import MatchScore from '../components/MatchScore/MatchScore';
import NewsComponent from '../components/home/NewsComponent';
import PartnersComponent from '../components/home/PartnersComponent';

const Home = () => {
  return (
    <Fragment>
      <Layout>
        {/* <HeroSection />   */}
        <AccueilHero />
        <AccueilConcept />
        <MatchScore />
        <MatchList />
        <BestPlayersComponent />
        <NewsComponent category="Football" />
        <PartnersComponent />
      </Layout>
    </Fragment>
  );
};

export default Home;
