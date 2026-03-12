export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests: string;
}

export interface FormErrors {
  [key: string]: string | undefined;
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
  occasion?: string;
  specialRequests?: string;
}

export interface BookingConfirmation {
  id: string;
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests: string;
  createdAt: Date;
}

export interface TimeSlot {
  value: string;
  label: string;
  available: boolean;
}
