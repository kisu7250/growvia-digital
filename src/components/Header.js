import React from 'react';
import heroBg from '../assets/hero-bg.jpg'; // <- Put your image here in src/assets/

function Header() {
  return (
    <header className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <h1>Grow Your Business Online 🚀</h1>
      <p>Websites • Instagram Growth • Lead Generation</p>
      <div>
        <a href="#contact">
          <button className="btn-primary">Get Free Audit</button>
        </a>
        <a href="https://wa.me/919638393858">
          <button className="btn-whatsapp">WhatsApp Now</button>
        </a>
      </div>
    </header>
  );
}

export default Header;
