import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TourCard from '../components/TourCard';
import Button from '../components/Button';
import { toursData } from '../data/toursData';
import './Tours.css';

const Tours = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const activeTourId = searchParams.get('tour');
  const activeTour = toursData.find(t => t.id === activeTourId);

  const cities = ['All', ...new Set(toursData.map(t => t.city))];
  const categories = ['All', ...new Set(toursData.map(t => t.category))];

  useEffect(() => {
    if (activeTour) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeTour]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeTourId) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTourId]);

  const handleOpenModal = (tourId) => {
    setSearchParams({ tour: tourId });
  };

  const handleCloseModal = () => {
    setSearchParams({});
  };

  const filteredTours = toursData
    .filter(tour => {
      const matchCity = selectedCity === 'All' || tour.city === selectedCity;
      const matchCategory = selectedCategory === 'All' || tour.category === selectedCategory;
      return matchCity && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <main className="tours-page container">
      {/* Page Header */}
      <header className="tours-header">
        <span className="label-md tours-tag">Narrative Index</span>
        <h1 className="display-xl">Explore the Archive</h1>
        <p className="body-lg tours-subtitle">
          Select a self-guided walk and hear the forgotten chronicles, architectural marvels, and cultural milestones of each neighborhood.
        </p>
      </header>

      {/* Filter and Sort UI */}
      <section className="filter-section">
        <div className="filter-group">
          {/* City Filter */}
          <div className="filter-item">
            <label className="label-sm select-label">City</label>
            <select 
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)}
              className="filter-select"
            >
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Category Filter Chips */}
          <div className="filter-item">
            <label className="label-sm select-label">Category</label>
            <div className="category-chips">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`chip label-sm ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="sort-group">
          <label className="label-sm select-label">Sort By</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="tours-grid-section">
        {filteredTours.length > 0 ? (
          <div className="tours-grid">
            {filteredTours.map((tour) => (
              <TourCard 
                key={tour.id} 
                tour={tour} 
                onClick={() => handleOpenModal(tour.id)} 
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3 className="headline-sm">No Walks Found</h3>
            <p className="body-md text-muted">
              We haven\'t indexed walks for this combination yet. Try selecting other filters.
            </p>
            <Button onClick={() => { setSelectedCity('All'); setSelectedCategory('All'); }} variant="secondary">
              Reset Filters
            </Button>
          </div>
        )}
      </section>

      {/* Tour Detail Modal Overlay */}
      {activeTour && (
        <div className="modal-overlay" onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              className="modal-close" 
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Modal Grid */}
            <div className="modal-grid">
              {/* Left Column: Image & Details */}
              <div className="modal-visual-col">
                <img src={activeTour.image} alt={activeTour.title} className="modal-image" />
                <div className="modal-meta-box">
                  <div className="modal-price-card">
                    <span className="label-sm">Price</span>
                    <span className="modal-price-value">${activeTour.price}</span>
                    <span className="label-sm">Per Walk Download</span>
                  </div>
                  <div className="modal-rating-card">
                    <span className="label-sm">Rating</span>
                    <span className="modal-rating-value">{activeTour.rating.toFixed(2)} / 5</span>
                    <span className="modal-rating-count">Based on verified reviews</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative Copy */}
              <div className="modal-text-col">
                <div className="modal-header-meta label-sm">
                  <span className="modal-city">{activeTour.city}</span>
                  <span className="modal-category-chip">{activeTour.category}</span>
                  <span className="modal-duration">{activeTour.duration}</span>
                </div>
                
                <h2 className="headline-md modal-title">{activeTour.title}</h2>
                <p className="body-md modal-description">{activeTour.description}</p>
                
                {/* Highlights */}
                <div className="modal-section">
                  <h4 className="label-md modal-section-title">Highlights</h4>
                  <ul className="modal-highlights-list">
                    {activeTour.highlights.map((h, index) => (
                      <li key={index} className="body-md highlight-item">
                        <span className="highlight-bullet">&bull;</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Itinerary Timeline */}
                <div className="modal-section">
                  <h4 className="label-md modal-section-title">Walk Itinerary</h4>
                  <div className="modal-timeline">
                    {activeTour.itinerary.map((step, index) => (
                      <div key={index} className="timeline-step">
                        <div className="timeline-marker">
                          <span className="label-sm marker-time">{step.time}</span>
                          <div className="marker-line"></div>
                        </div>
                        <div className="timeline-content">
                          <h5 className="label-md timeline-step-title">{step.title}</h5>
                          <p className="body-md timeline-step-desc">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  <Button onClick={() => alert(`Purchased walk: ${activeTour.title}`)} variant="primary">
                    Download Guide (${activeTour.price})
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Tours;
