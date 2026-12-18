import { Reveal, Stagger, StaggerItem } from "@/lib/motion";
import Faq from "./Faq";
import trade from "@/data/advisors.json";

export function TeamDetails({ title, intro, items, label }) {
  return (
    <section className="bg-cream text-text">
      <div className="container-luxe py-24">
        <p className="eyebrow text-terracotta">{label}</p>
        <Reveal as="h2" className="display-md mt-4 max-w-2xl">{title}</Reveal>
        {intro && <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{intro}</p>}
        <Stagger as="ol" className="mt-12 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([name, text], i) => (
            <StaggerItem as="li" key={name} className="border-t border-line py-6">
              <span className="eyebrow text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-[1.5rem] leading-tight">{name}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function GroundTeams({ title, intro }) {
  return <TeamDetails label="Our own ground teams" title={title} intro={intro}
    items={[...trade.cities, ...trade.teams]} />;
}

export function TeamQuestions({ title, items }) {
  return (
    <section className="bg-cream-soft text-text">
      <div className="container-luxe grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
        <h2 className="display-lg">{title}</h2>
        <Faq items={items.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  );
}
