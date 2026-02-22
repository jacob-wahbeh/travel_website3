import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';

// Option 6 requires all content to be inside a strictly boxed container
const Layout = () => {
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
