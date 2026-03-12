import React from 'react';
import sectionHeroImg from '../assets/img/section-hero-img.webp';

interface MainPageProps {
  navigateTo: (page: string) => void;
}

const MainPage: React.FC<MainPageProps> = ({ navigateTo }) => {
  const features = [
    {
      icon: '🍽️',
      title: 'Author\'s Cuisine',
      description: 'Dishes from our chef using the best ingredients and creative techniques'
    },
    {
      icon: '🥂',
      title: 'Great Atmosphere',
      description: 'Cozy ambiance for romantic dinners and business meetings'
    },
    {
      icon: '👨‍🍳',
      title: 'Professional Service',
      description: 'Attentive staff and high level of service'
    },
    {
      icon: '🌿',
      title: 'Fresh Products',
      description: 'Only seasonal and organic products from trusted suppliers'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Excellent restaurant! The food is amazing, the atmosphere is very cozy. I will definitely come back again!',
      date: '2 weeks ago'
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'Had a business dinner here. Everything went perfectly. I recommend for important meetings.',
      date: '1 month ago'
    },
    {
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'Celebrated a birthday here. Everything was at the highest level. Thanks to the staff!',
      date: '3 weeks ago'
    }
  ];

  return (
    <main className="main">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title">Welcome to Little Lemon</h1>
          <p className="subtitle">
            Where Mediterranean cuisine meets contemporary art in the heart of Chicago
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => navigateTo('booking')}
            aria-label="Navigate to booking form"
          >
            Book a Table
          </button>
        </div>
        <div className="hero-image">
          <img 
            src={sectionHeroImg} 
            alt="Little Lemon Restaurant" 
          />
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <h2 id="features-title" className="section-title">Why Choose Us</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <article key={index} className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="testimonials-title">
        <h2 id="testimonials-title" className="section-title">Guest Reviews</h2>
        <div className="features-grid">
          {testimonials.map((testimonial, index) => (
            <article key={index} className="feature-card">
              <div className="testimonial-header">
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <time dateTime={testimonial.date}>{testimonial.date}</time>
                </div>
                <div className="testimonial-rating" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={i < testimonial.rating ? 'star filled' : 'star'}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <blockquote className="testimonial-text">
                "{testimonial.text}"
              </blockquote>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default MainPage;
