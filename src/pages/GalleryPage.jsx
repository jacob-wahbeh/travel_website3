import React, { useState } from 'react';
import './GalleryPage.css';
import { galleryImages, categories } from '../data/gallery';

// Option 6: A rigid, unyielding square grid. It should look like an archeological 
// or historical archive, not a Pinterest board.
const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const filteredImages = activeCategory === 'All'
        ? galleryImages
        : galleryImages.filter(img => img.category === activeCategory);

    const openLightbox = (index) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);
    const nextImage = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    };
    const prevImage = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    };

    return (
        <div className="gallery-classic">

            {/* Archive Header */}
            <section className="container" style={{ marginTop: '40px' }}>
                <div className="archive-header-plate">
                    <h1>Trip Gallery</h1>
                    <p className="banner-intro">
                        A collection of photographs from our various tour destinations.
                        Select a category below to filter the images.
                    </p>
                </div>
            </section>

            {/* Classic Tab Filters */}
            <section className="container">
                <div className="archive-filters">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </section>

            <hr className="classic-rule container" />

            {/* Rigid Square Grid */}
            <section className="container section-spacing">
                <div className="archive-grid">
                    {filteredImages.map((image, index) => (
                        <div
                            key={image.id}
                            className="archive-item sharp-img"
                            onClick={() => openLightbox(index)}
                            title={`View: ${image.title}`}
                        >
                            <img src={image.src} alt={image.alt} loading="lazy" />
                            <div className="archive-label">{image.title}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Basic Lightbox */}
            {lightboxIndex !== null && (
                <div className="basic-lightbox" onClick={closeLightbox}>
                    <button className="lightbox-nav-btn prev" onClick={prevImage}>&larr;</button>

                    <div className="lightbox-content-box" onClick={(e) => e.stopPropagation()}>
                        <div className="lightbox-image-wrapper sharp-img">
                            <img
                                src={filteredImages[lightboxIndex].src}
                                alt={filteredImages[lightboxIndex].alt}
                            />
                        </div>
                        <div className="lightbox-caption-plate">
                            <h3>{filteredImages[lightboxIndex].title}</h3>
                            <p><strong>Location:</strong> {filteredImages[lightboxIndex].location}</p>
                            <button className="btn-secondary close-btn" onClick={closeLightbox}>Close Viewer</button>
                        </div>
                    </div>

                    <button className="lightbox-nav-btn next" onClick={nextImage}>&rarr;</button>
                </div>
            )}

        </div>
    );
};

export default GalleryPage;
