import { getCollection } from 'astro:content';

export async function tutte() {
  const r = await getCollection('recensioni');
  return r.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

export const dataIt = (d: Date) =>
  d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
