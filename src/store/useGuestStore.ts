import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Guest } from '../types';

interface GuestStore {
  guests: Guest[];
  addGuest: (guest: Omit<Guest, 'id'>) => void;
  updateGuest: (id: string, data: Partial<Guest>) => void;
  deleteGuest: (id: string) => void;
}

export const useGuestStore = create<GuestStore>()(
  persist(
    (set) => ({
      guests: [],
      addGuest: (guestData) => set((state) => ({
        guests: [...state.guests, { ...guestData, id: crypto.randomUUID() }]
      })),
      updateGuest: (id, data) => set((state) => ({
        guests: state.guests.map(g => g.id === id ? { ...g, ...data } : g)
      })),
      deleteGuest: (id) => set((state) => ({
        guests: state.guests.filter(g => g.id !== id)
      }))
    }),
    {
      name: 'wedding-guests-storage',
    }
  )
);
