// src/Calendar.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
// import ScheduleHeaderComponent from '../ui-components/ScheduleHeaderComponent';
// // import SideBar from '../ui-components/SideBar';
// // import { teamsCategories } from '../components/DataFront';
// import TournamentBanner from '../components/calendar/TournamentBanner';
// import CalendarContentComponent from '../components/calendar/CalendarContentComponent';
import CalendarComponent from '../components/calendar/CalendarComponent';
//


const Calendar = () => {
  return (
    <div >

      <Layout>
        <div className='bg'>
          <CalendarComponent />
          {/* <ScheduleHeaderComponent />
          <div className='w-full min-h-screen sm:flex '> */}
            {/* <SideBar title="Trier par " Categories={teamsCategories} /> */}
            {/* <div className='flex-1'>
              < CalendarContentComponent />


            </div>
          </div> */}
        </div>
      </Layout>


    </div>

  );
};

export default Calendar;
