import React from 'react';
import { Link, useLocation } from 'react-router';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    return (
        <header className="navbar-classic">
            <div className="nav-container">

                {/* Left: Traditional Brand Name */}
                <div className="nav-brand">
                    <Link to="/" className="brand-logo">
                        Jordan Excursions
                    </Link>
                </div>

                {/* Right: Utilitarian Links */}
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                <Link to="/tours" className={location.pathname === '/tours' ? 'active' : ''}>Tours</Link>
                <Link to="/gallery" className={location.pathname === '/gallery' ? 'active' : ''}>Photos</Link>
                <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
                <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>

            </div>
        </header>
    );
};

export default Navbar;
