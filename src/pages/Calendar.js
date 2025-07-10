// src/Calendar.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
import CalendarComponent from '../components/calendar/CalendarComponent';

const Calendar = () => {
  return (
    <div >
      <Layout>
        <div className='bg'>
          <CalendarComponent />
        </div>
      </Layout>
    </div>

  );
};
export default Calendar;
