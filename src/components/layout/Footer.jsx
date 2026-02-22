import React from 'react';
import { Link } from 'react-router';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-classic">
            <div className="container">
                <div className="footer-directory">

                    {/* Column 1: Directory */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Department Directory</h4>
                        <ul>
                            <li><a href="mailto:info@jordanexcursions.com">General Inquiries</a></li>
                            <li><a href="mailto:booking@jordanexcursions.com">Reservations Desk</a></li>
                            <li><a href="mailto:press@jordanexcursions.com">Press & Media Relations</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Physical Address */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Headquarters</h4>
                        <address>
                            Jordan Excursions Ltd.<br />
                            Building 42, King Hussein Street<br />
                            Amman 11118, Hashemite Kingdom of Jordan<br />
                            <br />
                            Telephone: +1 (800) 555-0199<br />
                            Facsimile: +1 (800) 555-0198
                        </address>
                    </div>

                    {/* Column 3: Legal & Resources */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Resources & Policies</h4>
                        <ul>
                            <li><a href="#">Terms and Conditions of Travel</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Travel Insurance Information</a></li>
                            <li><a href="#">Cancellation Policies</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Quick Links added to match user requested Directory Navigation */}
                    <div className="footer-col" style={{ marginLeft: '40px' }}>
                        <h4 className="footer-heading">Navigation</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/tours">Tours</Link></li>
                            <li><Link to="/gallery">Photos</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Jordan Excursions Ltd. All rights reserved. Registered Company No. 89234.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
