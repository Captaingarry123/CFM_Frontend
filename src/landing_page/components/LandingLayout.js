import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const LandingLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            <Navbar />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default LandingLayout;
