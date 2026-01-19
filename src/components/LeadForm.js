import React, { useState } from 'react';

function LeadForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello! My name is ${name}. Email: ${email}. Message: ${message}`;
    const whatsappURL = `https://wa.me/919638393858?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <section className="section leadform-section" id="leadform">
      <h2>Send us a Message</h2>
      <form onSubmit={handleSubmit} className="leadform">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" className="btn-whatsapp">
          Send via WhatsApp
        </button>
      </form>
    </section>
  );
}

export default LeadForm;
