import React from 'react';
import './App.css';
import Header from './components/Header';
import Services from './components/Services';
import CTA from './components/CTA';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Services />
      <CTA />
      <LeadForm />
      <Footer />
    </div>
  );
}

export default App;
