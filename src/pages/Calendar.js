// src/Calendar.js
import React from 'react';
import Layout from '../layouts/LayoutComponent';
import ResultatsListComponent from '../components/ResultatsList/ResultatsListComponent';

const Calendar = () => {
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

export default Calendar;
