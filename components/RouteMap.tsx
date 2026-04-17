"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

interface Props {
  coordinates: [number, number][];
}

export default function RouteMap({ coordinates }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    if (!coordinates || coordinates.length === 0) return;

    const init = async () => {
      const L = (await import("leaflet")) as any;

      // Fix icons
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      // Center on midpoint of saved coords
      const avgLat = coordinates.reduce((s, c) => s + c[0], 0) / coordinates.length;
      const avgLng = coordinates.reduce((s, c) => s + c[1], 0) / coordinates.length;

      const map = L.map(containerRef.current, {
        center: [avgLat, avgLng],
        zoom: 14,
        zoomControl: true,
        scrollWheelZoom: true,
      });

      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const polygon = L.polygon(coordinates, {
        color: "#111111",
        weight: 2,
        fillColor: "#111111",
        fillOpacity: 0.15,
      }).addTo(map);

      map.fitBounds(polygon.getBounds(), { padding: [40, 40] });
    };

    init();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
  );
}
