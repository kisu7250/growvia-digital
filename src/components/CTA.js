import React from 'react';

function CTA() {
  return (
    <section className="section" id="contact">
      <h2>Get your first 10 leads FREE</h2>
      <a
        href="https://wa.me/919638393858" // your WhatsApp number
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className="btn-whatsapp">DM / WhatsApp Now</button>
      </a>
    </section>
  );
}

export default CTA;
