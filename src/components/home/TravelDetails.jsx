import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ArrowLink } from "@/components/ui/Button";
import Landscape from "@/components/ui/Landscape";
import ServicesList from "@/components/sections/ServicesList";
import Faq from "@/components/sections/Faq";
import EnquirySection from "@/components/sections/EnquirySection";
import { planningSteps } from "@/data/services";
import { getArticles, getDestinations, getExperiences } from "@/lib/content";
import { changeQuestions, homeQuestions, overseasAdvice } from "@/data/faq";

export function WhenPlansChange() {
  const [intro, ...examples] = changeQuestions;
  return (
    <section className="bg-cream-soft text-text">
      <div className="container-luxe grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow text-terracotta">When plans change</p>
          <h2 className="display-md mt-4">The test of a travel company is what happens on a bad day</h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">{intro.a}</p>
        </div>
        <Faq items={examples} />
      </div>
    </section>
  );
}

export function PlanningProcess() {
  return (
    <section className="bg-cream text-text">
      <div className="container-luxe py-24">
        <p className="eyebrow text-terracotta">PRIVATE JOURNEYS</p>
        <h2 className="display-lg mt-4 max-w-2xl">How we plan your journey</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {planningSteps.map((step, i) => <li key={step.title} className="border-t border-line pt-6">
            <p className="eyebrow text-terracotta">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-serif text-2xl">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="services-preview bg-cream-soft text-text">
      <div className="container-luxe py-24">
        <p className="eyebrow text-terracotta">OUR SERVICES</p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><h2 className="display-lg max-w-2xl">Coming from overseas? Here is how we help</h2><p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">Travelling a long way for a big trip brings its own questions. Tell us your passport and where you would like to go, and we will walk you through the practical side before you book anything.</p></div>
          <ArrowLink href="/services">Explore our services</ArrowLink>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overseasAdvice.map(line => <p key={line} className="border-t border-line pt-5 text-sm leading-relaxed text-muted">{line}</p>)}
        </div>
        <div className="services-preview-layout">
          <aside className="services-care-panel">
            <Image quality={90} src="/images/cleaned/scenes/services-hospitality.webp" alt="An elegant heritage haveli courtyard in Jaipur" fill sizes="(min-width: 1024px) 40vw, 100vw" className="services-curator-image" />
            <div className="services-curator-shade" aria-hidden="true" />
            <div className="services-curator-caption">
              <p className="eyebrow text-gold-soft">PERSONAL SERVICE, AT EVERY STEP</p>
              <h3>Your journey.<br /><em>Our undivided attention.</em></h3>
              <p className="services-care-intro">Some travel for architecture and history, others for wildlife, food or photography. We start with how you like to travel, not a catalogue.</p>
              <Link href="/plan-your-journey" className="services-care-cta">Talk to a travel curator<ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </aside>
          <ServicesList limit={6} />
        </div>
      </div>
    </section>
  );
}

export function TeamPreview() {
  return (
    <section className="bg-ink text-ivory">
      <div className="container-luxe grid items-center gap-12 py-24 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden"><Landscape scene="planning" /></div>
        <div><p className="eyebrow text-gold">MEET THE TEAM</p><h2 className="display-lg mt-4">The people who will look after you</h2><p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/80">These are the people who answer when you call. Each of our own ground teams is led by someone who lives where you will be travelling and knows it season by season.</p><p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/80">Anurag Rathore grew up in Agra watching visitors see the Taj Mahal for the first time. He worked at a hotel front desk, then in tour operations and management, before founding Painite Travels. Today our teams work across Delhi, Agra, Jaipur, Udaipur, Jodhpur and Jaisalmer, and in Kenya, Nepal and Bhutan.</p><div className="mt-8"><ArrowLink href="/our-team" tone="light">Meet the whole team</ArrowLink></div></div>
      </div>
    </section>
  );
}

export async function JournalPreview() {
  const articles = await getArticles();
  const featured = ["luxury-in-india", "planning-india", "private-driver-india"];
  const journal = [
    ...featured.map(slug => articles.find(article => article.slug === slug)).filter(Boolean),
    ...articles.filter(article => !featured.includes(article.slug)),
  ];
  return (
    <section className="bg-cream text-text">
      <div className="container-luxe py-24">
        <p className="eyebrow text-terracotta">THE JOURNAL</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><h2 className="display-lg">Further reading from our journal</h2><ArrowLink href="/journal">Read the journal</ArrowLink></div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {journal.slice(0, 3).map(article => <Link key={article.slug} href={`/journal/${article.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden"><Landscape scene={article.scene} className="transition-transform duration-700 group-hover:scale-105" /></div>
            <p className="eyebrow mt-5 text-terracotta">{article.category}</p><h3 className="mt-3 font-serif text-3xl group-hover:text-terracotta">{article.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{article.excerpt}</p>
          </Link>)}
        </div>
      </div>
    </section>
  );
}

export function QuestionsPreview() {
  return (
    <section className="bg-cream-soft text-text"><div className="container-luxe grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
      <div><p className="eyebrow text-terracotta">BEFORE YOU TRAVEL</p><h2 className="display-lg mt-4">Questions travellers ask us</h2><div className="mt-8"><ArrowLink href="/faq">All questions</ArrowLink></div></div>
      <div>
        <Faq items={homeQuestions} />
        <div className="mt-6"><ArrowLink href="/travel-advisors">For travel advisors</ArrowLink></div>
      </div>
    </div></section>
  );
}

export async function EnquiryPreview() {
  const [destinations, experiences] = await Promise.all([getDestinations(), getExperiences()]);
  return <EnquirySection destinations={destinations} experiences={experiences} />;
}
