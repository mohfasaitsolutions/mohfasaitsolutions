import { getLocation } from '@/content/locations';
import { OG_SIZE, shareCard } from '@/lib/og';

export const alt = 'Mohfasa IT Solutions';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }) {
  const item = getLocation((await params).slug);
  return shareCard({ title: item?.h1 ?? item?.title ?? 'Mohfasa IT Solutions', footer: item ? `Software development · ${item.name}` : 'Locations' });
}
