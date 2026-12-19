import { Suspense } from "react";
import { notFound } from "next/navigation";
import Site from "@/components/Site";
import { content, type Lang } from "@/lib/content";

async function Home({ params }: Pick<PageProps<"/[lang]">, "params">) {
  const { lang } = await params;
  if (!(lang in content)) notFound();
  return <Site lang={lang as Lang} />;
}

export default function Page({ params }: PageProps<"/[lang]">) {
  return (
    <Suspense fallback={null}>
      <Home params={params} />
    </Suspense>
  );
}
