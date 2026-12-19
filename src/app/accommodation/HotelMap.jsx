"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { mapStyle } from "./mapStyle";
import styles from "./stays.module.css";

const coordinates = ({ position: [lat, lng] }) => [lng, lat];

function preview(map, hotel, setActive) {
  const container = document.createElement("div");
  const popup = new maplibregl.Popup({
    className: styles.popup, offset: 23, maxWidth: "none", focusAfterOpen: false,
  }).setLngLat(coordinates(hotel)).setDOMContent(container).addTo(map);
  setActive({ hotel, container, popup });
  popup.on("close", () => setActive(current => current?.popup === popup ? null : current));
  return popup;
}

function HotelPreview({ hotel, nearby, onSelect, onOpen }) {
  const index = nearby.indexOf(hotel);
  return (
    <div className={styles.preview}>
      <button onClick={() => onOpen(hotel)} aria-label={`View details for ${hotel.name}`}>
        <Image src={`/images/demo-stays/${hotel.slug}.webp`} width={150} height={106} alt="" unoptimized />
        View details <ArrowRight size={16} />
      </button>
      <div>
        <h4>{hotel.name}</h4>
        <small>Rated {hotel.rating} · {hotel.country}</small>
        <p>{hotel.place}</p>
        {nearby.length > 1 && (
          <div className={styles.pager}>
            <button aria-label="Previous hotel here" onClick={() => onSelect(nearby.at(index - 1))}><ChevronLeft size={16} /></button>
            {index + 1} of {nearby.length}
            <button aria-label="Next hotel here" onClick={() => onSelect(nearby[(index + 1) % nearby.length])}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HotelMap({ hotels, target, onOpen }) {
  const canvas = useRef(null);
  const controls = useRef(null);
  const list = useRef(null);
  const [visible, setVisible] = useState(hotels);
  const [active, setActive] = useState(null);
  const [failed, setFailed] = useState(false);

  // Several listings share a destination centre. Use one pin with a browsable preview.
  const locations = useMemo(() => {
    const groups = new Map();
    for (const hotel of hotels) {
      const key = hotel.position.join();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(hotel);
    }
    return groups;
  }, [hotels]);

  useEffect(() => {
    let map;
    try {
      map = new maplibregl.Map({
        container: canvas.current, style: mapStyle, center: [80, 22], zoom: 4,
        minZoom: 2, maxZoom: 14, scrollZoom: false, renderWorldCopies: false,
      });
    } catch {
      const frame = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(frame);
    }
    map.addControl(new maplibregl.NavigationControl(), "bottom-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "imperial" }), "bottom-left");
    map.on("error", event => {
      if (event.sourceId === "world" && !event.tile) setFailed(true);
    });
    const resize = new ResizeObserver(() => map.resize());
    resize.observe(canvas.current);
    controls.current = { map };
    return () => {
      resize.disconnect();
      controls.current = null;
      map.remove();
    };
  }, []);

  useEffect(() => {
    const api = controls.current;
    if (!api) return;
    const { map } = api;
    const bounds = new maplibregl.LngLatBounds();
    let popup;
    function select(hotel, center = false) {
      popup?.remove();
      const point = coordinates(hotel);
      const { x, y } = map.project(point);
      const { clientWidth: width, clientHeight: height } = canvas.current;
      if (center || x < 235 || x > width - 235 || y < 205 || y > height - 30) {
        map.jumpTo({ center: point, padding: { top: Math.max(0, 425 - height) },
          zoom: center ? Math.max(map.getZoom(), 8) : map.getZoom() });
      }
      popup = preview(map, hotel, setActive);
    }
    const pins = [];
    for (const group of locations.values()) {
      const hotel = group[0];
      const point = coordinates(hotel);
      bounds.extend(point);
      const pin = document.createElement("button");
      pin.className = styles.pin;
      pin.title = group.length === 1 ? hotel.name : `${hotel.place} · ${group.length} stays`;
      pin.setAttribute("aria-label", pin.title);
      pin.addEventListener("click", event => {
        event.stopPropagation();
        select(hotel);
      });
      pins.push(new maplibregl.Marker({ element: pin, anchor: "bottom" }).setLngLat(point).addTo(map));
    }
    const refresh = () => {
      const area = map.getBounds();
      setVisible(hotels.filter(h => area.contains(coordinates(h))));
    };
    api.select = select;
    api.reset = () => {
      popup?.remove();
      map.setPadding({ top: 0, right: 0, bottom: 0, left: 0 });
      map.fitBounds(bounds, { padding: { top: 45, bottom: 20, left: 25, right: 25 }, maxZoom: 9, duration: 0 });
      refresh();
      list.current.scrollTop = 0;
    };
    map.on("moveend", refresh);
    api.reset();
    return () => {
      map.off("moveend", refresh);
      popup?.remove();
      pins.forEach(pin => pin.remove());
    };
  }, [locations, hotels]);

  useEffect(() => {
    if (target) controls.current?.select(target, true);
  }, [target]);

  useEffect(() => {
    if (!active) return;
    const row = list.current.querySelector('[aria-pressed="true"]');
    if (row) list.current.scrollTop = row.offsetTop;
  }, [active, visible]);

  const shown = failed ? hotels : visible;
  return (
    <>
      <div className={styles.mapLayout}>
        <div className="relative isolate">
          <div className={styles.map} ref={canvas} aria-label="Map of accommodation" role="region" />
          {failed ? <p className={styles.error} role="status">Map unavailable. Select a hotel from the list to see its details.</p> :
            <button className={styles.reset} onClick={() => controls.current?.reset()}>Reset map</button>}
        </div>
        <div className={styles.side}>
          <h3>Hotels on the map <span aria-live="polite">{shown.length}</span></h3>
          <ul ref={list}>
            {shown.map(hotel => (
              <li key={hotel.slug}>
                <button aria-pressed={active?.hotel === hotel} onClick={() => {
                  if (failed) return onOpen(hotel);
                  controls.current.select(hotel, true);
                  if (window.innerWidth < 768) canvas.current.scrollIntoView({ block: "center" });
                }}>
                  <span>{hotel.name}<small>Rated {hotel.rating} · {hotel.country}</small></span>
                </button>
              </li>
            ))}
            {!shown.length && <li className="p-5">No hotels in this area. Zoom out or reset the map.</li>}
          </ul>
        </div>
      </div>
      {active && locations.has(active.hotel.position.join()) && createPortal(
        <HotelPreview hotel={active.hotel} nearby={locations.get(active.hotel.position.join())}
          onSelect={hotel => controls.current.select(hotel)} onOpen={onOpen} />,
        active.container
      )}
      <p className="mt-4 text-center text-sm text-muted">Pins show approximate locations. Select a house to explore stays nearby.</p>
    </>
  );
}
