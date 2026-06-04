import { defineHandler } from 'nitro';
import { getRouterParam } from 'nitro/h3';
import { sql } from '../../../utils/db';

export default defineHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  await sql`DELETE FROM guests WHERE id = ${id}`;
  return { success: true };
});