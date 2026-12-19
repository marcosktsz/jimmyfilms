import { notFound } from "next/navigation";
import Site from "@/components/Site";
import { content, type Lang } from "@/lib/content";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!(lang in content)) notFound();
  return <Site lang={lang as Lang} />;
}
