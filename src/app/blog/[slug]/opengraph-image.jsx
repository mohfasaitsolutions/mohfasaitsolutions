import { getPost, readingMinutes } from '@/content/posts';
import { OG_SIZE, shareCard } from '@/lib/og';

export const alt = 'Mohfasa IT Solutions guide';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }) {
  const item = getPost((await params).slug);
  return shareCard({ title: item?.title ?? 'Mohfasa IT Solutions', footer: item ? `Guide · ${readingMinutes(item)} minute read` : 'Custom software and AI' });
}
