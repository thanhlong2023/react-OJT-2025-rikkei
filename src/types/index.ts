// Movie Types
export interface Movie {
  id: number;
  title: string;
  video: string;
  country: string;
  duration: number;
  age_limit: string;
  image: string;
  tag: string[];
  format: string;
  author: string[];
  actor: string[];
  description: string;
  premiere: string;
  schedule: MovieSchedule[];
}

export interface MovieSchedule {
  date: string;
  sessions: Session[];
}

export interface Session {
  time: string;
  room: number;
  seatBooked: string[];
}

// News Types
export interface News {
  id: number;
  title: string;
  date: string;
  description: string;
  img: string[];
}

// Promotion Types
export interface Promotion {
  id: number;
  title: string;
  date: string;
  description: string;
  img: string[];
}

// Festival Types
export interface Festival {
  id: number;
  title: string;
  date: string;
  time: string;
  description: string;
  img: string[];
}

// User Types
export interface User {
  firstName: string;
  lastName: string;
  userName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

// Booking Types
export interface BookingInfo {
  movieId: number;
  movieTitle: string;
  date: string;
  time: string;
  room: number;
  seats: string[];
  totalPrice: number;
}

// Seat Types
export type SeatType = 'normal' | 'vip' | 'pair' | 'booked' | 'selected';

export interface Seat {
  id: string;
  row: string;
  number: number;
  type: SeatType;
  price: number;
}
