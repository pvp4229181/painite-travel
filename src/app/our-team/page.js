import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { GroundTeams, TeamDetails, TeamQuestions } from "@/components/sections/TeamDetails";
import { ArrowLink, Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import team from "@/data/team.json";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Our team", description: team.hero.copy, path: "/our-team" });

export default function OurTeamPage() {
  return (
    <>
      <PageHero scene="agra" eyebrow={team.hero.eyebrow} title={team.hero.title}
        titleClass="text-[clamp(3rem,7vw,5.5rem)] max-w-4xl" subtitle={team.hero.badge}>
        <div className="flex flex-wrap items-center gap-6">
          <Button href="/plan-your-journey">{team.hero.cta}</Button>
          <ArrowLink href={site.whatsappHref} tone="light">WhatsApp a planner</ArrowLink>
        </div>
      </PageHero>
      <section className="bg-ink text-ivory">
        <div className="container-luxe grid gap-12 py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Agra head office</p>
            <h2 className="display-lg mt-4">Your planners</h2>
          </div>
          <div className="space-y-6 text-sm leading-relaxed text-ivory/80">
            <p>{team.hero.copy}</p>
            <h3 className="font-serif text-2xl">Anurag Rathore · Founder</h3>
            <p>{team.planner}</p>
            <p>His career began at a hotel front desk and took him into tour operations and management. He holds an MBA and trained in travel management and travel consulting.</p>
            <p>{team.intro}</p>
            <ArrowLink href="/our-story" tone="light">Our founder’s story</ArrowLink>
          </div>
        </div>
      </section>
      <GroundTeams title="The people who will look after you" intro={team.ground} />
      <TeamDetails label="On the road" title="How we choose guides and drivers" items={team.selection} />
      <TeamQuestions title="Questions travellers ask us" items={team.faq} />
      <CtaBand title={team.cta[0]} description={team.cta[1]} cta={team.hero.cta} />
    </>
  );
}
