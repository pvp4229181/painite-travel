"use client";

import { useState } from "react";
import { site } from "@/data/site";

const inputClass = "enquiry-input mt-2 w-full border border-line bg-cream px-4 py-3 text-sm text-text";

export default function TradeForm() {
  const [state, setState] = useState("idle");
  async function submit(event) {
    event.preventDefault();
    if (state === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          company: fields.company,
          style: "Travel advisor enquiry",
          message: `Agency: ${fields.agency}\nCountry: ${fields.country}\n\n${fields.message}`,
        }),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") return <p role="status">Thank you. Your enquiry has reached our trade desk.</p>;
  return (
    <form className="enquiry-form grid gap-5 sm:grid-cols-2" onSubmit={submit}>
      <input hidden type="text" name="company" autoComplete="off" tabIndex={-1} />
      <label className="text-sm text-text">Your name<input className={inputClass} name="name" autoComplete="name" maxLength={120} required /></label>
      <label className="text-sm text-text">Agency<input className={inputClass} name="agency" autoComplete="organization" maxLength={160} required /></label>
      <label className="text-sm text-text">Email<input className={inputClass} type="email" name="email" autoComplete="email" maxLength={200} required /></label>
      <label className="text-sm text-text">Country<input className={inputClass} name="country" autoComplete="country-name" maxLength={100} required /></label>
      <label className="text-sm text-text sm:col-span-2">Tell us about your client or enquiry<textarea className={inputClass} name="message" rows={4} maxLength={4500} required /></label>
      {state === "error" && <p role="alert">Unable to send your enquiry. Please email <a href={"mailto:" + site.email}>{site.email}</a>.</p>}
      <button className="enquiry-submit bg-ink px-7 py-4 text-sm text-ivory sm:col-span-2" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Become a trade partner"}</button>
    </form>
  );
}
