// src/App.js
import React from 'react';

import './styles/index.css';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Teams from './pages/Teams';
import TeamView from './pages/TeamView';
import JoinTeam from './pages/JoinTeam';
import FindReferee from './pages/announcement/FindReferee'
import Players from './pages/account/Players'
import Referees from './pages/account/Referees'
import Coach from './pages/account/Coach'
import Licenses from './pages/account/Licenses'
import Franchises from './pages/account/Franchises'
import Partners from './pages/account/Partners'
import Pubs from './pages/account/Pubs'
import Location from './pages/account/Location'
import NewsList from './pages/news/NewsList'
import FindSoccerField from './pages/announcement/FindSoccerField'
import OrganizeMatchesTournaments from './pages/announcement/OrganizeMatchesTournaments'
import Transferts from './pages/Transferts';
import Concept from './pages/Concept';
import FranchiseLicence from './pages/FranchiseLicence';
import FindMatch from './pages/FindMatch';
import Calendar from './pages/Calendar';
import Shop from './pages/Shop';
import Error500 from './pages/Error500';
import Error400 from './pages/Error404';
import ResultsList from './pages/ResultsList';
import PlayerDetails from './pages/PlayerDetails';


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/concept" element={<Concept />} />
      <Route path="/findReferee" element={<FindReferee />} />
      <Route path="/findSoccerField" element={<FindSoccerField />} />
      <Route path="/organizeMatchesTournaments" element={<OrganizeMatchesTournaments />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/resultsList" element={<ResultsList />} />
      <Route path="/teams" element={<Teams />} />
      <Route path="/teamview" element={<TeamView />} />
      <Route path="/playerdetails" element={<PlayerDetails />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/licence_franchise" element={<FranchiseLicence />} />
      <Route path="/transferts" element={<Transferts />} />
      <Route path="/findReferee" element={<FindReferee />} />
      <Route path="/findSoccerField" element={<FindSoccerField />} />
      <Route path="/organizeMatchesTournaments" element={<OrganizeMatchesTournaments />} />
      <Route path="/joinTeam" element={<JoinTeam />} />
      <Route path="/newsList" element={<NewsList />} />
      <Route path="/players" element={<Players />} />
      <Route path="/referees" element={<Referees />} />
      <Route path="/findMatch" element={<FindMatch />} />
      <Route path="/coach" element={<Coach />} />
      <Route path="/licenses" element={<Licenses />} />
      <Route path="/franchises" element={<Franchises />} />
      <Route path="/partners" element={<Partners />} />
      <Route path="/pubs" element={<Pubs />} />
      <Route path="/location" element={<Location />} />

      {/* Erreur 500 (internale server error) */}
      <Route path="/server-error" element={<Error500 />} />

      {/* Erreur 404 pour toutes les pages non définies */}
      <Route path="*" element={<Error400 />} />
    </Routes>
  );
};

export default App;
