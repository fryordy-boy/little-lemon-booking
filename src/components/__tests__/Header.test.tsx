import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../Header';

describe('Header Component', () => {
  const mockNavigateTo = jest.fn();

  beforeEach(() => {
    mockNavigateTo.mockClear();
  });

  test('renders header with logo and navigation', () => {
    render(<Header currentPage="home" navigateTo={mockNavigateTo} />);
    
    // Check if logo is rendered
    const logo = screen.getByRole('link', { name: /little lemon restaurant/i });
    expect(logo).toBeInTheDocument();
    
    // Check if navigation items are rendered
    const navItems = ['Home', 'Book a Table', 'About', 'Contact'];
    navItems.forEach(item => {
      expect(screen.getByRole('button', { name: item })).toBeInTheDocument();
    });
  });

  test('highlights current page in navigation', () => {
    render(<Header currentPage="booking" navigateTo={mockNavigateTo} />);
    
    const bookingButton = screen.getByRole('button', { name: 'Book a Table' });
    expect(bookingButton).toHaveClass('active');
  });

  test('calls navigateTo when navigation item is clicked', () => {
    render(<Header currentPage="home" navigateTo={mockNavigateTo} />);
    
    const bookingButton = screen.getByRole('button', { name: 'Book a Table' });
    fireEvent.click(bookingButton);
    
    expect(mockNavigateTo).toHaveBeenCalledWith('booking');
  });

  test('calls navigateTo when logo is clicked', () => {
    render(<Header currentPage="home" navigateTo={mockNavigateTo} />);
    
    const logo = screen.getByRole('link', { name: /little lemon restaurant/i });
    fireEvent.click(logo);
    
    expect(mockNavigateTo).toHaveBeenCalledWith('home');
  });

  test('has proper accessibility attributes', () => {
    render(<Header currentPage="home" navigateTo={mockNavigateTo} />);
    
    // Check for proper ARIA attributes
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
    
    const nav = screen.getByRole('navigation', { name: /main navigation/i });
    expect(nav).toBeInTheDocument();
    
    // Check for aria-current on active page
    const homeButton = screen.getByRole('button', { name: 'Home' });
    expect(homeButton).toHaveAttribute('aria-current', 'page');
  });
});
