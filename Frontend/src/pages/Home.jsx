import React from 'react';
import { Helmet } from 'react-helmet-async';
import HomeAutomation from '../home-automation/HomeAutomation';

export const Home = () => {
  return (
    <>
      <Helmet>
        <title>Trinetra Technoworld Group — One Vision. Three Specialisations.</title>
        <meta
          name="description"
          content="Trinetra Technoworld Pvt Ltd — Parent company of Vasuki, Vishwakarma, and Tribond. Automation at the core, expertise at the edge."
        />
      </Helmet>

      <HomeAutomation />
    </>
  );
};
