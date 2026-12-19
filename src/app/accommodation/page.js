import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import { buildMetadata } from "@/lib/seo";
import HotelDirectory from "./HotelDirectory";

export const metadata = buildMetadata({
  title: "Accommodation in India",
  description: "Explore India’s palace hotels, safari camps, homestays and beach retreats by place or rating, or find a stay along your route on the map.",
  path: "/accommodation",
});

export default function AccommodationPage() {
  return (
    <>
      <div className="relative isolate flex min-h-[340px] items-end bg-ink text-ivory md:min-h-[clamp(360px,44vh,520px)]">
        <Image src="/images/cleaned/scenes/services-hospitality.webp" alt="" fill priority
          quality={90} sizes="100vw" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink-deep/75 via-ink-deep/20 to-ink-deep/80" />
        <div className="container-luxe pt-32 pb-11 md:pb-14">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link><ChevronRight size={14} />
            <Link href="/destinations/india" className="hover:underline">India</Link><ChevronRight size={14} />
            <span aria-current="page">Accommodation</span>
          </nav>
          <h1 className="rise font-serif text-[clamp(2.1rem,10vw,3.5rem)] leading-none text-balance md:text-[clamp(3.5rem,6vw,5.5rem)]">
            Accommodation in <em>India</em>
          </h1>
        </div>
      </div>
      <HotelDirectory />
      <CtaBand scene="wellness" title="Where would you like to wake up?"
        description="Tell us which stays caught your eye. We’ll plan the route and the time you’ll need in each place."
        href="/plan-your-journey?destination=india" cta="Plan my India journey" />
    </>
  );
}
