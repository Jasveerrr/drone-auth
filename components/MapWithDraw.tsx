"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { RouteData } from "@/app/map/page";

export interface FlyToCoords {
  lat: number;
  lng: number;
  ts: number; // timestamp to allow re-flying to same coords
}

export interface RouteCoords {
  start: [number, number]; // [lat, lng]
  end: [number, number];   // [lat, lng]
  ts: number;
}

interface Props {
  onAreaChange: (data: RouteData | null) => void;
  onClear: boolean;
  flyToCoords?: FlyToCoords | null;
  routeCoords?: RouteCoords | null;
}

export default function MapWithDraw({ onAreaChange, onClear, flyToCoords, routeCoords }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef       = useRef<any>(null);
  const featureGroupRef = useRef<any>(null);

  // Route layer refs — cleaned before each new draw
  const routeMarkersRef = useRef<any[]>([]);
  const routePolylineRef = useRef<any>(null);

  // ── 1. Init map (runs once) ──────────────────────────────
  useEffect(() => {
    // Guard 1: already have a map instance in the ref
    if (mapRef.current) return;
    // Guard 2: container DOM node not yet available
    if (!containerRef.current) return;
    // Guard 3: Leaflet already attached to this DOM node
    //          (React 18 Strict Mode runs effects twice in dev)
    if ((containerRef.current as any)._leaflet_id) return;

    let cancelled = false; // abort flag for async init

    const init = async () => {
      const L = (await import("leaflet")) as any;

      // Bail out if cleanup already ran while we were awaiting the import
      if (cancelled || !containerRef.current) return;
      // Re-check _leaflet_id after the async gap
      if ((containerRef.current as any)._leaflet_id) return;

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

      const map = L.map(containerRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        zoomControl: true,
      });

      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Feature group for drawn polygons
      const drawnItems = new L.FeatureGroup();
      featureGroupRef.current = drawnItems;
      map.addLayer(drawnItems);

      await import("leaflet-draw");
      if (cancelled) return; // cleanup ran during leaflet-draw import
      // @ts-ignore
      await import("leaflet-draw/dist/leaflet.draw.css");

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
        edit: { featureGroup: drawnItems },
      });

      map.addControl(drawControl);

      map.on("draw:created", async (e: any) => {
        drawnItems.clearLayers();
        const layer = e.layer;
        drawnItems.addLayer(layer);

        const latlngs: { lat: number; lng: number }[] = layer.getLatLngs()[0];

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
          console.error("Turf area calculation failed:", err);
        }
      });

      map.on("draw:deleted", () => onAreaChange(null));

      map.on("draw:edited", async (e: any) => {
        const layers = e.layers;
        layers.eachLayer(async (layer: any) => {
          const latlngs: { lat: number; lng: number }[] = layer.getLatLngs()[0];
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
      cancelled = true; // stop the async init if it's still in-flight
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      featureGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── 2. Clear polygon when panel "Clear" is pressed ───────
  useEffect(() => {
    if (onClear && featureGroupRef.current) {
      featureGroupRef.current.clearLayers();
    }
  }, [onClear]);

  // ── 3. FlyTo — triggered when flyToCoords prop changes ───
  useEffect(() => {
    if (!flyToCoords || !mapRef.current) return;
    mapRef.current.flyTo([flyToCoords.lat, flyToCoords.lng], 15, {
      animate: true,
      duration: 1.2,
    });
  }, [flyToCoords]);

  // ── 4. Route drawing — triggered when routeCoords changes ─
  useEffect(() => {
    if (!routeCoords || !mapRef.current) return;

    const map = mapRef.current;

    // Dynamically import L so we can create markers/polyline
    import("leaflet").then((LModule) => {
      const L = LModule as any;

      // Clean up previous route layers
      routeMarkersRef.current.forEach((m) => map.removeLayer(m));
      routeMarkersRef.current = [];
      if (routePolylineRef.current) {
        map.removeLayer(routePolylineRef.current);
        routePolylineRef.current = null;
      }

      const { start, end } = routeCoords;

      // Green start marker
      const startIcon = L.divIcon({
        className: "",
        html: `<div style="
          width:14px;height:14px;border-radius:50%;
          background:#16A34A;border:2.5px solid #fff;
          box-shadow:0 2px 6px rgba(0,0,0,0.35);
        "></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      // Red end marker
      const endIcon = L.divIcon({
        className: "",
        html: `<div style="
          width:14px;height:14px;border-radius:50%;
          background:#DC2626;border:2.5px solid #fff;
          box-shadow:0 2px 6px rgba(0,0,0,0.35);
        "></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const startMarker = L.marker(start, { icon: startIcon })
        .addTo(map)
        .bindPopup("Start");
      const endMarker = L.marker(end, { icon: endIcon })
        .addTo(map)
        .bindPopup("End");

      routeMarkersRef.current = [startMarker, endMarker];

      // Straight-line polyline (dashed)
      const polyline = L.polyline([start, end], {
        color: "#111111",
        weight: 2.5,
        dashArray: "8 6",
        opacity: 0.85,
      }).addTo(map);

      routePolylineRef.current = polyline;

      // Fit map to show both markers with padding
      const bounds = L.latLngBounds([start, end]);
      map.fitBounds(bounds, { padding: [60, 60] });
    });
  }, [routeCoords]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
