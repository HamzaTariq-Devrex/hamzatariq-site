import { OG_SIZE, renderOg } from "@/lib/og";
import { LOCATIONS, getLocation } from "@/data/locations";

export const alt = "Web developer Hamza Tariq";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const l = getLocation((await params).city);
  return renderOg({
    eyebrow: l ? `${l.city}, Pakistan` : "Web developer",
    title: l ? `${l.h1} ${l.h1Accent}` : "Web developer",
    subtitle: l?.lead,
    footer: l ? `hamzatariq.site/web-developer/${l.slug}` : "hamzatariq.site",
  });
}
