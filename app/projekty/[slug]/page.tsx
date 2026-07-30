import type { Metadata } from 'next';
import { content } from '@/lib/content';
import ProjectDetail from '@/components/ProjectDetail';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return content.pl.projects.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = content.pl.projects.items.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.name} — wdrożenie | Tomasz Cudzich`;
  const description = project.desc;

  return {
    title,
    description,
    alternates: { canonical: `/projekty/${slug}` },
    openGraph: {
      title,
      description,
      url: `/projekty/${slug}`,
      siteName: 'Tomasz Cudzich',
      locale: 'pl_PL',
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exists = content.pl.projects.items.some((p) => p.slug === slug);
  if (!exists) notFound();
  return <ProjectDetail slug={slug} />;
}
