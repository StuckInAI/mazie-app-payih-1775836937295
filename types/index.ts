export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  priceRange: string;
  deliveryTime: string;
  image: string;
  tags: string[];
  location: string;
  isOpen: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ReservationForm {
  guests: number;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  email: string;
  specialRequests: string;
}

export interface CheckoutForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  paymentMethod: 'card' | 'cash';
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  cardholderName: string;
  tip: number;
  saveInfo: boolean;
}
