import Landscape from "@/components/ui/Landscape";
import FounderSignature from "@/components/ui/FounderSignature";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/lib/motion";

const pillars = [
  { title: "Our own people where you travel", text: "In India, Kenya, Nepal and Bhutan the people who meet you work for us, not for a company we found online. They know the hotels, the drivers and the short cuts, and they are the ones who pick up when you call." },
  { title: "One planner, start to finish", text: "The person you speak to first is the person who plans your trip, answers your questions while you travel and checks you got home. You are never passed between departments." },
  { title: "Clear, itemised pricing", text: "Your proposal lists every hotel, transfer, guide and entry fee, so you can see what you are paying for and change any part of it. No vague package price." },
  { title: "Registered Indian company", text: "Painite Travels Pvt. Ltd · GSTIN 09AAPCP0418B1ZM. Our head office is in Agra, India." },
];

export default function Intro() {
  return (
    <section id="our-philosophy" className="bg-cream text-text">
      <div className="container-luxe grid items-center gap-16 pt-24 pb-20 md:pt-32 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal as="h2" className="display-lg">
            Luxury is not always
            <br />
            about paying more
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-8 max-w-md text-[14px] leading-[1.75] text-muted">
            Sometimes it is about knowing which room to book. Which side of the hotel has the better view. Which guide can make a 400-year-old fort feel lived in. When to reach a place before the coaches arrive, and where to stop for lunch on the long drive from Jodhpur to Udaipur.
            <br /><br />
            It is a driver who learns your pace by the second day. An itinerary with room left in it. And someone who picks up the phone when your plans fall apart at eleven at night.
            <br /><br />
            None of this appears in a brochure. It is also most of what separates a good journey from an exhausting one. That is how we think about luxury, and it is what we spend our time getting right.
          </Reveal>
          <Reveal delay={0.2}>
            <FounderSignature />
            <div className="mt-6">
              <ArrowLink href="/about">How we travel</ArrowLink>
            </div>
          </Reveal>
        </div>

        <Reveal className="relative pb-16 sm:pb-8 lg:pl-12" amount={0.3}>
          <div className="relative aspect-[4/3.2] w-full overflow-hidden">
            <Landscape scene="hero" />
          </div>
          <div className="absolute bottom-0 left-0 aspect-[1.08] w-[46%] overflow-hidden border-[6px] border-cream sm:-bottom-6 lg:left-0">
            <Landscape scene="golden" sun={{ x: 12, y: 40, r: 5 }} />
          </div>
        </Reveal>
      </div>

      <div className="container-luxe pb-24 md:pb-28">
        <h2 className="display-md mb-10">Why travellers book with us</h2>
        <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {pillars.map((p) => (
            <StaggerItem key={p.title} className="border-t border-line pt-6">
              <h3 className="font-serif text-[1.45rem] leading-tight">{p.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
