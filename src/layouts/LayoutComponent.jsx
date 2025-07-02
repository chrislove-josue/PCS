
import React from 'react';
import Nav from './Nav/Nav';
import Footer from './footer';  

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Nav />  
      
      <main className="main-content">
        {children}  
      </main>
      
      <Footer />  
    </div>
  );
};

export default Layout;
