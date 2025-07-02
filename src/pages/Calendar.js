// src/Calendar.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
import ScheduleHeaderComponent from '../ui-components/ScheduleHeaderComponent';
import SideBar from '../ui-components/SideBar';
import { teamsCategories } from '../components/DataFront';
import CalendarContentComponent from '../components/calendar/CalendarContentComponent';
//


const Calendar = () => {
  return (
    <div>
   
      
       <Layout>
       <ScheduleHeaderComponent /> 
       <div className='sm:flex min-h-screen w-full '>
       <SideBar title="Trier par " Categories={teamsCategories} />
       <div className='flex-1'>
       < CalendarContentComponent/>    
       

        </div>
        </div>
       </Layout>  

  
    </div>
    
  );
};

export default Calendar;
