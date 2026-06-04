import { defineHandler } from 'nitro';
import { readBody } from 'nitro/h3';
import { sql } from '../../utils/db';

export default defineHandler(async (event) => {
  const body = await readBody(event);
  
  const [guest] = await sql`
    INSERT INTO guests (
      first_name, 
      last_name, 
      phone, 
      side, 
      invited_count, 
      rsvp_status, 
      attending_count
    ) VALUES (
      ${body.firstName}, 
      ${body.lastName}, 
      ${body.phone || null}, 
      ${body.side}, 
      ${body.invitedCount}, 
      ${body.rsvpStatus || 'pending'}, 
      ${body.attendingCount || 0}
    ) RETURNING id
  `;
  
  return { id: guest.id };
});