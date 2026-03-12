import { 
  validateEmail, 
  validatePhone, 
  validateName, 
  validateDate, 
  validateGuests, 
  validateForm, 
  generateTimeSlots,
  formatBookingData 
} from '../validation';
import { BookingFormData } from '../../types/booking';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    test('returns true for valid email addresses', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
      expect(validateEmail('user+tag@example.org')).toBe(true);
    });

    test('returns false for invalid email addresses', () => {
      expect(validateEmail('')).toBe(false);
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('test.example.com')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    test('returns true for valid phone numbers', () => {
      expect(validatePhone('+15551234567')).toBe(true);
      expect(validatePhone('555-123-4567')).toBe(true);
      expect(validatePhone('(555) 123-4567')).toBe(true);
      expect(validatePhone('5551234567')).toBe(true);
    });

    test('returns false for invalid phone numbers', () => {
      expect(validatePhone('')).toBe(false);
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('abc')).toBe(false);
      expect(validatePhone('555-123')).toBe(false);
    });
  });

  describe('validateName', () => {
    test('returns true for valid names', () => {
      expect(validateName('John Doe')).toBe(true);
      expect(validateName('Anna Petrova')).toBe(true);
      expect(validateName('Jean-Claude')).toBe(true);
      expect(validateName('O\'Connor')).toBe(true);
    });

    test('returns false for invalid names', () => {
      expect(validateName('')).toBe(false);
      expect(validateName('A')).toBe(false);
      expect(validateName('John123')).toBe(false);
      expect(validateName('John@Doe')).toBe(false);
    });
  });

  describe('validateDate', () => {
    test('returns true for future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      expect(validateDate(futureDate.toISOString().split('T')[0])).toBe(true);
    });

    test('returns true for today', () => {
      const today = new Date();
      expect(validateDate(today.toISOString().split('T')[0])).toBe(true);
    });

    test('returns false for past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      expect(validateDate(pastDate.toISOString().split('T')[0])).toBe(false);
    });

    test('returns false for empty string', () => {
      expect(validateDate('')).toBe(false);
    });
  });

  describe('validateGuests', () => {
    test('returns true for valid guest numbers', () => {
      expect(validateGuests(1)).toBe(true);
      expect(validateGuests(5)).toBe(true);
      expect(validateGuests(10)).toBe(true);
    });

    test('returns false for invalid guest numbers', () => {
      expect(validateGuests(0)).toBe(false);
      expect(validateGuests(-1)).toBe(false);
      expect(validateGuests(11)).toBe(false);
    });
  });

  describe('generateTimeSlots', () => {
    test('generates correct time slots', () => {
      const timeSlots = generateTimeSlots();
      expect(timeSlots).toContain('11:00');
      expect(timeSlots).toContain('11:30');
      expect(timeSlots).toContain('21:30');
      expect(timeSlots).not.toContain('22:00'); // Closing time
      expect(timeSlots).not.toContain('10:30'); // Before opening
    });

    test('generates slots in chronological order', () => {
      const timeSlots = generateTimeSlots();
      expect(timeSlots).toEqual([...timeSlots].sort());
    });
  });

  describe('validateForm', () => {
    const validFormData: BookingFormData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+15551234567',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      time: '12:00',
      guests: 2,
      occasion: 'birthday',
      specialRequests: 'Window seat'
    };

    test('returns no errors for valid form data', () => {
      const errors = validateForm(validFormData);
      expect(Object.keys(errors)).toHaveLength(0);
    });

    test('returns errors for invalid name', () => {
      const formData = { ...validFormData, name: 'A' };
      const errors = validateForm(formData);
      expect(errors.name).toBe('Name must be at least 2 characters and contain only letters');
    });

    test('returns errors for invalid email', () => {
      const formData = { ...validFormData, email: 'invalid' };
      const errors = validateForm(formData);
      expect(errors.email).toBe('Please enter a valid email address');
    });

    test('returns errors for invalid phone', () => {
      const formData = { ...validFormData, phone: '123' };
      const errors = validateForm(formData);
      expect(errors.phone).toBe('Please enter a valid phone number (at least 10 digits)');
    });

    test('returns errors for past date', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const formData = { ...validFormData, date: pastDate.toISOString().split('T')[0] };
      const errors = validateForm(formData);
      expect(errors.date).toBe('Date cannot be in the past');
    });

    test('returns errors for invalid guests count', () => {
      const formData = { ...validFormData, guests: 0 };
      const errors = validateForm(formData);
      expect(errors.guests).toBe('Minimum 1 guest is required');
    });

    test('returns multiple errors for multiple invalid fields', () => {
      const formData = {
        ...validFormData,
        name: '',
        email: 'invalid',
        phone: '123',
        guests: 0
      };
      const errors = validateForm(formData);
      expect(Object.keys(errors)).toHaveLength(5);
      expect(errors.name).toBe('Name is required');
      expect(errors.email).toBe('Please enter a valid email address');
      expect(errors.phone).toBe('Please enter a valid phone number (at least 10 digits)');
      expect(errors.guests).toBe('Minimum 1 guest is required');
    });
  });

  describe('formatBookingData', () => {
    const testData: BookingFormData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+15551234567',
      date: '2023-12-25',
      time: '19:00',
      guests: 4,
      occasion: 'birthday',
      specialRequests: 'Window seat please'
    };

    test('formats booking data correctly', () => {
      const formatted = formatBookingData(testData);
      expect(formatted).toContain('John Doe');
      expect(formatted).toContain('john@example.com');
      expect(formatted).toContain('+15551234567');
      expect(formatted).toContain('December 25, 2023'); // Formatted date
      expect(formatted).toContain('19:00');
      expect(formatted).toContain('4');
      expect(formatted).toContain('(birthday)');
      expect(formatted).toContain('Window seat please');
    });

    test('handles empty special requests', () => {
      const dataWithoutRequests = { ...testData, specialRequests: '' };
      const formatted = formatBookingData(dataWithoutRequests);
      expect(formatted).not.toContain('Special requests:');
    });

    test('handles empty occasion', () => {
      const dataWithoutOccasion = { ...testData, occasion: '' };
      const formatted = formatBookingData(dataWithoutOccasion);
      expect(formatted).not.toContain('(');
    });
  });
});
