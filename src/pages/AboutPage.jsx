import React from 'react';
import './AboutPage.css';
import historyImg from '../assets/images/amman2.jpg';

// Option 6: The History (About) page. Designed like an academic paper or encyclopedic entry.
const AboutPage = () => {
    return (
        <div className="about-classic">

            {/* Title Plate */}
            <section className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <div className="page-header-plate">
                    <h1>About Our Travel Company</h1>
                </div>
            </section>

            <hr className="classic-rule container" />

            {/* Main Content Area - Single Column Paper Style */}
            <section className="container section-spacing">
                <div className="academic-paper">

                    <div className="paper-hero-image sharp-img">
                        <img src={historyImg} alt="Historical view of Amman" />
                        <div className="image-caption">Our local team in Amman coordinates every detail of your trip.</div>
                    </div>

                    <p className="drop-cap">
                        Jordan Excursions was established to provide well-organized, comprehensive cultural tours.
                        We focus on giving travelers a classic, comfortable experience while exploring the incredible
                        historical sights of Jordan, from Roman ruins to vast deserts.
                    </p>

                    <p>
                        From the ancient stone carvings of Petra to the vast sands of Wadi Rum, our guided tours
                        ensure that you don't just see the sights, but truly understand their history with the help
                        of our expert local English-speaking guides.
                    </p>

                    <blockquote className="classic-quote">
                        "Travel should be an enriching experience, characterized by excellent service and unforgettable sights."
                    </blockquote>

                    <h2>Our Approach to Travel</h2>

                    <div className="principles-list">
                        <div className="principle-item">
                            <h3>I. Expert Local Guides</h3>
                            <p>
                                Our guides are knowledgeable locals who provide deep historical context for every site you visit.
                                We plan every itinerary carefully so you spend your time experiencing the country, not worrying about maps.
                            </p>
                        </div>

                        <div className="principle-item">
                            <h3>II. Structured Itineraries</h3>
                            <p>
                                We handle all the logistics, from private transportation to entry tickets and hotel bookings,
                                so you can focus entirely on enjoying your vacation without any of the typical travel stress.
                            </p>
                        </div>

                        <div className="principle-item">
                            <h3>III. Upfront Pricing</h3>
                            <p>
                                Our costs, daily schedules, and accommodation details are provided completely up-front
                                so you know exactly what to expect from your trip before you ever book.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default AboutPage;
