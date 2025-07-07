// src/pages/JoinTeamPage.js
import React, { Fragment } from 'react';
import Layout from '../layouts/LayoutComponent';
import JoinTeam from '../components/joinTeam/joinTeam';
import InvestorsPartnersSection from '../components/joinTeam/InvestorsPartnersSection/InvestorsPartnersSection'; 
import DeveloperSection from '../components/joinTeam/DeveloperSection/DeveloperSection';
import FutureMembersSection from '../components/joinTeam/FutureMembersSection/FutureMembersSection'; 
import StepsSection from '../components/joinTeam/StepsSection/StepsSection';
import BenefitsSection from '../components/joinTeam/BenefitsSection/BenefitsSection';



const JoinTeamPage = () => {
  return (
    <Fragment>
      <Layout>
        <JoinTeam />
        <BenefitsSection />
        <InvestorsPartnersSection /> 
        <DeveloperSection />
        <FutureMembersSection />
        <StepsSection />
      </Layout>
    </Fragment>
  );
};

export default JoinTeamPage;
