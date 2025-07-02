// src/Concept.js
import React from 'react';
import { Fragment } from 'react';
import Layout from '../../layouts/LayoutComponent';
import Index from '../../components/MatchesTournaments/Index';

const OrganizeMatchesTournaments = () => {
  return (
    <div>
      <Fragment>
    <Layout>
      <Index/>
    </Layout>
    </Fragment>
    </div>
  );
};

export default OrganizeMatchesTournaments;
