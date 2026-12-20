import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landAtlas from 'world-atlas/land-110m.json';
import { Plus, Minus, Play, Pause, LocateFixed, Sun, Moon } from 'lucide-react';
import { Language } from '../types/academic';
import { siteConfig } from '../data/siteConfig';
import { VISITOR_PINS, VisitorPin } from '../data/worldMapData';

interface VisitorMapWidgetProps {
  lang: Language;
  variant?: 'cover' | 'sidebar';
  onPageviewsReady?: (views: number) => void;
}

const STORAGE_VIEWS_KEY = 'novaichen_pageviews_v3';
const QUICK_FLY_IDS_COVER = ['shanghai', 'bay', 'munich', 'tokyo', 'sydney'];
const QUICK_FLY_IDS_SIDEBAR = ['shanghai', 'bay', 'munich', 'tokyo'];

// Decode Natural Earth 110m landmass geometry once at module load
const worldLandGeo = feature(
  landAtlas as unknown as Topology,
  (landAtlas as unknown as Topology).objects.land as GeometryCollection
);
const graticuleGeo = geoGraticule10();

function normalizeAngleDelta(target: number, current: number): number {
  let diff = ((target - current + 180) % 360 + 360) % 360 - 180;
  if (diff < -180) diff += 360;
  return diff;
}

/**
 * Compact Theme-Adaptive 3D Orthographic Visitor Earth Globe (60fps Retina Canvas + Natural Earth 110m):
 * - Automatically adapts between Porcelain-Ocean Light Mode and Midnight-Sapphire Dark Mode
 *   (and includes an optional quick light/dark tone toggle right on the globe widget)
 * - Free 360° drag-to-rotate with smooth damped inertia, scroll/double-click zoom, and 33 global hubs
 */
export const VisitorMapWidget: React.FC<VisitorMapWidgetProps> = ({
  lang,
  variant = 'sidebar',
  onPageviewsReady,
}) => {
  const externalContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [pageviews, setPageviews] = useState<number>(siteConfig.visitorMap.initialPageviews);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredPin, setHoveredPin] = useState<VisitorPin | null>(null);
  const [focusedPin, setFocusedPin] = useState<VisitorPin | null>(VISITOR_PINS[0]);
  const [zoomDisplay, setZoomDisplay] = useState(1);
  const [siteDark, setSiteDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );
  const [toneOverride, setToneOverride] = useState<'light' | 'dark' | null>(null);

  const isSidebar = variant === 'sidebar';
  const globeDark = variant === 'cover' ? true : toneOverride ? toneOverride === 'dark' : siteDark;

  // Observe global Light/Dark mode toggles so the globe adapts instantaneously
  useEffect(() => {
    const sync = () => setSiteDark(document.documentElement.classList.contains('dark'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  // Reset manual override whenever site theme toggles so it stays intuitive
  useEffect(() => {
    setToneOverride(null);
  }, [siteDark]);

  const useExternalWidget =
    siteConfig.visitorMap.provider !== 'builtin' && Boolean(siteConfig.visitorMap.scriptUrl);

  const stateRef = useRef({
    rotLon: -116,
    rotLat: -26,
    velLon: 0,
    velLat: 0,
    scale: 1,
    targetScale: 1,
    flyTarget: null as { lon: number; lat: number } | null,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: false,
    lastPointerX: 0,
    lastPointerY: 0,
    autoSpin: true,
    hoveredId: null as string | null,
    focusedId: 'shanghai' as string | null,
    isDark: globeDark,
    width: isSidebar ? 222 : 368,
    height: isSidebar ? 142 : 214,
  });

  const homePin = VISITOR_PINS[0];
  const arcData = useMemo(() => {
    return VISITOR_PINS.filter((p) => p.arc).map((pin, idx) => {
      const interp = geoInterpolate([homePin.lon, homePin.lat], [pin.lon, pin.lat]);
      const samples: Array<[number, number]> = [];
      const steps = 30;
      for (let i = 0; i <= steps; i++) {
        samples.push(interp(i / steps));
      }
      return {
        pin,
        samples,
        phaseOffset: idx * 0.13,
      };
    });
  }, [homePin.lat, homePin.lon]);

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    stateRef.current.hoveredId = hoveredPin?.id ?? null;
  }, [hoveredPin]);

  useEffect(() => {
    stateRef.current.focusedId = focusedPin?.id ?? null;
  }, [focusedPin]);

  useEffect(() => {
    stateRef.current.isDark = globeDark;
  }, [globeDark]);

  useEffect(() => {
    if (useExternalWidget) return;
    try {
      const saved = Number(
        localStorage.getItem(STORAGE_VIEWS_KEY) || siteConfig.visitorMap.initialPageviews
      );
      const alreadyCounted = sessionStorage.getItem('novaichen_counted_session');
      const next = alreadyCounted ? saved : saved + 1;
      localStorage.setItem(STORAGE_VIEWS_KEY, String(next));
      sessionStorage.setItem('novaichen_counted_session', '1');
      setPageviews(next);
      onPageviewsReady?.(next);
    } catch {
      setPageviews(siteConfig.visitorMap.initialPageviews);
      onPageviewsReady?.(siteConfig.visitorMap.initialPageviews);
    }
  }, [useExternalWidget, onPageviewsReady]);

  useEffect(() => {
    if (!useExternalWidget) return;
    const container = externalContainerRef.current;
    if (!container) return;
    container.innerHTML = '';
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.id =
      siteConfig.visitorMap.provider === 'mapmyvisitors' ? 'mapmyvisitors' : 'clustrmaps';
    script.src = siteConfig.visitorMap.scriptUrl;
    container.appendChild(script);
  }, [useExternalWidget]);

  const flyToPin = (pin: VisitorPin) => {
    setFocusedPin(pin);
    stateRef.current.velLon = 0;
    stateRef.current.velLat = 0;
    stateRef.current.flyTarget = { lon: -pin.lon, lat: -pin.lat };
  };

  const adjustZoom = (delta: number) => {
    const next = Math.max(
      0.85,
      Math.min(2.8, Number((stateRef.current.targetScale + delta).toFixed(2)))
    );
    stateRef.current.targetScale = next;
    setZoomDisplay(next);
  };

  const resetGlobe = () => {
    stateRef.current.targetScale = 1;
    setZoomDisplay(1);
    flyToPin(homePin);
    setAutoSpin(true);
  };

  // Main 60fps 3D Orthographic Globe Canvas Engine (Light & Dark Adaptive)
  useEffect(() => {
    if (useExternalWidget) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = stage.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width));
      const h = Math.max(134, Math.round(rect.height));
      stateRef.current.width = w;
      stateRef.current.height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 0.16 : -0.16;
      adjustZoom(factor);
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });

    const projection = geoOrthographic().clipAngle(90).precision(0.4);
    const path = geoPath(projection, ctx);

    let rafId = 0;

    const renderFrame = (timeMs: number) => {
      const s = stateRef.current;
      const dark = s.isDark;
      const w = s.width;
      const h = s.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseRadius = Math.min(w, h) * 0.44;

      s.scale += (s.targetScale - s.scale) * 0.14;
      const radius = baseRadius * s.scale;

      if (s.flyTarget) {
        const dLon = normalizeAngleDelta(s.flyTarget.lon, s.rotLon);
        const dLat = s.flyTarget.lat - s.rotLat;
        s.rotLon += dLon * 0.11;
        s.rotLat += dLat * 0.11;
        if (Math.abs(dLon) < 0.15 && Math.abs(dLat) < 0.15) {
          s.rotLon = s.flyTarget.lon;
          s.rotLat = s.flyTarget.lat;
          s.flyTarget = null;
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velLon) > 0.015 || Math.abs(s.velLat) > 0.015) {
          s.rotLon += s.velLon;
          s.rotLat = Math.max(-68, Math.min(68, s.rotLat + s.velLat));
          s.velLon *= 0.94;
          s.velLat *= 0.92;
        } else if (s.autoSpin) {
          s.rotLon += 0.14 / Math.max(0.9, s.scale * 0.85);
        }
      }

      if (s.rotLon > 180) s.rotLon -= 360;
      if (s.rotLon < -180) s.rotLon += 360;

      projection.scale(radius).translate([cx, cy]).rotate([s.rotLon, s.rotLat, 0]);
      ctx.clearRect(0, 0, w, h);

      // 1. Atmospheric Outer Halo
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.92, cx, cy, radius * 1.18);
      if (dark) {
        haloGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
        haloGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.06)');
        haloGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      } else {
        haloGrad.addColorStop(0, 'rgba(23, 75, 120, 0.14)');
        haloGrad.addColorStop(0.55, 'rgba(23, 75, 120, 0.04)');
        haloGrad.addColorStop(1, 'rgba(23, 75, 120, 0)');
      }
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();

      // 2. 3D Ocean Sphere (Porcelain-Ocean Light vs. Midnight-Sapphire Dark)
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.34,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      if (dark) {
        oceanGrad.addColorStop(0, '#1c3654');
        oceanGrad.addColorStop(0.52, '#102036');
        oceanGrad.addColorStop(1, '#070f1d');
      } else {
        oceanGrad.addColorStop(0, '#f7fbff');
        oceanGrad.addColorStop(0.56, '#dceaf6');
        oceanGrad.addColorStop(1, '#b5cfe5');
      }

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = oceanGrad;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 3. Delicate Champagne-Gold Latitude / Longitude Graticule
      ctx.beginPath();
      path(graticuleGeo);
      ctx.strokeStyle = dark ? 'rgba(250, 204, 21, 0.11)' : 'rgba(180, 134, 24, 0.11)';
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // 4. Natural Earth 110m Landmasses
      ctx.beginPath();
      path(worldLandGeo);
      ctx.fillStyle = dark ? 'rgba(206, 224, 242, 0.44)' : 'rgba(23, 75, 120, 0.24)';
      ctx.fill();
      ctx.strokeStyle = dark ? 'rgba(226, 240, 255, 0.34)' : 'rgba(23, 75, 120, 0.44)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // 5. True 3D Golden Great-Circle Connection Arcs + Flowing Yellow Pulses
      const centerGeo: [number, number] = [-s.rotLon, -s.rotLat];
      const pulseClock = (timeMs * 0.00038) % 1;

      for (const arc of arcData) {
        const isHighlighted = s.hoveredId === arc.pin.id || s.focusedId === arc.pin.id;

        ctx.beginPath();
        let started = false;
        for (const pt of arc.samples) {
          if (geoDistance(pt, centerGeo) <= Math.PI * 0.505) {
            const xy = projection(pt);
            if (xy) {
              if (!started) {
                ctx.moveTo(xy[0], xy[1]);
                started = true;
              } else {
                ctx.lineTo(xy[0], xy[1]);
              }
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = dark
          ? isHighlighted
            ? 'rgba(253, 224, 71, 0.88)'
            : 'rgba(250, 204, 21, 0.44)'
          : isHighlighted
            ? 'rgba(217, 119, 6, 0.86)'
            : 'rgba(217, 154, 22, 0.48)';
        ctx.lineWidth = isHighlighted ? 1.45 : 0.95;
        ctx.stroke();

        // Vivid golden-yellow flowing pulses gliding along each great-circle arc
        const pulsePhases = [
          (pulseClock + arc.phaseOffset) % 1,
          (pulseClock + arc.phaseOffset + 0.52) % 1,
        ];
        const samplePt = (u: number): [number, number] => {
          const clamped = Math.max(0, Math.min(1, u));
          const idxF = clamped * (arc.samples.length - 1);
          const i0 = Math.floor(idxF);
          const i1 = Math.min(arc.samples.length - 1, i0 + 1);
          const f = idxF - i0;
          return [
            arc.samples[i0][0] + (arc.samples[i1][0] - arc.samples[i0][0]) * f,
            arc.samples[i0][1] + (arc.samples[i1][1] - arc.samples[i0][1]) * f,
          ];
        };

        for (let pIdx = 0; pIdx < pulsePhases.length; pIdx++) {
          const t = pulsePhases[pIdx];
          // Draw second pulse only on every other arc to keep flow refined and uncluttered
          if (pIdx === 1 && arc.pin.visits < 95) continue;

          const headGeo = samplePt(t);
          const headDist = geoDistance(headGeo, centerGeo);
          if (headDist >= Math.PI * 0.495) continue;

          const pxy = projection(headGeo);
          if (!pxy) continue;
          const fade = Math.min(1, (Math.PI * 0.5 - headDist) * 4.2);

          // Soft golden comet tail behind the moving dot
          const tailOffsets = [0.025, 0.052, 0.08];
          for (let k = 0; k < tailOffsets.length; k++) {
            const tu = t - tailOffsets[k];
            if (tu < 0) continue;
            const tGeo = samplePt(tu);
            if (geoDistance(tGeo, centerGeo) >= Math.PI * 0.495) continue;
            const txy = projection(tGeo);
            if (!txy) continue;
            const tailAlpha = ((0.52 - k * 0.15) * fade).toFixed(3);
            ctx.beginPath();
            ctx.arc(txy[0], txy[1], (isHighlighted ? 1.85 : 1.35) - k * 0.3, 0, Math.PI * 2);
            ctx.fillStyle = dark
              ? `rgba(250, 204, 21, ${tailAlpha})`
              : `rgba(245, 158, 11, ${tailAlpha})`;
            ctx.fill();
          }

          // Warm golden-yellow glow halo
          const haloR = isHighlighted ? 6.2 : 4.8;
          const pHalo = ctx.createRadialGradient(pxy[0], pxy[1], 0.4, pxy[0], pxy[1], haloR);
          pHalo.addColorStop(
            0,
            dark
              ? `rgba(253, 224, 71, ${(0.72 * fade).toFixed(3)})`
              : `rgba(250, 204, 21, ${(0.66 * fade).toFixed(3)})`
          );
          pHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.beginPath();
          ctx.arc(pxy[0], pxy[1], haloR, 0, Math.PI * 2);
          ctx.fillStyle = pHalo;
          ctx.fill();

          // Crisp vivid yellow dot core
          const dotR = isHighlighted ? 2.75 : 2.15;
          ctx.beginPath();
          ctx.arc(pxy[0], pxy[1], dotR, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(253, 224, 71, ${fade.toFixed(3)})`
            : `rgba(250, 204, 21, ${fade.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(254, 249, 195, ${(0.9 * fade).toFixed(3)})`
            : `rgba(180, 83, 9, ${(0.75 * fade).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // 6. Front-Hemisphere Visitor City Beacons (33 Global Hubs)
      const livePulse = (Math.sin(timeMs * 0.004) + 1) * 0.5;
      let pendingLabel: { x: number; y: number; r: number; label: string } | null = null;
      const pinScale = isSidebar ? 0.82 : 1;

      for (const pin of VISITOR_PINS) {
        const dist = geoDistance([pin.lon, pin.lat], centerGeo);
        if (dist > Math.PI * 0.495) continue;

        const xy = projection([pin.lon, pin.lat]);
        if (!xy) continue;

        const limbFade = Math.min(1, (Math.PI * 0.5 - dist) * 4.5);
        const isSelected = s.hoveredId === pin.id || s.focusedId === pin.id;
        const baseR =
          (pin.isLive ? 4.2 : pin.visits >= 120 ? 3.0 : pin.visits >= 60 ? 2.4 : 1.9) * pinScale;
        const r =
          (isSelected ? baseR + 1.0 : baseR) *
          Math.min(1.2, Math.max(0.86, s.scale * 0.92));

        if (pin.isLive || isSelected) {
          const ringR = r + 2.4 + livePulse * 4.5;
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], ringR, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(56, 189, 248, ${((1 - livePulse) * 0.65 * limbFade).toFixed(3)})`
            : `rgba(23, 75, 120, ${((1 - livePulse) * 0.58 * limbFade).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Soft halo
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], r + 2.2, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? pin.isLive || isSelected
            ? `rgba(56, 189, 248, ${(0.28 * limbFade).toFixed(3)})`
            : `rgba(255, 255, 255, ${(0.16 * limbFade).toFixed(3)})`
          : pin.isLive || isSelected
            ? `rgba(23, 75, 120, ${(0.22 * limbFade).toFixed(3)})`
            : `rgba(255, 255, 255, ${(0.45 * limbFade).toFixed(3)})`;
        ctx.fill();

        // Crisp core dot
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? pin.isLive
            ? `rgba(56, 189, 248, ${limbFade.toFixed(3)})`
            : isSelected
              ? `rgba(125, 211, 252, ${limbFade.toFixed(3)})`
              : `rgba(255, 255, 255, ${limbFade.toFixed(3)})`
          : pin.isLive
            ? `rgba(23, 75, 120, ${limbFade.toFixed(3)})`
            : isSelected
              ? `rgba(15, 58, 98, ${limbFade.toFixed(3)})`
              : `rgba(29, 89, 142, ${(0.88 * limbFade).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = dark
          ? `rgba(10, 18, 34, ${(0.82 * limbFade).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.92 * limbFade).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        ctx.stroke();

        if (isSelected && limbFade > 0.42) {
          pendingLabel = { x: xy[0], y: xy[1], r, label: pin.shortLabel[lang] };
        }
      }

      // 7. Inner Rim Specular Shading
      const rimGrad = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.25,
        radius * 0.72,
        cx,
        cy,
        radius
      );
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      if (dark) {
        rimGrad.addColorStop(0.85, 'rgba(125, 211, 252, 0.05)');
        rimGrad.addColorStop(1, 'rgba(186, 230, 253, 0.26)');
      } else {
        rimGrad.addColorStop(0.82, 'rgba(23, 75, 120, 0.04)');
        rimGrad.addColorStop(1, 'rgba(23, 75, 120, 0.16)');
      }
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = rimGrad;
      ctx.fill();

      ctx.restore();

      // Crisp Outer Rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.28)' : 'rgba(23, 75, 120, 0.28)';
      ctx.lineWidth = 0.95;
      ctx.stroke();

      // Floating city label pill rendered outside circle clip & clamped cleanly inside canvas
      if (pendingLabel) {
        ctx.font = '600 10.5px "Outfit", "Noto Sans SC", sans-serif';
        const textW = ctx.measureText(pendingLabel.label).width;
        const bw = textW + 10;
        const bh = 18;
        let drawX = pendingLabel.x + pendingLabel.r + 6;
        if (drawX + bw > w - 6) {
          drawX = pendingLabel.x - pendingLabel.r - 6 - bw;
        }
        drawX = Math.max(6, Math.min(w - bw - 6, drawX));
        const by = Math.max(6, Math.min(h - bh - 6, pendingLabel.y - 9));

        ctx.fillStyle = dark ? 'rgba(10, 18, 34, 0.86)' : 'rgba(255, 255, 255, 0.94)';
        ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.45)' : 'rgba(23, 75, 120, 0.34)';
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.roundRect(drawX, by, bw, bh, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = dark ? '#f0f9ff' : '#12385c';
        ctx.fillText(pendingLabel.label, drawX + 5, by + 12.5);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('wheel', onWheel);
    };
  }, [useExternalWidget, arcData, lang, isSidebar]);

  const findPinAt = (clientX: number, clientY: number): VisitorPin | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const s = stateRef.current;
    const cx = s.width * 0.5;
    const cy = s.height * 0.5;
    const radius = Math.min(s.width, s.height) * 0.44 * s.scale;
    const projection = geoOrthographic()
      .clipAngle(90)
      .scale(radius)
      .translate([cx, cy])
      .rotate([s.rotLon, s.rotLat, 0]);
    const centerGeo: [number, number] = [-s.rotLon, -s.rotLat];

    let best: VisitorPin | null = null;
    let bestDist = 15;
    for (const pin of VISITOR_PINS) {
      if (geoDistance([pin.lon, pin.lat], centerGeo) > Math.PI * 0.495) continue;
      const xy = projection([pin.lon, pin.lat]);
      if (!xy) continue;
      const d = Math.hypot(px - xy[0], py - xy[1]);
      if (d < bestDist) {
        bestDist = d;
        best = pin;
      }
    }
    return best;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = stateRef.current;
    s.dragging = true;
    s.dragMoved = false;
    s.flyTarget = null;
    s.velLon = 0;
    s.velLat = 0;
    s.dragStartX = e.clientX;
    s.dragStartY = e.clientY;
    s.lastPointerX = e.clientX;
    s.lastPointerY = e.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (s.dragging) {
      const dx = e.clientX - s.lastPointerX;
      const dy = e.clientY - s.lastPointerY;
      if (Math.hypot(e.clientX - s.dragStartX, e.clientY - s.dragStartY) > 4) {
        s.dragMoved = true;
      }
      const sensitivity = 0.4 / Math.max(0.85, s.scale);
      const dLon = dx * sensitivity;
      const dLat = -dy * sensitivity;
      s.rotLon += dLon;
      s.rotLat = Math.max(-68, Math.min(68, s.rotLat + dLat));
      s.velLon = dLon;
      s.velLat = dLat;
      s.lastPointerX = e.clientX;
      s.lastPointerY = e.clientY;
      return;
    }

    const hit = findPinAt(e.clientX, e.clientY);
    setHoveredPin((prev) => (prev?.id === hit?.id ? prev : hit));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);

    if (!s.dragMoved) {
      const hit = findPinAt(e.clientX, e.clientY);
      if (hit) {
        flyToPin(hit);
      }
    }
  };

  const handleDoubleClick = () => {
    adjustZoom(stateRef.current.targetScale > 1.8 ? -0.9 : 0.45);
  };

  if (useExternalWidget) {
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)]/90 p-2.5">
        <div ref={externalContainerRef} />
      </div>
    );
  }

  const activeDisplayPin = hoveredPin || focusedPin;
  const quickIds = isSidebar ? QUICK_FLY_IDS_SIDEBAR : QUICK_FLY_IDS_COVER;

  const ctrlBtnClass = globeDark
    ? 'border-white/20 bg-slate-950/68 text-white/90 hover:bg-slate-900 hover:text-white'
    : 'border-[var(--theme-divider)] bg-white/88 text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]';

  return (
    <div
      className={
        isSidebar
          ? `w-full select-none overflow-hidden rounded-2xl border p-2.5 transition-colors duration-300 ${
              globeDark
                ? 'border-slate-700/80 bg-[#0d1522]/94 shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
                : 'border-[var(--theme-divider)] bg-[var(--page-bg)]/92 shadow-[0_4px_16px_rgba(23,75,120,0.06)]'
            }`
          : 'w-full select-none overflow-hidden rounded-2xl border border-white/20 bg-slate-950/48 p-3 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.3)]'
      }
    >
      {/* Compact Top Status Readout + Quick Light/Dark Globe Tone Toggle */}
      <div className="mb-1.5 flex items-center justify-between gap-1.5 px-0.5">
        <div className="min-w-0 flex-1">
          <div
            className={`truncate font-mono text-[10.5px] font-semibold tracking-wide ${
              globeDark ? 'text-sky-200/95' : 'text-[var(--theme-color)]'
            }`}
          >
            {activeDisplayPin
              ? `${activeDisplayPin.shortLabel[lang]} · ${activeDisplayPin.visits}`
              : `${pageviews.toLocaleString()} ${lang === 'zh' ? '浏览' : 'Views'}`}
          </div>
          <div
            className={`font-mono text-[10px] ${
              globeDark ? 'text-slate-400' : 'text-[var(--text-muted)]'
            }`}
          >
            {pageviews.toLocaleString()} {lang === 'zh' ? '访问' : 'views'} · {VISITOR_PINS.length}{' '}
            {lang === 'zh' ? '地区' : 'hubs'}
            {zoomDisplay !== 1 ? ` · ${zoomDisplay.toFixed(1)}×` : ''}
          </div>
        </div>

        {isSidebar && (
          <button
            type="button"
            onClick={() => setToneOverride(globeDark ? 'light' : 'dark')}
            title={
              globeDark
                ? lang === 'zh'
                  ? '切换浅色地球'
                  : 'Light globe'
                : lang === 'zh'
                  ? '切换深色地球'
                  : 'Dark globe'
            }
            aria-label="Toggle globe light or dark tone"
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${ctrlBtnClass}`}
          >
            {globeDark ? <Sun className="h-3 w-3 text-sky-300" /> : <Moon className="h-3 w-3" />}
          </button>
        )}
      </div>

      {/* Interactive 3D Orthographic Earth Stage */}
      <div
        ref={stageRef}
        className={`relative w-full overflow-hidden rounded-xl transition-colors duration-300 ${
          isSidebar ? 'h-[142px]' : 'h-[214px]'
        } ${
          globeDark
            ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(23,50,82,0.42),rgba(7,13,24,0.86))]'
            : 'bg-[radial-gradient(circle_at_50%_50%,rgba(232,242,251,0.85),rgba(244,248,252,0.96))]'
        }`}
      >
        <canvas
          ref={canvasRef}
          data-globe="true"
          role="img"
          aria-label="Interactive 3D Global Visitor Earth Globe"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={() => {
            if (!stateRef.current.dragging) setHoveredPin(null);
          }}
          onDoubleClick={handleDoubleClick}
          className={`block h-full w-full touch-none ${
            isDragging ? 'cursor-grabbing' : hoveredPin ? 'cursor-pointer' : 'cursor-grab'
          }`}
        />

        {/* Compact Bottom-Left Controls */}
        <div className="absolute bottom-1.5 left-1.5 flex flex-col gap-0.5">
          <button
            type="button"
            onClick={() => adjustZoom(0.3)}
            title={lang === 'zh' ? '放大' : 'Zoom in'}
            aria-label="Zoom in globe"
            className={`flex h-5 w-5 items-center justify-center rounded border backdrop-blur-xs transition-colors ${ctrlBtnClass}`}
          >
            <Plus className="h-2.5 w-2.5" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(-0.3)}
            title={lang === 'zh' ? '缩小' : 'Zoom out'}
            aria-label="Zoom out globe"
            className={`flex h-5 w-5 items-center justify-center rounded border backdrop-blur-xs transition-colors ${ctrlBtnClass}`}
          >
            <Minus className="h-2.5 w-2.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            title={autoSpin ? (lang === 'zh' ? '暂停自转' : 'Pause') : (lang === 'zh' ? '开启自转' : 'Play')}
            aria-label="Toggle globe auto-rotation"
            className={`flex h-5 w-5 items-center justify-center rounded border backdrop-blur-xs transition-colors ${ctrlBtnClass}`}
          >
            {autoSpin ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
          </button>
          <button
            type="button"
            onClick={resetGlobe}
            title={lang === 'zh' ? '飞回上海 · 同济' : 'Fly to Shanghai'}
            aria-label="Reset globe view to Shanghai"
            className={`flex h-5 w-5 items-center justify-center rounded border backdrop-blur-xs transition-colors ${
              globeDark
                ? 'border-white/20 bg-slate-950/68 text-sky-300 hover:bg-slate-900'
                : 'border-[var(--theme-divider)] bg-white/88 text-[var(--theme-color)] hover:border-[var(--theme-color)]'
            }`}
          >
            <LocateFixed className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>

      {/* Compact Single-Row Quick Fly-To Chips */}
      <div className="mt-1.5 flex items-center justify-between gap-1">
        {quickIds.map((id) => {
          const pin = VISITOR_PINS.find((p) => p.id === id);
          if (!pin) return null;
          const active = focusedPin?.id === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => flyToPin(pin)}
              className={`flex-1 truncate rounded-md px-1 py-0.5 text-center text-[10px] font-medium transition-colors ${
                globeDark
                  ? active
                    ? 'border border-sky-400/55 bg-sky-400/20 text-sky-100'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                  : active
                    ? 'border border-[var(--theme-color-border)] bg-[var(--theme-color-surface-strong)] text-[var(--theme-color)]'
                    : 'border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] text-[var(--text-muted)] hover:border-[var(--theme-color-border)] hover:text-[var(--text-main)]'
              }`}
            >
              {pin.shortLabel[lang]}
            </button>
          );
        })}
      </div>
    </div>
  );
};
