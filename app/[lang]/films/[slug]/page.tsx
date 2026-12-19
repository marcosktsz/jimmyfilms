import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FilmPage from "@/components/FilmPage";
import { content, type Lang } from "@/lib/content";
import { films } from "@/lib/films";

export function generateStaticParams() {
  return (["it", "en"] as const).flatMap((lang) => films.map((f) => ({ lang, slug: f.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/films/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const film = films.find((f) => f.slug === slug);
  return film ? { title: `${film.title} — Jimmy Films` } : {};
}

async function Film({ params }: Pick<PageProps<"/[lang]/films/[slug]">, "params">) {
  const { lang, slug } = await params;
  const film = films.find((f) => f.slug === slug);
  if (!(lang in content) || !film) notFound();
  const t = content[lang as Lang];
  return <FilmPage film={film} lang={lang as Lang} back={t.films.title} watch={t.films.watch} />;
}

export default function Page({ params }: PageProps<"/[lang]/films/[slug]">) {
  return (
    <Suspense fallback={null}>
      <Film params={params} />
    </Suspense>
  );
}
