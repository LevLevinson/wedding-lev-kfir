export type GuestSide = 'groom' | 'brideDad' | 'brideMom' | 'mutual' | 'workLeumi';
export type RsvpStatus = 'pending' | 'attending' | 'not_attending' | 'maybe';

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  phone?: string;
  side: GuestSide;
  invitedCount: number;
  
  // RSVP fields
  rsvpStatus: RsvpStatus;
  attendingCount: number;
  dietaryRestrictions?: string;
  
  // Gift fields
  giftAmount?: number;
  giftDescription?: string;
}

export const sideLabels: Record<GuestSide, string> = {
  groom: 'צד חתן',
  brideDad: 'צד אב הכלה',
  brideMom: 'צד אם הכלה',
  mutual: 'חברים / משותף',
  workLeumi: 'עבודה (לאומי)'
};

export const rsvpLabels: Record<RsvpStatus, string> = {
  pending: 'טרם השיבו',
  attending: 'מגיעים',
  not_attending: 'לא מגיעים',
  maybe: 'מתלבטים'
};
