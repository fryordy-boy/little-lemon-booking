import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookingForm from '../BookingForm';

// Mock SweetAlert2
jest.mock('sweetalert2', () => ({
  fire: jest.fn()
}));

import Swal from 'sweetalert2';

describe('BookingForm Component', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    Swal.fire = jest.fn().mockResolvedValue({ isConfirmed: true });
  });

  test('renders all form fields', () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    // Check for all required fields
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument();
  });

  test('shows validation errors for empty required fields', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /book a table/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/phone is required/i)).toBeInTheDocument();
      expect(screen.getByText(/date is required/i)).toBeInTheDocument();
      expect(screen.getByText(/time is required/i)).toBeInTheDocument();
    });
  });

  test('validates email format', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.blur(emailInput);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  test('validates phone format', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const phoneInput = screen.getByLabelText(/phone/i);
    fireEvent.change(phoneInput, { target: { value: '123' } });
    fireEvent.blur(phoneInput);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid phone number/i)).toBeInTheDocument();
    });
  });

  test('validates name format', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const nameInput = screen.getByLabelText(/name/i);
    fireEvent.change(nameInput, { target: { value: 'A' } });
    fireEvent.blur(nameInput);
    
    await waitFor(() => {
      expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
    });
  });

  test('validates date is not in the past', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    // Get yesterday's date
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toISOString().split('T')[0];
    
    const dateInput = screen.getByLabelText(/date/i);
    fireEvent.change(dateInput, { target: { value: yesterdayString } });
    fireEvent.blur(dateInput);
    
    await waitFor(() => {
      expect(screen.getByText(/date cannot be in the past/i)).toBeInTheDocument();
    });
  });

  test('validates guests count', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const guestsInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '0' } });
    fireEvent.blur(guestsInput);
    
    await waitFor(() => {
      expect(screen.getByText(/minimum 1 guest is required/i)).toBeInTheDocument();
    });
  });

  test('clears error when user starts typing', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    const nameInput = screen.getByLabelText(/name/i);
    fireEvent.blur(nameInput); // Trigger blur on empty field
    
    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    });
    
    fireEvent.change(nameInput, { target: { value: 'John' } });
    expect(screen.queryByText(/name is required/i)).not.toBeInTheDocument();
  });

  test('submits form with valid data', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    // Fill form with valid data
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/phone/i), { target: { value: '+15551234567' } });
    
    // Set future date
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: dateString } });
    
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '12:00' } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
    
    const submitButton = screen.getByRole('button', { name: /book a table/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith({
        icon: 'success',
        title: 'Booking Confirmed!',
        html: expect.stringContaining('Thank you for your choice!'),
        confirmButtonColor: '#f4ce14',
        confirmButtonText: 'Great!'
      });
    });
  });

  test('resets form after successful submission', async () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    
    // Mock successful submission
    Swal.fire = jest.fn().mockResolvedValue({ isConfirmed: true });
    
    const submitButton = screen.getByRole('button', { name: /book a table/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByLabelText(/name/i)).toHaveValue('');
      expect(screen.getByLabelText(/email/i)).toHaveValue('');
    });
  });

  test('has proper accessibility attributes', () => {
    render(<BookingForm onSubmit={mockOnSubmit} />);
    
    // Check for required attributes
    expect(screen.getByLabelText(/name/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/phone/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/time/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute('aria-required', 'true');
    
    // Check for proper form structure
    expect(screen.getByRole('form')).toBeInTheDocument();
  });
});
