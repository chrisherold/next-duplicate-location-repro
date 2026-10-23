import { permanentRedirect } from "next/navigation";

export const revalidate = 60;

export async function generateStaticParams() {
  return [];
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/new/${slug}`);
}
