import { userData } from "@content/user-data";
import { notFound } from "next/navigation";
import { Invitation } from "@/components/Invitation";

// A personal guest link, e.g. /i/sharma-family: shows only the events this guest is invited to.
export const dynamicParams = false;

export function generateStaticParams() {
  return userData.guests.map((g) => ({ slug: g.slug }));
}

export default async function GuestPage({ params }: PageProps<"/i/[slug]">) {
  const { slug } = await params;
  const guest = userData.guests.find((g) => g.slug === slug);
  if (!guest) notFound();
  return <Invitation guest={guest} />;
}
