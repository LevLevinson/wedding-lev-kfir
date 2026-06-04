import { defineHandler } from 'nitro';
import { sql } from '../../utils/db';

export default defineHandler(async () => {
  const guests = await sql`SELECT * FROM guests ORDER BY created_at DESC`;
  
  return guests.map(g => ({
    id: g.id,
    firstName: g.first_name,
    lastName: g.last_name,
    phone: g.phone,
    side: g.side,
    invitedCount: g.invited_count,
    rsvpStatus: g.rsvp_status,
    attendingCount: g.attending_count,
    dietaryRestrictions: g.dietary_restrictions,
    giftAmount: g.gift_amount,
    giftDescription: g.gift_description
  }));
});