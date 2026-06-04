import { create } from 'zustand';
import { Guest } from '../types';

interface GuestStore {
  guests: Guest[];
  isLoading: boolean;
  hasLoaded: boolean;
  fetchGuests: () => Promise<void>;
  addGuest: (guest: Omit<Guest, 'id'>) => Promise<void>;
  updateGuest: (id: string, data: Partial<Guest>) => Promise<void>;
  deleteGuest: (id: string) => Promise<void>;
}

export const useGuestStore = create<GuestStore>()((set, get) => ({
  guests: [],
  isLoading: false,
  hasLoaded: false,

  fetchGuests: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch('/api/guests');
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server error: ${res.status} - ${text}`);
      }
      const data = await res.json();
      set({ guests: data, isLoading: false, hasLoaded: true });
    } catch (error) {
      console.error('Failed to fetch guests', error);
      set({ isLoading: false, hasLoaded: true });
    }
  },

  addGuest: async (guestData) => {
    try {
      // Optimistic update for UI responsiveness
      const tempId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      const optimisticGuest = { ...guestData, id: tempId } as Guest;
      
      set((state) => ({ guests: [optimisticGuest, ...state.guests] }));
      
      const res = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestData),
      });
      
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server error: ${res.status} - ${text}`);
      }
      
      const { id } = await res.json();
      
      // Update with the real ID from database
      set((state) => ({
        guests: state.guests.map(g => g.id === tempId ? { ...g, id } : g)
      }));
    } catch (error) {
      console.error('Failed to add guest', error);
      get().fetchGuests(); // Revert on failure
    }
  },

  updateGuest: async (id, data) => {
    try {
      // Optimistic update
      set((state) => ({
        guests: state.guests.map(g => g.id === id ? { ...g, ...data } : g)
      }));
      
      const res = await fetch(`/api/guests/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }
    } catch (error) {
      console.error('Failed to update guest', error);
      get().fetchGuests(); // Revert on failure
    }
  },

  deleteGuest: async (id) => {
    try {
      // Optimistic update
      set((state) => ({
        guests: state.guests.filter(g => g.id !== id)
      }));
      
      const res = await fetch(`/api/guests/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }
    } catch (error) {
      console.error('Failed to delete guest', error);
      get().fetchGuests(); // Revert on failure
    }
  }
}));