import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import MainPage from './components/MainPage';
import BookingPage from './components/BookingPage';

type PageType = 'home' | 'booking' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const navigateTo = (page: string) => {
    const validPage = page as PageType;
    setCurrentPage(validPage);
    // Update URL for better navigation
    window.history.pushState({}, '', `/${page === 'home' ? '' : page}`);
  };

  const renderMainContent = () => {
    switch (currentPage) {
      case 'home':
        return <MainPage navigateTo={navigateTo} />;
      case 'booking':
        return <BookingPage navigateTo={navigateTo} />;
      case 'about':
        return (
          <main className="main">
            <section className="section" aria-labelledby="about-title">
              <h1 id="about-title" className="section-title">About Little Lemon</h1>
              <div className="hero-section">
                <div className="hero-content">
                  <p className="subtitle">
                    Learn more about our history, philosophy, and team
                  </p>
                </div>
              </div>
            </section>
            
            <section className="section" aria-labelledby="story-title">
              <h2 id="story-title" className="section-title">Our Story</h2>
              <div className="features-grid">
                <article className="feature-card">
                  <h3>Our Heritage</h3>
                  <p>
                    Little Lemon was founded in 2013 by two friends - chef Marco and 
                    sommelier Adrian, who dreamed of creating a place where Mediterranean 
                    cuisine meets contemporary art.
                  </p>
                </article>
                <article className="feature-card">
                  <h3>Our Philosophy</h3>
                  <p>
                    The name "Little Lemon" symbolizes freshness, brightness, and lightness, 
                    which we strive to bring to every dish and the atmosphere of the restaurant.
                  </p>
                </article>
                <article className="feature-card">
                  <h3>Our Achievement</h3>
                  <p>
                    Over the years, we have become one of Chicago's most popular restaurants, 
                    receiving many awards and recognition from critics and guests.
                  </p>
                </article>
              </div>
            </section>
          </main>
        );
      case 'contact':
        return (
          <main className="main">
            <section className="section" aria-labelledby="contact-title">
              <h1 id="contact-title" className="section-title">Contact</h1>
              <div className="hero-section">
                <div className="hero-content">
                  <p className="subtitle">
                    We are always happy to answer your questions and accept bookings
                  </p>
                </div>
              </div>
            </section>
            
            <section className="section" aria-labelledby="contact-info-title">
              <h2 id="contact-info-title" className="section-title">How to Find Us</h2>
              <div className="features-grid">
                <article className="feature-card">
                  <h3>📍 Address</h3>
                  <p>123 Main St, Chicago, IL</p>
                  <p>Nearest metro: Washington</p>
                  <p>5 minutes walk from metro</p>
                </article>
                
                <article className="feature-card">
                  <h3>📞 Phone</h3>
                  <p><a href="tel:+15551234567">+1 (555) 123-4567</a></p>
                  <p>Daily from 10:00 to 23:00</p>
                </article>
                
                <article className="feature-card">
                  <h3>✉️ Email</h3>
                  <p><a href="mailto:info@littlelemon.com">info@littlelemon.com</a></p>
                  <p>For questions and suggestions</p>
                </article>
                
                <article className="feature-card">
                  <h3>🕐 Opening Hours</h3>
                  <p>Mon-Thu: 11:00 - 22:00</p>
                  <p>Fri-Sat: 11:00 - 23:00</p>
                  <p>Sun: 12:00 - 21:00</p>
                </article>
              </div>
            </section>
          </main>
        );
      default:
        return <MainPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} navigateTo={navigateTo} />
      {renderMainContent()}
      <Footer />
    </div>
  );
};

export default App;
