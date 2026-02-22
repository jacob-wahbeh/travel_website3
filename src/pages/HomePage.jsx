import React from 'react';
import { Link } from 'react-router';
import './HomePage.css';
import wadiRumImg from '../assets/images/wadi_rum1.jpg';
import petraImg from '../assets/images/petra2.jpeg';
import historyImg from '../assets/images/amman2.jpg';

const HomePage = () => {
    return (
        <div className="home-classic">

            {/* SECTION 1: Traditional Banner Image */}
            <section className="container" style={{ marginTop: '40px' }}>
                <div className="banner-wrapper sharp-img">
                    <img src={wadiRumImg} alt="Wadi Rum landscape showing the vast red desert" />
                </div>

                {/* Banner Title Plate sitting rigidly below the image */}
                <div className="banner-title-plate text-center">
                    <h1>Classic Guided Tours of Jordan's Ancient Sights.</h1>
                    <p className="banner-intro">
                        We provide comprehensive, professionally guided tours focusing on the
                        rich history, culture, and incredible landscapes of Jordan.
                    </p>
                </div>
            </section>

            <hr className="classic-rule container" />

            {/* SECTION 2: Established Expertise (Academic Layout) */}
            <section className="container section-spacing">
                <div className="two-column-text">
                    <div className="col-image sharp-img">
                        <img src={historyImg} alt="Historical view of Amman" />
                        <div className="image-caption">Our local team in Amman.</div>
                    </div>
                    <div className="col-text">
                        <h2>Experienced Local Guides</h2>
                        <p>
                            Jordan Excursions offers structured, in-depth guided tours of
                            Jordan's most incredible sights. Our experienced local guides provide
                            detailed context and comfortable travel for every itinerary, ensuring
                            you get the most out of your visit.
                        </p>
                        <p>
                            Our well-planned itineraries guarantee you have exactly the right amount
                            of time to explore Petra, Wadi Rum, and beyond, without feeling rushed
                            or overwhelmed by logistics.
                        </p>
                        <div style={{ marginTop: '24px' }}>
                            <Link to="/about" className="text-link-bold">Read more about our approach &raquo;</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: Featured Offerings */}
            <section className="container section-spacing bg-muted">
                <h2 className="text-center" style={{ marginBottom: '40px' }}>Current Curated Itineraries</h2>

                <div className="offerings-grid">

                    <div className="offering-card sharp-card">
                        <img src={petraImg} alt="The Treasury at Petra" className="card-top-img" />
                        <div className="card-body">
                            <h3>The Historical Traverse</h3>
                            <p>
                                A 10-day comprehensive survey of Jordan's major historical epochs, from Roman
                                ruins in Jerash to the Nabatean capital of Petra.
                            </p>
                            <div className="card-footer">
                                <Link to="/tours" className="btn-secondary">View Schedule</Link>
                            </div>
                        </div>
                    </div>

                    <div className="offering-card sharp-card">
                        <img src={wadiRumImg} alt="Wadi Rum desert" className="card-top-img" />
                        <div className="card-body">
                            <h3>The Southern Desert Expedition</h3>
                            <p>
                                A 5-day focused itinerary exploring the geological and historical significance
                                of the Wadi Rum protected area and the Red Sea port of Aqaba.
                            </p>
                            <div className="card-footer">
                                <Link to="/tours" className="btn-secondary">View Schedule</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default HomePage;
