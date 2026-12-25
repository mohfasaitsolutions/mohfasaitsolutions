import { getService } from '@/content/services';
import { OG_SIZE, shareCard } from '@/lib/og';

export const alt = 'Mohfasa IT Solutions service';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }) {
  const item = getService((await params).slug);
  return shareCard({ title: item?.h1 ?? 'Mohfasa IT Solutions', footer: item?.name ?? 'Services' });
}
