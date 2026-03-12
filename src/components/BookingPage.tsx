import React from 'react';
import BookingForm from './BookingForm';
import { BookingFormData } from '../types/booking';

interface BookingPageProps {
  navigateTo: (page: string) => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ navigateTo }) => {
  const handleBookingSubmit = (bookingData: BookingFormData) => {
    console.log('Booking submitted:', bookingData);
    // In a real app, this would send data to the server
  };

  return (
    <main className="main">
      <section className="section" aria-labelledby="booking-hero-title">
        <div className="hero-section">
          <div className="hero-content">
            <h1 id="booking-hero-title" className="section-title">
              Book a Table
            </h1>
            <p className="subtitle">
              We are delighted to welcome you to Little Lemon! Fill out the form below, 
              and we will book the perfect table for you.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="booking-form-title">
        <h2 id="booking-form-title" className="sr-only">
          Table booking form
        </h2>
        
        <div className="booking-info">
          <div className="feature-card">
            <h3>Booking Information</h3>
            <ul>
              <li>Bookings are accepted 24 hours before the visit</li>
              <li>Minimum number of guests: 1 person</li>
              <li>Maximum number of guests: 10 people</li>
              <li>If you are more than 15 minutes late, the table may be given to other guests</li>
              <li>Cancellation is possible no later than 2 hours before the visit</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3>Opening Hours</h3>
            <div className="hours-grid">
              <div className="hours-item">
                <span className="hours-day">Monday - Thursday</span>
                <span className="hours-time">11:00 - 22:00</span>
              </div>
              <div className="hours-item">
                <span className="hours-day">Friday - Saturday</span>
                <span className="hours-time">11:00 - 23:00</span>
              </div>
              <div className="hours-item">
                <span className="hours-day">Sunday</span>
                <span className="hours-time">12:00 - 21:00</span>
              </div>
            </div>
          </div>

          <div className="feature-card">
            <h3>Contact Information</h3>
            <div className="contact-info">
              <p>📞 <a href="tel:+15551234567">+1 (555) 123-4567</a></p>
              <p>✉️ <a href="mailto:info@littlelemon.com">info@littlelemon.com</a></p>
              <p>📍 123 Main St, Chicago, IL</p>
            </div>
            <p className="contact-note">
              If you have special requests or questions, 
              please contact us directly.
            </p>
          </div>
        </div>

        <BookingForm onSubmit={handleBookingSubmit} />
      </section>
    </main>
  );
};

export default BookingPage;
