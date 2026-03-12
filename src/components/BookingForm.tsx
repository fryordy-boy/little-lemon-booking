import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { BookingFormData, FormErrors } from '../types/booking';
import { validateForm, generateTimeSlots, formatBookingData, validateEmail, validatePhone, validateName, validateDate } from '../utils/validation';

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 1,
    occasion: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);

  useEffect(() => {
    setTimeSlots(generateTimeSlots());
  }, []);

  const validateStep = (step: number): boolean => {
    const stepErrors: FormErrors = {};
    
    if (step === 1) {
      if (!formData.name.trim()) {
        stepErrors.name = 'Name is required';
      } else if (!validateName(formData.name)) {
        stepErrors.name = 'Name must be at least 2 characters and contain only letters';
      }

      if (!formData.email.trim()) {
        stepErrors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        stepErrors.email = 'Please enter a valid email address';
      }

      if (!formData.phone.trim()) {
        stepErrors.phone = 'Phone is required';
      } else if (!validatePhone(formData.phone)) {
        stepErrors.phone = 'Please enter a valid phone number (at least 10 digits)';
      }
    } else if (step === 2) {
      if (!formData.date) {
        stepErrors.date = 'Date is required';
      } else if (!validateDate(formData.date)) {
        stepErrors.date = 'Date cannot be in the past';
      }

      if (!formData.time) {
        stepErrors.time = 'Time is required';
      }

      if (!formData.guests || formData.guests < 1) {
        stepErrors.guests = 'Minimum 1 guest is required';
      } else if (formData.guests > 10) {
        stepErrors.guests = 'Maximum 10 guests allowed';
      }
    }
    
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(1)) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    let processedValue: any = value;
    if (type === 'number') {
      processedValue = parseInt(value) || 0;
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const currentStepFields = currentStep === 1 
      ? ['name', 'email', 'phone']
      : ['date', 'time', 'guests'];
    
    if (currentStepFields.includes(name)) {
      const validationErrors = validateForm({ ...formData, [name]: value });
      
      if (validationErrors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: validationErrors[name]
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate current step first
    if (!validateStep(currentStep)) {
      return;
    }
    
    // If on step 1, move to step 2
    if (currentStep === 1) {
      setCurrentStep(2);
      return;
    }
    
    // On step 2, validate all fields and submit
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      
      // Show error summary
      const errorList = Object.values(validationErrors).map(err => `• ${err}`).join('<br>');
      await Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        html: `Please correct the following errors:<br><br>${errorList}`,
        confirmButtonColor: '#f4ce14',
        confirmButtonText: 'Got it'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      const result = await Swal.fire({
        icon: 'success',
        title: 'Booking Confirmed!',
        html: `
          <div style="text-align: left;">
            <p><strong>Thank you for your choice!</strong></p>
            <p>We have received your booking request:</p>
            <pre style="background: #f8f9fa; padding: 1rem; border-radius: 5px; font-size: 0.9rem; white-space: pre-wrap;">
${formatBookingData(formData)}
            </pre>
            <p>Confirmation has been sent to your email.</p>
          </div>
        `,
        confirmButtonColor: '#f4ce14',
        confirmButtonText: 'Great!'
      });

      if (result.isConfirmed) {
        onSubmit(formData);
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: 1,
          occasion: '',
          specialRequests: ''
        });
        setErrors({});
      }
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred while submitting the form. Please try again.',
        confirmButtonColor: '#f4ce14',
        confirmButtonText: 'Understood'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const occasions = [
    { value: '', label: 'Select occasion' },
    { value: 'birthday', label: 'Birthday' },
    { value: 'anniversary', label: 'Anniversary' },
    { value: 'date', label: 'Date' },
    { value: 'business', label: 'Business Meeting' },
    { value: 'celebration', label: 'Celebration' },
    { value: 'other', label: 'Other' }
  ];

  return (
    <div className="booking-form-container">
      {/* Step Indicator */}
      <div className="step-indicator">
        <div className={`step ${currentStep === 1 ? 'active' : 'completed'}`}>
          <div className="step-number">1</div>
          <div className="step-label">Contact Info</div>
        </div>
        <div className={`step ${currentStep === 2 ? 'active' : ''}`}>
          <div className="step-number">2</div>
          <div className="step-label">Booking Details</div>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        {/* Step 1: Contact Information */}
        {currentStep === 1 && (
          <div className="form-step">
            <h2>Contact Information</h2>
            
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Name <span aria-label="required field">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Enter your name"
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <span id="name-error" className="error-message" role="alert">
                  ⚠️ {errors.name}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email <span aria-label="required field">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="your@email.com"
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <span id="email-error" className="error-message" role="alert">
                  ⚠️ {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone <span aria-label="required field">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="+1 (555) 123-4567"
                required
                aria-required="true"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
              {errors.phone && (
                <span id="phone-error" className="error-message" role="alert">
                  ⚠️ {errors.phone}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Booking Details */}
        {currentStep === 2 && (
          <div className="form-step">
            <h2>Booking Details</h2>
            
            <div className="form-group">
              <label htmlFor="date" className="form-label">
                Date <span aria-label="required field">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.date ? 'error' : ''}`}
                min={new Date().toISOString().split('T')[0]}
                required
                aria-required="true"
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? 'date-error' : undefined}
              />
              {errors.date && (
                <span id="date-error" className="error-message" role="alert">
                  ⚠️ {errors.date}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="time" className="form-label">
                Time <span aria-label="required field">*</span>
              </label>
              <select
                id="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.time ? 'error' : ''}`}
                required
                aria-required="true"
                aria-invalid={!!errors.time}
                aria-describedby={errors.time ? 'time-error' : undefined}
              >
                <option value="">Select time</option>
                {timeSlots.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              {errors.time && (
                <span id="time-error" className="error-message" role="alert">
                  ⚠️ {errors.time}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="guests" className="form-label">
                Number of Guests <span aria-label="required field">*</span>
              </label>
              <input
                type="number"
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`form-input ${errors.guests ? 'error' : ''}`}
                min="1"
                max="10"
                required
                aria-required="true"
                aria-invalid={!!errors.guests}
                aria-describedby={errors.guests ? 'guests-error' : undefined}
              />
              {errors.guests && (
                <span id="guests-error" className="error-message" role="alert">
                  ⚠️ {errors.guests}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="occasion" className="form-label">
                Occasion
              </label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleInputChange}
                className="form-input"
              >
                {occasions.map(occasion => (
                  <option key={occasion.value} value={occasion.value}>
                    {occasion.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests" className="form-label">
                Special Requests
              </label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                className="form-input"
                rows={4}
                placeholder="Any special requests or requirements..."
                aria-describedby="specialRequests-help"
              />
              <span id="specialRequests-help" className="sr-only">
                Optional field for special requests
              </span>
            </div>
          </div>
        )}

        <div className="btn-group">
          {currentStep === 1 && (
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              Next Step
            </button>
          )}
          
          {currentStep === 2 && (
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevStep}
                disabled={isSubmitting}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Book a Table'}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
