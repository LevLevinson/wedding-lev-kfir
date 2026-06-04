import { defineHandler } from 'nitro';
import { readBody, getRouterParam } from 'nitro/h3';
import { sql } from '../../../utils/db';

export default defineHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const body = await readBody(event);
  
  await sql`
    UPDATE guests SET
      first_name = COALESCE(${body.firstName}, first_name),
      last_name = COALESCE(${body.lastName}, last_name),
      phone = COALESCE(${body.phone}, phone),
      side = COALESCE(${body.side}, side),
      invited_count = COALESCE(${body.invitedCount}, invited_count),
      rsvp_status = COALESCE(${body.rsvpStatus}, rsvp_status),
      attending_count = COALESCE(${body.attendingCount}, attending_count),
      dietary_restrictions = COALESCE(${body.dietaryRestrictions}, dietary_restrictions),
      gift_amount = COALESCE(${body.giftAmount}, gift_amount),
      gift_description = COALESCE(${body.giftDescription}, gift_description)
    WHERE id = ${id}
  `;
  
  return { success: true };
});