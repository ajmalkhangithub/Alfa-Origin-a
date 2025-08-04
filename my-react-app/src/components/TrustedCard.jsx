import React from 'react';
import './Trusted.css';

const TrustedCard = ({ image, name, rating, description }) => {
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  
  return (
    <div className='trusted-section-card' >
      <div className='c-image'>
        <img src={image} alt={name} className='card-image' />
        <div className='card-text'>
          <div className='card-name'>{name}</div>
          <div className='card-rating'>{stars}</div>
        </div>
      </div>
      <p className='card-description'>{description}</p>
    </div>
  );
};

export default TrustedCard;
