import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const LandingLayout = ({ children, transparentNavbar = false }) => {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            <div className={transparentNavbar ? "absolute top-0 left-0 w-full z-50 bg-transparent border-none" : ""}>
                <Navbar transparent={transparentNavbar} />
            </div>
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default LandingLayout;
