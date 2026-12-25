import { getWork } from '@/content/work';
import { OG_SIZE, shareCard } from '@/lib/og';

export const alt = 'Mohfasa IT Solutions case study';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }) {
  const item = getWork((await params).slug);
  return shareCard({ title: item?.title.replace(/: Case Study$/, '') ?? 'Mohfasa IT Solutions', footer: 'Case study' });
}
