import React from 'react';

interface HeaderProps {
  currentPage: string;
  navigateTo: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, navigateTo }) => {
  const navItems = [
    { id: 'home', label: 'Home', ariaLabel: 'Navigate to home page' },
    { id: 'booking', label: 'Book a Table', ariaLabel: 'Navigate to booking form' },
    { id: 'about', label: 'About', ariaLabel: 'Learn more about the restaurant' },
    { id: 'contact', label: 'Contact', ariaLabel: 'View contact information' }
  ];

  return (
    <header className="header" role="banner">
      <div className="header-content">
        <a 
          href="#home" 
          className="logo" 
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          aria-label="Little Lemon Restaurant - Home page"
        >
          <span className="logo-icon">🍋</span>
          Little Lemon
        </a>
        
        <nav role="navigation" aria-label="Main navigation">
          <ul className="nav">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                  aria-label={item.ariaLabel}
                  aria-current={currentPage === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
