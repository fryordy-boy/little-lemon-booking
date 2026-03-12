import { BookingFormData, FormErrors, TimeSlot, BookingConfirmation } from '../types/booking';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= 2 && /^[a-zA-Zа-яА-Я\s\-']+$/.test(name);
};

export const validateDate = (date: string): boolean => {
  if (!date) return false;
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

export const validateGuests = (guests: number): boolean => {
  return guests >= 1 && guests <= 10;
};

export const generateTimeSlots = (): string[] => {
  const slots: string[] = [];
  const openingHour = 11;
  const closingHour = 22;
  
  for (let hour = openingHour; hour < closingHour; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
    slots.push(`${hour.toString().padStart(2, '0')}:30`);
  }
  
  return slots;
};

export const validateForm = (formData: BookingFormData): FormErrors => {
  const errors: FormErrors = {};

  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (!validateName(formData.name)) {
    errors.name = 'Name must be at least 2 characters and contain only letters';
  }

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.phone.trim()) {
    errors.phone = 'Phone is required';
  } else if (!validatePhone(formData.phone)) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits)';
  }

  if (!formData.date) {
    errors.date = 'Date is required';
  } else if (!validateDate(formData.date)) {
    errors.date = 'Date cannot be in the past';
  }

  if (!formData.time) {
    errors.time = 'Time is required';
  }

  if (!formData.guests || formData.guests < 1) {
    errors.guests = 'Minimum 1 guest is required';
  } else if (formData.guests > 10) {
    errors.guests = 'Maximum 10 guests allowed';
  }

  return errors;
};

export const formatBookingData = (data: BookingFormData): string => {
  const formattedDate = new Date(data.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const occasionText = data.occasion ? ` (${data.occasion})` : '';
  const requestsText = data.specialRequests ? `\nSpecial requests: ${data.specialRequests}` : '';

  return `
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Date: ${formattedDate}
Time: ${data.time}
Guests: ${data.guests}${occasionText}${requestsText}
  `.trim();
};

export const generateBookingConfirmation = (
  formData: BookingFormData
): BookingConfirmation => {
  return {
    id: `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: formData.name,
    email: formData.email,
    date: formData.date,
    time: formData.time,
    guests: formData.guests,
    occasion: formData.occasion,
    specialRequests: formData.specialRequests,
    createdAt: new Date()
  };
};
