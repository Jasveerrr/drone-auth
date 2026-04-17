"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { RouteData } from "@/app/map/page";

interface Props {
  onAreaChange: (data: RouteData | null) => void;
  onClear: boolean;
}

export default function MapWithDraw({ onAreaChange, onClear }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const featureGroupRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const init = async () => {
      // ── 1. Load Leaflet ──────────────────────────────
      const L = (await import("leaflet")) as any;

      // Fix default marker icons (broken in webpack)
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      // ── 2. Create map ────────────────────────────────
      const map = L.map(containerRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        zoomControl: true,
      });

      mapRef.current = map;

      // Tile layer — OpenStreetMap (free)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // ── 3. Feature group for drawn shapes ────────────
      const drawnItems = new L.FeatureGroup();
      featureGroupRef.current = drawnItems;
      map.addLayer(drawnItems);

      // ── 4. Load leaflet-draw (side-effects only) ─────
      await import("leaflet-draw");
      // @ts-ignore — leaflet-draw ships its own CSS
      await import("leaflet-draw/dist/leaflet.draw.css");

      // ── 5. Draw control ──────────────────────────────
      const drawControl = new L.Control.Draw({
        draw: {
          polygon: {
            allowIntersection: false,
            drawError: {
              color: "#e1e100",
              message: "Polygon cannot self-intersect!",
            },
            shapeOptions: {
              color: "#111111",
              weight: 2,
              fillOpacity: 0.15,
            },
          },
          polyline: false,
          circle: false,
          circlemarker: false,
          marker: false,
          rectangle: false,
        },
        edit: {
          featureGroup: drawnItems,
        },
      });

      map.addControl(drawControl);

      // ── 6. Handle draw:created ───────────────────────
      map.on("draw:created", async (e: any) => {
        // Only one polygon at a time
        drawnItems.clearLayers();
        const layer = e.layer;
        drawnItems.addLayer(layer);

        // Extract [lat, lng] points from first ring
        const latlngs: { lat: number; lng: number }[] =
          layer.getLatLngs()[0];

        console.log("Polygon layer:", layer);
        console.log("Coords:", latlngs);

        if (!latlngs || latlngs.length < 3) {
          console.warn("Too few points");
          return;
        }

        // Convert to [lng, lat] for GeoJSON (turf needs [lng, lat])
        const ring: [number, number][] = latlngs.map(
          (p) => [p.lng, p.lat] as [number, number]
        );

        // ⚠ CRITICAL: close the ring — first point == last point
        ring.push([ring[0][0], ring[0][1]]);

        try {
          // Dynamic import turf to avoid SSR crash
          const turf = await import("@turf/turf");
          const geojsonPolygon = turf.polygon([ring]);
          const areaSqm = turf.area(geojsonPolygon);

          // 1 acre = 4046.86 m²  |  shorthand: m² × 0.000247105
          const acres = areaSqm * 0.000247105;

          console.log("Area sqm:", areaSqm, "| Acres:", acres);

          const id = `route_${Date.now()}`;
          const date = new Date().toISOString().split("T")[0];
          const cost = Math.round(acres * 500);
          const water = parseFloat((acres * 20).toFixed(1));
          const fertilizer = parseFloat((acres * 5).toFixed(1));

          // Coordinates for storage — [lat, lng]
          const coordinates: [number, number][] = latlngs.map(
            (p) => [p.lat, p.lng]
          );

          onAreaChange({
            id,
            date,
            area: parseFloat(acres.toFixed(2)),
            cost,
            water,
            fertilizer,
            coordinates,
          });
        } catch (err) {
          console.error("Turf area calculation failed:", err);
        }
      });

      // ── 7. Handle draw:deleted ───────────────────────
      map.on("draw:deleted", () => {
        onAreaChange(null);
      });

      // ── 8. Handle edit:edited (recalculate after edit) ─
      map.on("draw:edited", async (e: any) => {
        const layers = e.layers;
        layers.eachLayer(async (layer: any) => {
          const latlngs: { lat: number; lng: number }[] =
            layer.getLatLngs()[0];
          if (!latlngs || latlngs.length < 3) return;

          const ring: [number, number][] = latlngs.map(
            (p) => [p.lng, p.lat] as [number, number]
          );
          ring.push([ring[0][0], ring[0][1]]);

          try {
            const turf = await import("@turf/turf");
            const geojsonPolygon = turf.polygon([ring]);
            const areaSqm = turf.area(geojsonPolygon);
            const acres = areaSqm * 0.000247105;

            onAreaChange({
              id: `route_${Date.now()}`,
              date: new Date().toISOString().split("T")[0],
              area: parseFloat(acres.toFixed(2)),
              cost: Math.round(acres * 500),
              water: parseFloat((acres * 20).toFixed(1)),
              fertilizer: parseFloat((acres * 5).toFixed(1)),
              coordinates: latlngs.map((p) => [p.lat, p.lng]),
            });
          } catch (err) {
            console.error("Turf recalc failed:", err);
          }
        });
      });
    };

    init();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clear polygon from outside (Clear button in panel)
  useEffect(() => {
    if (onClear && featureGroupRef.current) {
      featureGroupRef.current.clearLayers();
    }
  }, [onClear]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
