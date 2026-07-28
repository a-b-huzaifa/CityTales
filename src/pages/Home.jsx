import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroScroll from '../components/HeroScroll';
import TourCard from '../components/TourCard';
import Button from '../components/Button';
import { toursData } from '../data/toursData';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const navigate = useNavigate();
  const introRef = useRef(null);
  const featuredRef = useRef(null);
  const ctaRef = useRef(null);

  const featuredTours = toursData.slice(0, 3);

  useEffect(() => {
    const introElements = introRef.current.querySelectorAll('.animate-fade');
    gsap.fromTo(
      introElements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 80%',
        },
      }
    );

    const tourCards = featuredRef.current.querySelectorAll('.featured-tour-item');
    gsap.fromTo(
      tourCards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featuredRef.current,
          start: 'top 75%',
        },
      }
    );

    const ctaContent = ctaRef.current.querySelectorAll('.animate-cta');
    gsap.fromTo(
      ctaContent,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  const handleTourClick = (tourId) => {
    // Route to tours catalog and open the specific tour modal via query param
    navigate(`/tours?tour=${tourId}`);
  };

  return (
    <div className="home-page">
      {/* 1. Hero Scroll Canvas Animation */}
      <HeroScroll />

      {/* 2. Intro Section */}
      <section ref={introRef} id="intro" className="home-intro container">
        <div className="intro-grid">
          <div className="intro-title-col">
            <span className="intro-tag label-md animate-fade">Our Philosophy</span>
            <h2 className="headline-lg animate-fade">Every street has a story.</h2>
          </div>
          <div className="intro-desc-col">
            <p className="body-lg animate-fade">
              CityTales is an editorial archive of self-guided exploration. We bypass the obvious monuments to uncover the hidden histories, literary haunts, and architectural micro-narratives that define the true soul of a city.
            </p>
            <p className="body-md text-muted animate-fade">
              We design walks for the independent traveler—those who prefer a slower pace, a higher degree of curation, and the freedom to pause for an espresso or reflection at a moment\'s notice.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider container"><hr /></div>

      {/* 3. Featured Tours Preview */}
      <section ref={featuredRef} className="home-featured container">
        <div className="featured-header">
          <div>
            <span className="label-md">Curated Journeys</span>
            <h2 className="headline-lg">Featured Narratives</h2>
          </div>
          <Button to="/tours" variant="secondary" className="desktop-only-btn">
            View All Walks
          </Button>
        </div>

        <div className="featured-grid">
          {featuredTours.map((tour) => (
            <div key={tour.id} className="featured-tour-item">
              <TourCard tour={tour} onClick={() => handleTourClick(tour.id)} />
            </div>
          ))}
        </div>

        <div className="mobile-only-btn-wrapper">
          <Button to="/tours" variant="secondary">
            View All Walks
          </Button>
        </div>
      </section>

      {/* 4. CTA Section */}
      <section ref={ctaRef} className="home-cta-section container">
        <div className="cta-box">
          <span className="label-md animate-cta">Start Your Walk</span>
          <h2 className="headline-lg animate-cta">Ready to read the city?</h2>
          <p className="body-lg animate-cta">
            Download our curated walks, plug in your headphones, and let the streets unveil their secret chronicles.
          </p>
          <div className="animate-cta">
            <Button to="/tours" variant="primary">
              Explore Our Walks
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
