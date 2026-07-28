import React from 'react';
import abuBakarPhoto from '../assets/abu-bakar.png';
import './About.css';

const About = () => {
  return (
    <main className="about-page container">
      {/* 1. Header */}
      <header className="about-header">
        <span className="label-md about-tag">Our Chronicle</span>
        <h1 className="display-xl">For the Curious Traveler</h1>
        <p className="body-lg about-subtitle">
          Discover why we explore the hidden pathways, secret courtyards, and forgotten pages of history.
        </p>
      </header>

      {/* 2. Brand Story Section (Asymmetric Grid) */}
      <section className="about-story">
        <div className="story-grid">
          <div className="story-image-col">
            <img 
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80" 
              alt="Discerning traveler reading a map in an old city street" 
              className="story-image"
            />
          </div>
          <div className="story-content-col">
            <h2 className="headline-lg story-title">A Different Pace of Discovery</h2>
            <p className="body-lg story-lead">
              CityTales was born out of frustration with conventional tourism—the megaphone-wielding guides, the rigid schedules, and the superficial checklists of crowded monuments.
            </p>
            <p className="body-md text-muted">
              We believe a city cannot be understood in broad strokes. It must be read like a collection of short stories. It is found in the quiet residential alleys, the centuries-old artisan shops, and the plaques dedicated to writers long gone.
            </p>
            <p className="body-md text-muted">
              By combining high-quality audio journalism, deep archival research, and the freedom of self-guided walks, we put the key to the city back in your hands. You walk when you want, stop where you want, and listen to authentic narratives curated by local writers and historians.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Mission / Value Props */}
      <section className="about-values">
        <div className="values-header">
          <span className="label-md">Our Pillars</span>
          <h2 className="headline-lg">How We Storytell</h2>
        </div>

        <div className="values-grid">
          {/* Pillar 1 */}
          <div className="value-card">
            <span className="value-number display-xl">01</span>
            <h3 className="headline-sm value-title">Authentic Local Narrative</h3>
            <p className="body-md text-muted">
              Our guides are researched and written by neighborhood historians, journalists, and writers who live in and love the streets they write about. No generic copy-pastes.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="value-card">
            <span className="value-number display-xl">02</span>
            <h3 className="headline-sm value-title">Self-Guided Liberation</h3>
            <p className="body-md text-muted">
              Bypass the stress of group schedules. Simply download the walk, plug in your headphones, and explore at your own pace. Stop for coffee, take detours, start at dawn or dusk.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="value-card">
            <span className="value-number display-xl">03</span>
            <h3 className="headline-sm value-title">Micro-History Focus</h3>
            <p className="body-md text-muted">
              We look past the towering monuments to find the human-scale stories. Discover the origin of a neighborhood bakery, the location of a historic speakeasy, or a poet\'s favorite bench.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Team / Founders */}
      <section className="about-team">
        <div className="team-header">
          <span className="label-md">The Editors</span>
          <h2 className="headline-lg">Who We Are</h2>
        </div>

        <div className="team-grid">
          {/* Member 1 (Abu Bakar Huzaifa) */}
          <a 
            href="https://linkedin.com/in/abubakarhuzaifa" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="team-card-link"
          >
            <div className="team-card">
              <div className="team-image-wrapper">
                <img 
                  src={abuBakarPhoto} 
                  alt="Abu Bakar Huzaifa, Founder & Lead Developer of CityTales" 
                  className="team-image"
                />
              </div>
              <div className="team-info">
                <h3 className="headline-sm team-name">Abu Bakar Huzaifa</h3>
                <span className="label-sm team-role">Founder & Lead Developer</span>

                <p className="body-md text-muted team-bio">
                  The visionary software architect and creative technologist behind CityTales. Abu Bakar designed and engineered the entire narrative platform, combining digital storytelling with high-fidelity web experiences to map the history of cities.
                </p>
              </div>
            </div>
          </a>
        </div>
      </section>
    </main>
  );
};

export default About;
