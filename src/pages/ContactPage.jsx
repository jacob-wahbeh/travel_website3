import React from 'react';
import './ContactPage.css';

// Option 6: Contact page presented as a formal Directory
const ContactPage = () => {
    return (
        <div className="contact-classic">

            {/* Directory Header Plate */}
            <section className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <div className="page-header-plate">
                    <h1>Contact Our Office</h1>
                    <p className="banner-intro">
                        Please reach out to us with any questions about our tours or your bookings.
                        We guarantee a response within 48 business hours.
                    </p>
                </div>
            </section>

            <hr className="classic-rule container" />

            {/* Directory Split Layout */}
            <section className="container section-spacing">
                <div className="directory-split">

                    {/* Left Column: Formal Form */}
                    <div className="directory-form field-box sharp-card">
                        <h2>Send an Inquiry</h2>
                        <form onSubmit={(e) => e.preventDefault()} className="classic-form">

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName">First Name</label>
                                    <input type="text" id="firstName" name="firstName" required className="sharp-input" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input type="text" id="lastName" name="lastName" required className="sharp-input" />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" name="email" required className="sharp-input" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Telephone</label>
                                    <input type="tel" id="phone" name="phone" className="sharp-input" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="department">Direct To Department</label>
                                <select id="department" name="department" className="sharp-input" required>
                                    <option value="">-- Select Department --</option>
                                    <option value="booking">Reservations & Booking</option>
                                    <option value="custom">Custom Itinerary Planning</option>
                                    <option value="media">Press & Media Relations</option>
                                    <option value="general">General Inquiries</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Nature of Inquiry</label>
                                <textarea id="message" name="message" rows="5" required className="sharp-input"></textarea>
                            </div>

                            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                                Send Message
                            </button>

                        </form>
                    </div>

                    {/* Right Column: Physical Address and Info */}
                    <div className="directory-info">

                        <div className="office-card">
                            <h3>Primary Headquarters</h3>
                            <address>
                                Jordan Excursions<br />
                                Building 42, King Hussein Street<br />
                                Amman 11118<br />
                                Hashemite Kingdom of Jordan
                            </address>
                            <div className="office-details">
                                <p><strong>Registry No:</strong> 89234-A</p>
                                <p><strong>Telephone:</strong> +1 (800) 555-0199</p>
                                <p><strong>Facsimile:</strong> +1 (800) 555-0198</p>
                            </div>
                        </div>

                        <div className="office-card" style={{ marginTop: '30px' }}>
                            <h3>Hours of Operation</h3>
                            <p>Our office is available to assist you during these hours:</p>
                            <table className="hours-table">
                                <tbody>
                                    <tr>
                                        <td>Monday - Thursday</td>
                                        <td>0900 hrs - 1700 hrs (GMT+3)</td>
                                    </tr>
                                    <tr>
                                        <td>Friday</td>
                                        <td>Closed (Observance)</td>
                                    </tr>
                                    <tr>
                                        <td>Saturday - Sunday</td>
                                        <td>1000 hrs - 1400 hrs (GMT+3)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="office-card" style={{ marginTop: '30px', backgroundColor: 'var(--color-muted-bg)' }}>
                            <h3>Urgent Field Contact</h3>
                            <p style={{ fontSize: '13px', margin: '0' }}>
                                For clients currently on a tour requiring immediate assistance,
                                please call the direct line provided in your welcome packet.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
};

export default ContactPage;
