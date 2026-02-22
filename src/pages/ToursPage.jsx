import React from 'react';
import { Link } from 'react-router';
import './ToursPage.css';
import { tours } from '../data/tours';

// Option 6: Tours are presented as a strict list/tabular data, not bouncy cards.
const ToursPage = () => {
    return (
        <div className="tours-classic">

            {/* Page Header Plate */}
            <section className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <div className="page-header-plate">
                    <h1>Our Guided Tours</h1>
                    <p className="banner-intro">
                        Review our upcoming guided tours. We offer fixed departure dates for a
                        structured, hassle-free travel experience.
                    </p>
                </div>
            </section>

            <hr className="classic-rule container" />

            {/* Strict Tabular Tour List */}
            <section className="container section-spacing">
                <div className="tour-list-container">

                    {tours.map((tour) => (
                        <div key={tour.id} className="tour-row sharp-card">

                            <div className="tour-row-image sharp-img">
                                <img src={tour.images.hero} alt={`Thumbnail for ${tour.title}`} />
                            </div>

                            <div className="tour-row-data">
                                <h2 className="tour-title">{tour.title}</h2>
                                <div className="tour-specs">
                                    <span className="spec-item"><strong>Duration:</strong> {tour.duration.days} Days / {tour.duration.nights} Nights</span>
                                    <span className="spec-item"><strong>Fixed Cost:</strong> ${tour.pricing.shared} USD (Shared)</span>
                                    <span className="spec-item"><strong>Destinations:</strong> {tour.destinations.join(' • ')}</span>
                                </div>

                                <p className="tour-abstract">
                                    <strong>Overview:</strong> {tour.subtitle}. This guided tour offers a comprehensive look at the region's top sights.
                                </p>

                                <div className="tour-departures">
                                    <strong>Upcoming Fixed Departures:</strong>
                                    <ul>
                                        {tour.departures.map((dep, index) => (
                                            <li key={index}>
                                                {new Date(dep.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })} —
                                                <em> {dep.spotsRemaining} out of {dep.spotsTotal} spots available.</em>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="tour-actions">
                                    <Link to={`/tours/${tour.id}`} className="btn-primary">View Full Itinerary</Link>
                                    <a href={tour.expediaUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ marginLeft: '12px' }}>
                                        Book External
                                    </a>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </section>

        </div>
    );
};

export default ToursPage;
