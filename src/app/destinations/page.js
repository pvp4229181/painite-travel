import PageHero from "@/components/sections/PageHero";
import DestinationsShowcase from "@/components/sections/DestinationsShowcase";
import CtaBand from "@/components/sections/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Destinations",
  description: "Private journeys through India, Nepal, Bhutan, Sri Lanka and East Africa.",
  path: "/destinations",
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero scene="himalaya" eyebrow="Destinations" title="Where we travel" titleClass="text-[clamp(3rem,7vw,5.5rem)] max-w-4xl" subtitle="Private journeys, planned around your pace." />
      <DestinationsShowcase />
      <CtaBand />
    </>
  );
}
