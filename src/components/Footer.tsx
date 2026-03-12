import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Opening Hours',
      links: [
        { text: 'Mon-Thu: 11:00 - 22:00', href: '#' },
        { text: 'Fri-Sat: 11:00 - 23:00', href: '#' },
        { text: 'Sun: 12:00 - 21:00', href: '#' }
      ]
    },
    {
      title: 'Contact',
      links: [
        { text: '📞 +1 (555) 123-4567', href: 'tel:+15551234567' },
        { text: '✉️ info@littlelemon.com', href: 'mailto:info@littlelemon.com' },
        { text: '📍 123 Main St, Chicago, IL', href: '#' }
      ]
    },
    {
      title: 'Social Media',
      links: [
        { text: 'Facebook', href: '#' },
        { text: 'Instagram', href: '#' },
        { text: 'Twitter', href: '#' }
      ]
    }
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        {footerSections.map((section, index) => (
          <div key={index} className="footer-section">
            <h3>{section.title}</h3>
            <ul className="footer-links">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  {link.href.startsWith('tel:') || link.href.startsWith('mailto:') ? (
                    <a href={link.href} aria-label={`Contact: ${link.text}`}>
                      {link.text}
                    </a>
                  ) : (
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        // Handle navigation or other actions
                      }}
                      aria-label={link.text}
                    >
                      {link.text}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
