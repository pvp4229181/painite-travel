"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Heart, LayoutGrid, Map as MapIcon, MapPin, Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import inventory from "@/data/india-hotels.json";
import styles from "./stays.module.css";

const HotelMap = dynamic(() => import("./HotelMap"), {
  ssr: false,
  loading: () => <p role="status" className="grid h-[55vh] place-items-center bg-sand">Loading map…</p>,
});

// Retain the listing's destination names for searching, including older city names.
const cityNames = {
  Bangalore: "Bengaluru", Calcutta: "Kolkata", Cochin: "Kochi", Mysore: "Mysuru",
  Tanjore: "Thanjavur", Pondicherry: "Puducherry", "Dharamshala & McLeod Ganj": "Dharamshala",
  "Bharatpur and Keoladeo Ghana National Park": "Bharatpur",
  "Thekkady & Periyar Wildlife Sanctuary": "Thekkady",
};
const hotels = inventory.map(h => ({
  ...h, country: h.country ?? "India", city: h.city ?? cityNames[h.place] ?? h.place,
}));
const countries = [...new Set(hotels.map(h => h.country))].sort();
const ratings = ["Simple", "Medium", "First Class", "Deluxe", "Opulent"];
const batch = 30;
const savedKey = "painite.india.savedStays";
let sessionSaved;

function readSaved() {
  if (sessionSaved) return sessionSaved;
  try { return localStorage.getItem(savedKey); } catch { return null; }
}

function subscribe(listener) {
  window.addEventListener("storage", listener);
  window.addEventListener(savedKey, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(savedKey, listener);
  };
}

function subscribeView(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function Photo({ hotel }) {
  return <Image src={`/images/demo-stays/${hotel.slug}.webp`} alt="" fill unoptimized className="object-cover" />;
}

function HotelDetail({ hotel, onClose, onLocate }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="stay-name" className={styles.detail}
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div>
        <div className="relative h-[min(40vh,360px)]">
          <Photo hotel={hotel} />
          <button aria-label="Close details" className={styles.round} onClick={onClose}><X size={20} /></button>
        </div>
        <div className="p-6 sm:p-9">
          <h2 id="stay-name" className="display-md">{hotel.name}</h2>
          <p className="mt-3 text-muted">{hotel.place}, {hotel.country} · {hotel.rating}</p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Button variant="dark" href={`/plan-your-journey?destination=india&hotel=${hotel.slug}`}>Enquire about this stay</Button>
            <button className="flex items-center gap-2 py-2 text-sm text-terracotta-deep underline underline-offset-4"
              onClick={() => onLocate(hotel)}><MapPin size={16} />Show on map</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function HotelDirectory() {
  const mapView = useSyncExternalStore(subscribeView, () => window.location.hash === "#map", () => false);
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const cities = useMemo(() => [...new Set(hotels
    .filter(h => !country || h.country === country).map(h => h.city))].sort(), [country]);
  const [rating, setRating] = useState("");
  const [search, setSearch] = useState("");
  const savedData = useSyncExternalStore(subscribe, readSaved, () => null);
  const [onlySaved, setOnlySaved] = useState(false);
  const [limit, setLimit] = useState(batch);
  const [detail, setDetail] = useState(null);
  const [target, setTarget] = useState(null);
  const directory = useRef(null);

  const saved = useMemo(() => {
    try {
      const stored = JSON.parse(savedData);
      if (Array.isArray(stored)) return hotels.filter(h => stored.includes(h.slug)).map(h => h.slug);
    } catch { /* Ignore invalid browser data. */ }
    return [];
  }, [savedData]);

  function toggleSaved(slug) {
    const next = saved.includes(slug) ? saved.filter(id => id !== slug) : [...saved, slug];
    const data = JSON.stringify(next);
    try {
      localStorage.setItem(savedKey, data);
      sessionSaved = undefined;
    } catch { sessionSaved = data; }
    window.dispatchEvent(new Event(savedKey));
  }

  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    return hotels.filter(h => (!country || country === h.country) && (!city || city === h.city)
      && (!rating || rating === h.rating) && (!onlySaved || saved.includes(h.slug))
      && `${h.name} ${h.place} ${h.city} ${h.country}`.toLowerCase().includes(query));
  }, [country, city, rating, search, onlySaved, saved]);

  function reset() {
    setCountry("");
    setCity("");
    setRating("");
    setSearch("");
    setOnlySaved(false);
    setLimit(batch);
    setTarget(null);
  }

  function switchView(showMap, hotel = null) {
    setDetail(null);
    setTarget(hotel);
    window.location.hash = showMap ? "map" : "list";
    directory.current.scrollIntoView({ block: "start" });
  }

  const filtered = country || city || rating || search || onlySaved;
  return (
    <section id="map" ref={directory} aria-label="Find accommodation" className={styles.directory}>
      <div className="container-luxe">
        <div className={styles.heading}>
          <h2 className="display-md">Places to stay <span aria-live="polite">({results.length})</span></h2>
          <div className={styles.views} role="group" aria-label="Accommodation view">
            <button aria-pressed={!mapView} onClick={() => switchView(false)}><LayoutGrid />List view</button>
            <button aria-pressed={mapView} onClick={() => switchView(true)}><MapIcon />Map view</button>
          </div>
        </div>
        <div className={styles.filters} onChange={() => { setLimit(batch); setTarget(null); }}>
          <label className={styles.search}>
            <Search size={19} />
            <input type="search" value={search} aria-label="Search hotels or places" placeholder="Search hotels or places"
              onChange={e => setSearch(e.target.value)} />
          </label>
          <select aria-label="Filter by country" value={country} onChange={e => {
            const next = e.target.value;
            setCountry(next);
            if (next && !hotels.some(h => h.country === next && h.city === city)) setCity("");
          }}>
            <option value="">All countries</option>
            {countries.map(c => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Filter by city" value={city} onChange={e => setCity(e.target.value)}>
            <option value="">All cities &amp; areas</option>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Filter by rating" value={rating} onChange={e => setRating(e.target.value)}>
            <option value="">All ratings</option>
            {ratings.map(r => <option key={r}>{r}</option>)}
          </select>
          <button aria-pressed={onlySaved} className={styles.saved}
            onClick={() => { setOnlySaved(!onlySaved); setLimit(batch); setTarget(null); }}>
            <Heart size={17} fill={onlySaved ? "currentColor" : "none"} /> Saved ({saved.length})
          </button>
          {filtered && <button onClick={reset} className={styles.clear}>Clear filters</button>}
        </div>

      </div>
      {!results.length ? (
          <div className="py-20 text-center">
            <p role="status" className="mb-5 font-serif text-3xl">
              {onlySaved && !saved.length ? "Use the heart on a stay to save it here." : "No stays match these filters."}
            </p>
            <Button variant="dark" onClick={reset}>Show all stays</Button>
          </div>
        ) : mapView ? (
          <HotelMap hotels={results} target={target} onOpen={setDetail} />
        ) : (
          <div className="container-luxe">
            <ul className={styles.grid}>
              {results.slice(0, limit).map(hotel => {
                const liked = saved.includes(hotel.slug);
                return (
                  <li key={hotel.slug} className={styles.card}>
                    <button className={styles.open} onClick={() => setDetail(hotel)} aria-haspopup="dialog">
                      <span className={styles.photo}><Photo hotel={hotel} /></span>
                      <span className={styles.name}>{hotel.name}<ArrowUpRight size={20} strokeWidth={1.5} /></span>
                    </button>
                    <button className={styles.round} aria-label={`Save ${hotel.name}`} aria-pressed={liked}
                      onClick={() => toggleSaved(hotel.slug)}><Heart size={18} fill={liked ? "currentColor" : "none"} /></button>
                    <div className={styles.meta}>
                      <button onClick={() => switchView(true, hotel)} aria-label={`Show ${hotel.name} on map`}>
                        <MapPin size={15} />{hotel.place}
                      </button>
                      <span>{hotel.rating}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-12 flex flex-col items-center gap-4">
              <p aria-live="polite" className="text-sm text-muted">Showing {Math.min(limit, results.length)} of {results.length} stays</p>
              {limit < results.length && <Button variant="dark" onClick={() => setLimit(limit + batch)}>Load more hotels</Button>}
            </div>
          </div>
        )}
      <div className="container-luxe">
        <p className="mt-7 text-center text-sm text-muted">
          Sample collection for trip planning. Hotel listings and photos from <a className="underline underline-offset-3" href="https://www.audleytravel.com/india/accommodation" target="_blank" rel="noreferrer">Audley Travel</a>.
        </p>
      </div>
      {detail && <HotelDetail hotel={detail} onClose={() => setDetail(null)} onLocate={hotel => switchView(true, hotel)} />}
    </section>
  );
}
