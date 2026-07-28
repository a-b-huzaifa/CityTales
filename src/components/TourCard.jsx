import React from 'react';
import './TourCard.css';

const TourCard = ({ tour, onClick }) => {
  const { title, city, image, duration, price, rating, category } = tour;

  return (
    <article className="tour-card" onClick={onClick}>
      <div className="tour-card-image-wrapper">
        <img src={image} alt={title} className="tour-card-image" loading="lazy" />
        {category && (
          <span className="tour-card-tag label-sm">{category}</span>
        )}
      </div>
      <div className="tour-card-content">
        <div className="tour-card-meta label-sm">
          <span className="tour-card-city">{city}</span>
          <span className="tour-card-dot">&middot;</span>
          <span className="tour-card-duration">{duration}</span>
        </div>
        <h3 className="tour-card-title headline-sm">{title}</h3>
        <div className="tour-card-footer">
          <div className="tour-card-price-block">
            <span className="tour-card-price-label label-sm">From</span>
            <span className="tour-card-price">${price}</span>
          </div>
          <div className="tour-card-rating">
            <span className="tour-card-star" aria-hidden="true">&#9733;</span>
            <span className="tour-card-rating-val label-sm">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default TourCard;
