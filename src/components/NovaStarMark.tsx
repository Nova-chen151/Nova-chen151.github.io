import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/academic';

interface NovaStarMarkProps {
  theme: ThemeMode;
  hovered: boolean;
}

type Vec3 = [number, number, number];

function rotateX([x, y, z]: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}

function rotateY([x, y, z]: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c + z * s, y, -x * s + z * c];
}

function rotateZ([x, y, z]: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c - y * s, x * s + y * c, z];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRGB(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(lerp(c1[0], c2[0], clamped));
  const g = Math.round(lerp(c1[1], c2[1], clamped));
  const b = Math.round(lerp(c1[2], c2[2], clamped));
  return `rgb(${r}, ${g}, ${b})`;
}

// Build 3D 6-spike concave stellated Nova Star topology once (14 vertices, 24 triangular crystal facets)
function buildStarFaces(spikeY: number, spikeXZ: number, waist: number): Array<[Vec3, Vec3, Vec3]> {
  const tips: Record<string, Vec3> = {
    py: [0, -spikeY, 0],
    ny: [0, spikeY, 0],
    px: [spikeXZ, 0, 0],
    nx: [-spikeXZ, 0, 0],
    pz: [0, 0, spikeXZ],
    nz: [0, 0, -spikeXZ],
  };

  // 8 inner saddle vertices
  const w = (sx: number, sy: number, sz: number): Vec3 => [sx * waist, sy * waist, sz * waist];
  const ppp = w(1, -1, 1);
  const npp = w(-1, -1, 1);
  const npn = w(-1, -1, -1);
  const ppn = w(1, -1, -1);
  const pnp = w(1, 1, 1);
  const nnp = w(-1, 1, 1);
  const nnn = w(-1, 1, -1);
  const pnn = w(1, 1, -1);

  return [
    // +Y (top) spire
    [tips.py, ppp, npp],
    [tips.py, npp, npn],
    [tips.py, npn, ppn],
    [tips.py, ppn, ppp],
    // -Y (bottom) spire
    [tips.ny, pnp, pnn],
    [tips.ny, pnn, nnn],
    [tips.ny, nnn, nnp],
    [tips.ny, nnp, pnp],
    // +X (right) spire
    [tips.px, ppp, ppn],
    [tips.px, ppn, pnn],
    [tips.px, pnn, pnp],
    [tips.px, pnp, ppp],
    // -X (left) spire
    [tips.nx, npp, nnp],
    [tips.nx, nnp, nnn],
    [tips.nx, nnn, npn],
    [tips.nx, npn, npp],
    // +Z (front) spire
    [tips.pz, ppp, pnp],
    [tips.pz, pnp, nnp],
    [tips.pz, nnp, npp],
    [tips.pz, npp, ppp],
    // -Z (back) spire
    [tips.nz, ppn, npn],
    [tips.nz, npn, nnn],
    [tips.nz, nnn, pnn],
    [tips.nz, pnn, ppn],
  ];
}

/**
 * Original 3D Kinetic Faceted "Nova" Crystal Star + Occluded Point-Cloud Orbital Ring:
 * - Frameless floating HiDPI Canvas emblem tailored exclusively to Novaichen.
 * - Renders a rotating 3D 6-spike concave star polyhedron with real studio-lit facet shading,
 *   encircled by a tilted 3D LiDAR dot-matrix orbital ring with front/back occlusion and an
 *   orbiting autonomous waypoint beacon.
 */
export const NovaStarMark: React.FC<NovaStarMarkProps> = ({ theme, hovered }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(hovered);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const TAU = Math.PI * 2;
    const FOV = 118;
    const RING_DOTS = 34;

    // Normalized studio key light (top-left-front) & half-vector for specular edge glint
    const lightLen = Math.hypot(-0.46, -0.72, 0.52);
    const L: Vec3 = [-0.46 / lightLen, -0.72 / lightLen, 0.52 / lightLen];
    const halfLen = Math.hypot(L[0], L[1], L[2] + 1);
    const H: Vec3 = [L[0] / halfLen, L[1] / halfLen, (L[2] + 1) / halfLen];

    let phase = 0.48;
    let speed = 1;
    let flare = 1;
    let rafId = 0;
    let lastTime = 0;

    const isDark = () => theme === 'dark' || document.documentElement.classList.contains('dark');

    const project = ([x, y, z]: Vec3): [number, number, number] => {
      const p = FOV / (FOV - z);
      return [24 + x * p, 24 + y * p, z];
    };

    const draw = () => {
      const logical = 48;
      const scale = canvas.width / logical;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, logical, logical);

      const dark = isDark();

      // Palette for high-contrast architectural crystal star shading (crisp on white & dark glass)
      const cShadow: [number, number, number] = dark ? [22, 54, 92] : [11, 32, 54];
      const cMid: [number, number, number] = dark ? [72, 158, 238] : [23, 75, 120];
      const cBright: [number, number, number] = dark ? [224, 242, 254] : [56, 124, 184];
      const cSpec: [number, number, number] = dark ? [255, 255, 255] : [126, 186, 232];

      // 1. Compute tilted 3D LiDAR point-cloud orbital ring (back & front split for true occlusion)
      const ringRadius = 19.6;
      const ringTiltX = 1.12;
      const ringTiltZ = -0.44 + Math.sin(phase * 0.7) * 0.05;
      const ringSpin = -phase * 0.85;

      const backDots: Array<{ x: number; y: number; z: number; r: number; a: number; isBeacon?: boolean }> = [];
      const frontDots: Array<{ x: number; y: number; z: number; r: number; a: number; isBeacon?: boolean }> = [];

      // Fine segmented elliptical orbital thread split cleanly behind & in front of the 3D star
      const drawRingArc = (isFront: boolean) => {
        const segs = 64;
        ctx.save();
        ctx.lineWidth = isFront ? 0.65 : 0.5;
        ctx.strokeStyle = dark
          ? isFront
            ? 'rgba(148, 197, 253, 0.36)'
            : 'rgba(148, 197, 253, 0.14)'
          : isFront
            ? 'rgba(23, 75, 120, 0.30)'
            : 'rgba(23, 75, 120, 0.11)';
        let open = false;
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const theta = (TAU * i) / segs;
          let p: Vec3 = [Math.cos(theta) * ringRadius, Math.sin(theta) * ringRadius, 0];
          p = rotateX(p, ringTiltX);
          p = rotateZ(p, ringTiltZ);
          const [sx, sy, sz] = project(p);
          const match = isFront ? sz >= 0 : sz < 0;
          if (match) {
            if (!open) {
              ctx.moveTo(sx, sy);
              open = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            open = false;
          }
        }
        ctx.stroke();
        ctx.restore();
      };

      for (let i = 0; i < RING_DOTS; i++) {
        const theta = (TAU * i) / RING_DOTS + ringSpin;
        let p: Vec3 = [Math.cos(theta) * ringRadius, Math.sin(theta) * ringRadius, 0];
        p = rotateX(p, ringTiltX);
        p = rotateZ(p, ringTiltZ);
        const [sx, sy, sz] = project(p);
        const depth = Math.max(0, Math.min(1, (sz + ringRadius) / (2 * ringRadius)));
        const dot = {
          x: sx,
          y: sy,
          z: sz,
          r: 0.48 + 0.28 * depth,
          a: 0.24 + 0.58 * depth,
        };
        if (sz < 0) backDots.push(dot);
        else frontDots.push(dot);
      }

      // Orbiting Nova beacon dot riding cleanly along the tilted ring
      const beaconTheta = phase * 1.45;
      let bp: Vec3 = [Math.cos(beaconTheta) * ringRadius, Math.sin(beaconTheta) * ringRadius, 0];
      bp = rotateX(bp, ringTiltX);
      bp = rotateZ(bp, ringTiltZ);
      const [bx, by, bz] = project(bp);
      const beaconDepth = Math.max(0, Math.min(1, (bz + ringRadius) / (2 * ringRadius)));
      const beacon = {
        x: bx,
        y: by,
        z: bz,
        r: 1.2 + 0.42 * beaconDepth,
        a: 0.52 + 0.48 * beaconDepth,
        isBeacon: true,
      };
      if (bz < 0) backDots.push(beacon);
      else frontDots.push(beacon);

      const drawDots = (dots: typeof backDots) => {
        dots.sort((a, b) => a.z - b.z);
        for (const d of dots) {
          if (d.isBeacon) {
            ctx.save();
            ctx.globalAlpha = d.a * 0.3;
            ctx.fillStyle = dark ? '#7dd3fc' : '#174b78';
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r * 2.1, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = d.a;
            ctx.fillStyle = dark ? '#bae6fd' : '#174b78';
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, TAU);
            ctx.fill();
            ctx.restore();
          } else {
            ctx.globalAlpha = d.a;
            ctx.fillStyle = dark ? '#cbd5e1' : '#1f3b56';
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, TAU);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      };

      // Draw back half of orbital arc & dots behind the star
      drawRingArc(false);
      drawDots(backDots);

      // 2. Transform and depth-sort the 24 sculpted 3D crystal star facets
      const faces = buildStarFaces(18.0 * flare, 16.6 * flare, 3.85);
      const rotY = phase;
      const rotX = 0.28 + Math.sin(phase * 0.65) * 0.08;
      const rotZ = -0.14;

      const transformed = faces.map(([v0, v1, v2]) => {
        const xf = (v: Vec3): Vec3 => rotateZ(rotateX(rotateY(v, rotY), rotX), rotZ);
        const a = xf(v0);
        const b = xf(v1);
        const c = xf(v2);

        const cx = (a[0] + b[0] + c[0]) / 3;
        const cy = (a[1] + b[1] + c[1]) / 3;
        const cz = (a[2] + b[2] + c[2]) / 3;

        // Outward surface normal
        const ux = b[0] - a[0];
        const uy = b[1] - a[1];
        const uz = b[2] - a[2];
        const vx = c[0] - a[0];
        const vy = c[1] - a[1];
        const vz = c[2] - a[2];
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;
        if (nx * cx + ny * cy + nz * cz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }

        const diffuse = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
        const spec = Math.pow(Math.max(0, nx * H[0] + ny * H[1] + nz * H[2]), 10);

        return {
          p0: project(a),
          p1: project(b),
          p2: project(c),
          cz,
          diffuse,
          spec,
        };
      });

      transformed.sort((a, b) => a.cz - b.cz);

      for (const f of transformed) {
        let fill: string;
        if (f.diffuse < 0.5) {
          fill = lerpRGB(cShadow, cMid, f.diffuse * 2);
        } else {
          fill = lerpRGB(cMid, cBright, (f.diffuse - 0.5) * 2);
        }
        if (f.spec > 0.14) {
          fill = lerpRGB(
            f.diffuse < 0.5 ? cMid : cBright,
            cSpec,
            Math.min(1, f.spec * 1.1)
          );
        }

        ctx.beginPath();
        ctx.moveTo(f.p0[0], f.p0[1]);
        ctx.lineTo(f.p1[0], f.p1[1]);
        ctx.lineTo(f.p2[0], f.p2[1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();

        // Crisp micro-bevel ridge line so crystal facets stay laser-sharp
        ctx.strokeStyle =
          f.diffuse > 0.58
            ? dark
              ? 'rgba(255,255,255,0.48)'
              : 'rgba(224,242,254,0.42)'
            : dark
              ? 'rgba(125,211,252,0.22)'
              : 'rgba(11,32,54,0.34)';
        ctx.lineWidth = 0.52;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // 3. Draw front half of orbital arc & dots sweeping cleanly in front of the star
      drawRingArc(true);
      drawDots(frontDots);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!lastTime || now - lastTime >= 24) {
        const dt = lastTime ? Math.min(64, now - lastTime) : 0;
        const targetSpeed = hoveredRef.current ? 2.9 : 1;
        const targetFlare = hoveredRef.current ? 1.07 : 1;
        speed += (targetSpeed - speed) * 0.12;
        flare += (targetFlare - flare) * 0.14;
        phase += dt * 0.00062 * speed;
        lastTime = now;
        draw();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const refresh = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
      if (document.hidden) return;
      const dpr = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
      canvas.width = 48 * dpr;
      canvas.height = 48 * dpr;
      draw();
      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVis = () => refresh();
    reducedMotion.addEventListener('change', onVis);
    document.addEventListener('visibilitychange', onVis);
    refresh();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      reducedMotion.removeEventListener('change', onVis);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      width={96}
      height={96}
      aria-hidden="true"
      className="h-[44px] w-[44px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    />
  );
};
