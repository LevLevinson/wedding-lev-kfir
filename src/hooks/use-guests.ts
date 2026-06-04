import { useState, useEffect } from 'react';
import { Guest } from '@/types/guest';

const STORAGE_KEY = 'wedding-guests';

export function useGuests() {
  const [guests, setGuests] = useState<Guest[]>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [guests]);

  const addGuest = (guestData: Omit<Guest, 'id'>) => {
    const newGuest: Guest = {
      ...guestData,
      id: crypto.randomUUID(),
    };
    setGuests((prev) => [...prev, newGuest]);
  };

  const updateGuest = (id: string, guestData: Omit<Guest, 'id'>) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...guestData, id } : g))
    );
  };

  const deleteGuest = (id: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  return {
    guests,
    addGuest,
    updateGuest,
    deleteGuest,
  };
}
