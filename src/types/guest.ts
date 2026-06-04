export type GuestSide = 'groom' | 'bride';
export type GuestStatus = 'pending' | 'attending' | 'not_attending' | 'maybe';

export interface Guest {
  id: string;
  name: string;
  guestsCount: number;
  side: GuestSide;
  phone: string;
  status: GuestStatus;
  notes?: string;
}
