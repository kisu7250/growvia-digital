import React from 'react';
import websiteDesign from '../assets/website-design.jpg';
import instagramGrowth from '../assets/instagram-growth.jpg';
import leadGeneration from '../assets/lead-generation.jpg';

function Services() {
  return (
    <section className="section">
      <h2>Our Services</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div className="card service1">
          <img src={websiteDesign} alt="Website Design" />
          <h3>Website Design</h3>
          <p>Modern, mobile-friendly websites starting ₹9,999</p>
        </div>
        <div className="card service2">
          <img src={instagramGrowth} alt="Instagram Growth" />
          <h3>Instagram Growth</h3>
          <p>Daily reels, strategy & lead-focused content ₹15,000/month</p>
        </div>
        <div className="card service3">
          <img src={leadGeneration} alt="Lead Generation" />
          <h3>Lead Generation</h3>
          <p>Get quality leads that convert. Combo package ₹24,999</p>
        </div>
      </div>
    </section>
  );
}

export default Services;
