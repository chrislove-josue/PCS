// src/ResultsList.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
// import ResultContentComponent from '../components/calendar/ResultContentComponent';
import SideBar from '../ui-components/SideBar';
import { teamsCategories } from '../components/DataFront';
import ScheduleHeaderComponent from '../ui-components/ScheduleHeaderComponent';
import TeamsContentComponent from '../components/Teams/TeamsContentComponent';


const Teams = () => {
  return (
    <div>
    <Layout>
    <ScheduleHeaderComponent title="Toutes les equipes" />
   {/* <ResultContentComponent />  */}
   <div className='sm:flex '>
        <SideBar title="Categorie des équipes" Categories ={teamsCategories} />
  {/* modifier props categorie   */}
  <div className='grid grid-cols-1 w-full '>
    
  <TeamsContentComponent categorie="Region" />
      <TeamsContentComponent categorie="Département" />

  </div>
        </div>
    </Layout>
    </div>
  );
};

export default Teams;


