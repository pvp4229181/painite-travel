import PageHero from "@/components/sections/PageHero";
import { GroundTeams, TeamDetails, TeamQuestions } from "@/components/sections/TeamDetails";
import { Button } from "@/components/ui/Button";
import TradeForm from "@/components/forms/TradeForm";
import trade from "@/data/advisors.json";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "For travel advisors and tour operators", description: trade.hero.copy, path: "/travel-advisors" });

export default function AdvisorsPage() {
  return (
    <>
      <PageHero scene="planning" eyebrow={trade.hero.eyebrow} title={trade.hero.title}
        subtitle="Our own ground teams in four countries. Six bases in North India. One named contact for all your files."
        titleClass="text-[clamp(3rem,7vw,5.5rem)] max-w-4xl">
        <div className="flex flex-wrap items-center gap-6">
          <Button href="#enquire">{trade.hero.cta}</Button>
          <a href={`mailto:${site.email}?subject=Sample%20proposal%20request`} className="border-b border-ivory/40 text-sm">Request a sample proposal</a>
        </div>
      </PageHero>
      <GroundTeams title={trade.title} intro={trade.intro} />
      <section className="bg-ink text-ivory">
        <div className="container-luxe grid gap-12 py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">How we work</p>
            <h2 className="display-lg mt-4">From enquiry to welcome home</h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/80">{trade.hero.copy}</p>
          </div>
          <ol>
            {trade.steps.map(([title, text], i) => (
              <li key={title} className="border-t border-ivory/20 py-5">
                <p className="eyebrow text-gold">Step {i + 1}</p>
                <h3 className="mt-3 font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm text-ivory/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <TeamDetails title="What working with us looks like" label="For travel advisors" items={trade.benefits}
        intro="We also plan Sri Lanka, Tanzania, Rwanda and Zanzibar with trusted partners." />
      <TeamDetails label="For your supplier list" title="Credentials and paperwork"
        intro="Send your supplier checklist to our trade desk with your agency name and the countries you plan to sell."
        items={[
          ["Registered company", `${site.legalName} · GSTIN ${site.gstin}. Registered office on ${site.streetAddress}, Agra ${site.postalCode}, Uttar Pradesh, India.`],
          ["Approvals and memberships", "Tell us which tourism approvals, membership numbers or supporting documents your agency needs for each destination."],
          ["Insurance", "Include your liability cover requirements so we can check what applies to the services on your itinerary."],
          ["Trade payment terms", "Ask for the deposit, balance dates, payment methods and cancellation terms for your booking when you request a quote."],
          ["Partner agencies", "If your supplier review requires references, tell us your market and the type of programme you sell."],
          ["Booking documents", "Request an itemised proposal, branded itinerary, vouchers and welcome notes. We issue a tax invoice for each booking."],
        ]} />
      <TeamQuestions title="Questions advisors ask us" items={trade.faq} />
      <section id="enquire" className="enquiry-section">
        <div className="container-luxe enquiry-layout">
          <div className="enquiry-introduction">
            <p className="eyebrow text-terracotta">Trade desk</p>
            <h2>Let’s work on your <em>next booking.</em></h2>
            <p className="enquiry-intro-copy">Send a live enquiry or ask for our trade rate sheet.</p>
            <div className="enquiry-contact">
              <a href={"mailto:" + site.email}>{site.email}</a>
              <a href={site.whatsappHref}>WhatsApp {site.phone}</a>
            </div>
            <address className="enquiry-office">Painite Travels Pvt. Ltd · GSTIN {site.gstin}<br />
              {site.streetAddress}, Agra {site.postalCode}, India</address>
          </div>
          <div className="enquiry-form-card">
            <div className="enquiry-card-header"><h2>{trade.hero.cta}</h2></div>
            <div className="enquiry-card-body"><TradeForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
