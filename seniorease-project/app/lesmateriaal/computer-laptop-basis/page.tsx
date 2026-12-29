import { buildPageMetadata } from '@/lib/seo';
import LesmateriaalPakketPage from '../[slug]/page';
import { getPakketBySlug, formatPrijs } from '../lesmateriaal-data';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const pakket = getPakketBySlug('pakket-b');
  if (!pakket) return {};
  return buildPageMetadata({
    path: '/lesmateriaal/computer-laptop-basis',
    title: `Pakket ${pakket.code}: ${pakket.title}`,
    description: `${pakket.description} Digitaal lesboek: vier lessen à 90 minuten. ${formatPrijs(pakket.price)} per pakket.`,
    keywords: ['lesmateriaal', pakket.title, 'senioren', 'PDF', pakket.code],
  });
}

type Props = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ComputerLaptopBasisPage({ searchParams }: Props) {
  return LesmateriaalPakketPage({
    params: Promise.resolve({ slug: 'pakket-b' }),
    searchParams,
  });
}
