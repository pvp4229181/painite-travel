import { ArrowLink } from "@/components/ui/Button";
import { guides } from "@/data/guides";
import { guideQuestions } from "@/data/faq";
import { getJourney } from "@/lib/content";
import Faq from "./Faq";

export default async function TravelGuide({ slug, name }) {
  const guide = guides[slug];
  if (!guide) return null;

  const route = await getJourney(guide.journey);
  const yoga = slug === "yoga-retreats";
  const sections = [];
  if (guide.ways) sections.push({ q: "Where to go and how long to stay", a: guide.ways });
  if (guide.feature) sections.push({ q: guide.featureTitle, a: guide.feature });
  sections.push({ q: yoga ? "How we choose a retreat" : "What the brochures leave out", a: guide.tips });

  if (route?.itinerary?.length) {
    sections.push({
      q: route.introTitle || route.title,
      a: [
        ...route.itinerary.map(({ day, title, text }) =>
          `${/^\d+$/.test(day) ? "Day" : "Days"} ${day} · ${title}. ${text}`
        ),
        route.summary,
      ],
    });
  }
  if (guide.changes) {
    sections.push({
      q: slug === "east-africa" ? "What happens when plans change on safari" : `What happens when plans change in ${name}`,
      a: [guide.support, ...guide.changes],
    });
    sections.push({ q: guide.team, a: guide.overview });
  }
  sections.push({ q: "Planning notes for international travellers", a: guide.notes });

  return (
    <>
      <section className="bg-cream text-text">
        <div className="container-luxe grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow text-terracotta">{yoga ? "Yoga and Ayurveda" : name}</p>
            <h2 className="display-lg mt-4">{yoga ? "Planning your retreat" : "Before you travel"}</h2>
            {guide.intro && <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">{guide.intro}</p>}
            {route && (
              <div className="mt-8">
                <ArrowLink href={`/journeys/${route.slug}`}>{route.title}</ArrowLink>
              </div>
            )}
            {slug === "bhutan" && (
              <a className="mt-6 inline-block border-b border-line text-sm" href="https://bhutan.travel/visa">
                Bhutan’s official visa and fee guide
              </a>
            )}
          </div>
          <Faq items={sections} />
        </div>
      </section>
      <section className="bg-cream-soft text-text">
        <div className="container-luxe grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="display-lg">Questions travellers ask us</h2>
            <div className="mt-8"><ArrowLink href="/faq">All questions</ArrowLink></div>
          </div>
          <Faq items={guideQuestions[slug]} />
        </div>
      </section>
    </>
  );
}
