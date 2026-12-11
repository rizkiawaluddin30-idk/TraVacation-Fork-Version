import React, { createContext, useContext, useState } from 'react';

export interface Booking {
  id: string;
  code: string;
  type: 'package' | 'guide';
  title: string;
  subtitle: string;
  image: string;
  date: string;
  guests: number;
  promoCode?: string;
  discount: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  paymentMethod?: string;
  notes?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

type NewBookingInput = Omit<Booking, 'id' | 'code' | 'status' | 'createdAt'>;

interface TravelStoreContextValue {
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  bookings: Booking[];
  addBooking: (input: NewBookingInput) => Booking;
  cancelBooking: (id: string) => void;
  customReviews: Record<string, ReviewItem[]>;
  addReview: (
    packageSlug: string,
    payload: { author: string; rating: number; comment: string }
  ) => void;
}

const WISHLIST_KEY = 'travacation_wishlist';
const BOOKINGS_KEY = 'travacation_bookings';
const REVIEWS_KEY = 'travacation_reviews';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const TravelStoreContext = createContext<TravelStoreContextValue | null>(null);

export function TravelStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJson<string[]>(WISHLIST_KEY, [])
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readJson<Booking[]>(BOOKINGS_KEY, [])
  );
  const [customReviews, setCustomReviews] = useState<
    Record<string, ReviewItem[]>
  >(() => readJson<Record<string, ReviewItem[]>>(REVIEWS_KEY, {}));

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [id, ...prev];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isWishlisted = (id: string) => wishlist.includes(id);

  const addBooking = (input: NewBookingInput): Booking => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const created: Booking = {
      ...input,
      id: `bk-${Date.now()}`,
      code: `TV-2026-${rand}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => {
      const next = [created, ...prev];
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
      return next;
    });
    return created;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => {
      const next = prev.map((b) =>
        b.id === id ? { ...b, status: 'cancelled' as const } : b
      );
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const addReview = (
    packageSlug: string,
    payload: { author: string; rating: number; comment: string }
  ) => {
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: payload.author.trim() || 'Traveler',
      rating: payload.rating,
      comment: payload.comment.trim(),
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setCustomReviews((prev) => {
      const existing = prev[packageSlug] ?? [];
      const next = { ...prev, [packageSlug]: [newReview, ...existing] };
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <TravelStoreContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        bookings,
        addBooking,
        cancelBooking,
        customReviews,
        addReview,
      }}
    >
      {children}
    </TravelStoreContext.Provider>
  );
}

export function useTravelStore(): TravelStoreContextValue {
  const ctx = useContext(TravelStoreContext);
  if (!ctx) {
    throw new Error('useTravelStore must be used inside TravelStoreProvider');
  }
  return ctx;
}
