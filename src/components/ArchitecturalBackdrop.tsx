import React, { useEffect, useMemo, useRef, useState } from 'react';

interface DotNode {
  x: number;
  y: number;
  r: number;
  opacity: number;
  tone: 'primary' | 'mid' | 'soft';
}

interface CarPose {
  x: number;
  y: number;
  angle: number;
}

/**
 * Full-viewport Waymo x Apple architectural drafting backdrop harmonized 100%
 * with the restrained Ocean-Slate palette (#174b78 light / #93c5fd dark).
 *
 * Features:
 * - Precision 60px drafting grid + subtle crosshair intersection ticks
 * - Balanced left & right sweeping Waymo multi-lane interchange trajectories
 *   positioned cleanly inside the outer wings for 1440px, 1920px, and 2560px+ screens
 * - Sleek top-down Waymo-style autonomous SUV with roof LiDAR sensor dome &
 *   soft perception headlight cone smoothly gliding along the left S-curve as you scroll
 * - Transformed sculpted dot-matrix fields (polar LiDAR fan + wave-modulated hexagonal halftone)
 */
export const ArchitecturalBackdrop: React.FC = () => {
  const mainLeftPathRef = useRef<SVGPathElement | null>(null);
  const [carPose, setCarPose] = useState<CarPose>({ x: 304, y: 405, angle: 72 });

  // Scroll-synced smooth driving along the left Ocean-Slate trajectory spline
  useEffect(() => {
    const path = mainLeftPathRef.current;
    if (!path) return;

    const totalLen = path.getTotalLength();
    if (!totalLen) return;

    const updatePoseForProgress = (progress: number) => {
      // Keep the autonomous SUV cleanly visible from upper-left down to the misty horizon (0.18 -> 0.57)
      const clamped = Math.max(0, Math.min(1, progress));
      const t = 0.18 + clamped * 0.39;
      const dist = t * totalLen;
      const p = path.getPointAtLength(dist);
      const pPrev = path.getPointAtLength(Math.max(0, dist - 4));
      const pNext = path.getPointAtLength(Math.min(totalLen, dist + 4));
      const angle = (Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * 180) / Math.PI;
      setCarPose({
        x: Math.round(p.x * 10) / 10,
        y: Math.round(p.y * 10) / 10,
        angle: Math.round(angle * 10) / 10,
      });
    };

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        updatePoseForProgress(window.scrollY / maxScroll);
      });
    };

    // Initial placement
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    updatePoseForProgress(window.scrollY / maxScroll);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const { lidarLeftDots, waveRightDots, waveLeftLowerDots, lidarRightLowerDots } = useMemo(() => {
    // 1. Left-Wing Polar LiDAR Perception Scan Fan (centered at cx=185, cy=310)
    const lidarLeft: DotNode[] = [];
    const lCx = 185;
    const lCy = 310;
    const rings = [84, 124, 164, 204, 244, 284, 324];
    rings.forEach((radius, ringIdx) => {
      const count = 16 + ringIdx * 4;
      const startDeg = -138;
      const endDeg = 54;
      for (let i = 0; i <= count; i++) {
        const t = i / count;
        const deg = startDeg + t * (endDeg - startDeg);
        const rad = (deg * Math.PI) / 180;
        const x = lCx + Math.cos(rad) * radius;
        const y = lCy + Math.sin(rad) * radius;
        if (x < 16 || x > 560 || y < 50 || y > 720) continue;

        const angularWave = 0.55 + 0.45 * Math.cos(((deg + 42) * Math.PI) / 90);
        const radialFade = 1 - ringIdx / (rings.length + 1.4);
        const strength = angularWave * radialFade;
        if (strength < 0.14) continue;

        lidarLeft.push({
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          r: Math.round((1.15 + strength * 2.15) * 100) / 100,
          opacity: Math.round((0.14 + strength * 0.46) * 100) / 100,
          tone: ringIdx <= 2 ? 'primary' : ringIdx <= 4 ? 'mid' : 'soft',
        });
      }
    });

    // 2. Right-Wing Upper Wave-Modulated Hexagonal Halftone Matrix (x: 1850..2360, y: 120..650)
    const waveRight: DotNode[] = [];
    const rCols = 17;
    const rRows = 16;
    const stepX = 32;
    const stepY = 30;
    const rOriginX = 1850;
    const rOriginY = 130;

    for (let row = 0; row < rRows; row++) {
      for (let col = 0; col < rCols; col++) {
        const offsetX = row % 2 === 1 ? stepX * 0.5 : 0;
        const x = rOriginX + col * stepX + offsetX;
        const y = rOriginY + row * stepY;

        const nx = (x - 2150) / 260;
        const ny = (y - 365) / 245;
        const distSq = nx * nx + ny * ny;
        if (distSq > 1.15) continue;

        const envelope = Math.max(0, 1 - distSq * 0.86);
        const wave = 0.52 + 0.48 * Math.sin(nx * 2.8 - ny * 2.2 + 0.6);
        const intensity = envelope * (0.45 + 0.55 * wave);
        if (intensity < 0.12) continue;

        waveRight.push({
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          r: Math.round((1.0 + intensity * 2.3) * 100) / 100,
          opacity: Math.round((0.12 + intensity * 0.48) * 100) / 100,
          tone: intensity > 0.65 ? 'primary' : intensity > 0.38 ? 'mid' : 'soft',
        });
      }
    }

    // 3. Left-Wing Lower Diagonal Wave Halftone Cluster (x: 40..460, y: 845..1240)
    const waveLeftLower: DotNode[] = [];
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 13; col++) {
        const offsetX = row % 2 === 1 ? 16 : 0;
        const x = 48 + col * 32 + offsetX;
        const y = 855 + row * 30;
        const nx = (x - 225) / 215;
        const ny = (y - 1035) / 185;
        const distSq = nx * nx + ny * ny;
        if (distSq > 1.08) continue;

        const envelope = Math.max(0, 1 - distSq * 0.9);
        const wave = 0.55 + 0.45 * Math.cos(nx * 2.6 + ny * 2.1);
        const intensity = envelope * wave;
        if (intensity < 0.14) continue;

        waveLeftLower.push({
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          r: Math.round((1.0 + intensity * 2.0) * 100) / 100,
          opacity: Math.round((0.12 + intensity * 0.4) * 100) / 100,
          tone: intensity > 0.62 ? 'primary' : intensity > 0.36 ? 'mid' : 'soft',
        });
      }
    }

    // 4. Right-Wing Lower Partial Polar Radar Arc Dots (centered at cx=2200, cy=1045)
    const lidarRightLower: DotNode[] = [];
    const rlCx = 2200;
    const rlCy = 1045;
    [95, 140, 185, 230, 275].forEach((radius, ringIdx) => {
      const count = 14 + ringIdx * 3;
      for (let i = 0; i <= count; i++) {
        const deg = 128 + (i / count) * 140;
        const rad = (deg * Math.PI) / 180;
        const x = rlCx + Math.cos(rad) * radius;
        const y = rlCy + Math.sin(rad) * radius;
        if (x < 1825 || x > 2380 || y < 740 || y > 1300) continue;

        const strength = (1 - ringIdx / 6.2) * (0.55 + 0.45 * Math.sin(((deg - 128) * Math.PI) / 140));
        if (strength < 0.16) continue;

        lidarRightLower.push({
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          r: Math.round((1.05 + strength * 1.9) * 100) / 100,
          opacity: Math.round((0.14 + strength * 0.4) * 100) / 100,
          tone: ringIdx <= 1 ? 'primary' : ringIdx <= 3 ? 'mid' : 'soft',
        });
      }
    });

    return {
      lidarLeftDots: lidarLeft,
      waveRightDots: waveRight,
      waveLeftLowerDots: waveLeftLower,
      lidarRightLowerDots: lidarRightLower,
    };
  }, []);

  const toneClass = (tone: DotNode['tone']) => {
    switch (tone) {
      case 'primary':
        return 'fill-[#174b78] dark:fill-[#93c5fd]';
      case 'mid':
        return 'fill-[#3b76a3] dark:fill-[#60a5fa]';
      default:
        return 'fill-[#76a6c7] dark:fill-[#3b82f6]';
    }
  };

  // Left curve smoothly kept within x: [80..340] so the autonomous SUV stays unobstructed on 1920px & 2560px
  const leftMainPathD =
    'M 95 -40 C 175 180, 365 265, 315 545 C 265 820, 95 860, 200 1135 C 250 1270, 370 1340, 480 1390';

  return (
    <div
      aria-hidden="true"
      className="no-print architectural-canvas pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 2400 1350"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          {/* Precision 60px Architectural Engineering Grid */}
          <pattern id="draft-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              className="stroke-[#174b78]/[0.058] dark:stroke-[#93c5fd]/[0.055]"
              strokeWidth="1"
            />
          </pattern>

          {/* Subtle Major Intersection Crosshairs (every 240px) */}
          <pattern id="draft-ticks" width="240" height="240" patternUnits="userSpaceOnUse">
            <path
              d="M 120 114 V 126 M 114 120 H 126"
              className="stroke-[#174b78]/[0.19] dark:stroke-[#93c5fd]/[0.19]"
              strokeWidth="1"
            />
          </pattern>

          {/* Ocean-Slate Trajectory Gradients */}
          <linearGradient id="traj-left-main" x1="80" y1="0" x2="420" y2="1350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#174b78" stopOpacity="0.18" />
            <stop offset="22%" stopColor="#174b78" stopOpacity="0.78" />
            <stop offset="56%" stopColor="#2e6b99" stopOpacity="0.68" />
            <stop offset="86%" stopColor="#5e98bd" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#5e98bd" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="traj-right-main" x1="2340" y1="1320" x2="1950" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5e98bd" stopOpacity="0.16" />
            <stop offset="24%" stopColor="#35729e" stopOpacity="0.60" />
            <stop offset="62%" stopColor="#174b78" stopOpacity="0.70" />
            <stop offset="88%" stopColor="#2e6794" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#174b78" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="corridor-wash-left" x1="0" y1="0" x2="0" y2="1350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#174b78" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#2e6794" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#5e98bd" stopOpacity="0.02" />
          </linearGradient>

          {/* Forward Autonomous Vehicle LiDAR / Headlight Perception Cone */}
          <linearGradient id="car-sensor-cone" x1="24" y1="0" x2="132" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#174b78" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#3b76a3" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#76a6c7" stopOpacity="0" />
          </linearGradient>

          {/* Soft Ground Drop Shadow for Top-Down Autonomous Vehicle */}
          <filter id="av-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="3" stdDeviation="4.5" floodColor="#0f2744" floodOpacity="0.24" />
          </filter>
        </defs>

        {/* Layer 1: Full-Viewport Drafting Grid + Registration Crosshairs */}
        <rect width="2400" height="1350" fill="url(#draft-grid)" />
        <rect width="2400" height="1350" fill="url(#draft-ticks)" />

        {/* Layer 2: Subtle Concentric Range Arcs (Left & Right Wings) */}
        <g className="stroke-[#174b78]/[0.11] dark:stroke-[#93c5fd]/[0.11]">
          <circle cx="185" cy="310" r="164" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="185" cy="310" r="284" strokeWidth="1" />
          <circle cx="185" cy="310" r="390" strokeWidth="0.9" strokeDasharray="6 10" />

          <circle cx="2200" cy="1045" r="185" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="2200" cy="1045" r="310" strokeWidth="1" />
          <circle cx="2200" cy="1045" r="430" strokeWidth="0.9" strokeDasharray="6 10" />
        </g>

        {/* Layer 3: Sculpted Dot-Matrix Fields (Polar LiDAR + Wave-Modulated Hexagonal Halftone) */}
        <g>
          {lidarLeftDots.map((d, i) => (
            <circle
              key={`ll-${i}`}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fillOpacity={d.opacity}
              className={toneClass(d.tone)}
            />
          ))}

          {waveRightDots.map((d, i) => (
            <circle
              key={`wr-${i}`}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fillOpacity={d.opacity}
              className={toneClass(d.tone)}
            />
          ))}

          {waveLeftLowerDots.map((d, i) => (
            <circle
              key={`wl-${i}`}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fillOpacity={d.opacity}
              className={toneClass(d.tone)}
            />
          ))}

          {lidarRightLowerDots.map((d, i) => (
            <circle
              key={`lr-${i}`}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fillOpacity={d.opacity}
              className={toneClass(d.tone)}
            />
          ))}
        </g>

        {/* Layer 4: Left Wing Waymo Multi-Lane Interchange + Gliding Autonomous SUV */}
        <g>
          {/* Translucent Autonomous Corridor Ribbon */}
          <path
            d={leftMainPathD}
            stroke="url(#corridor-wash-left)"
            strokeWidth="44"
            strokeLinecap="round"
          />

          {/* Companion Secondary Interchange Ramp */}
          <path
            d="M -30 435 C 120 455, 240 495, 315 545 C 395 598, 480 735, 575 960"
            className="stroke-[#174b78]/[0.20] dark:stroke-[#93c5fd]/[0.22]"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 122 -40 C 204 170, 396 260, 346 548 C 296 826, 130 865, 232 1140"
            className="stroke-[#174b78]/[0.24] dark:stroke-[#93c5fd]/[0.24]"
            strokeWidth="1.4"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />

          {/* Multi-Modal Candidate Trajectory Rollout Fan */}
          <path
            d="M 315 545 C 298 670, 385 775, 520 855"
            className="stroke-[#3b76a3]/[0.28] dark:stroke-[#60a5fa]/[0.28]"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M 315 545 C 225 655, 165 725, 45 785"
            className="stroke-[#3b76a3]/[0.24] dark:stroke-[#60a5fa]/[0.24]"
            strokeWidth="1.4"
            strokeDasharray="4 6"
          />

          {/* Primary Ego-Trajectory Spline */}
          <path
            ref={mainLeftPathRef}
            d={leftMainPathD}
            stroke="url(#traj-left-main)"
            strokeWidth="4.6"
            strokeLinecap="round"
            className="dark:opacity-90"
          />

          {/* Waypoint Nodes */}
          <g transform="translate(315, 545)">
            <circle r="13" className="fill-[#174b78]/[0.07] stroke-[#174b78]/32 dark:fill-[#93c5fd]/[0.09] dark:stroke-[#93c5fd]/38" strokeWidth="1.1" />
            <circle r="4.2" className="fill-[#174b78] dark:fill-[#93c5fd]" />
          </g>
          <g transform="translate(200, 1135)">
            <circle r="10" className="fill-transparent stroke-[#3b76a3]/35 dark:stroke-[#60a5fa]/40" strokeWidth="1.1" />
            <circle r="3.6" className="fill-[#3b76a3] dark:fill-[#60a5fa]" />
          </g>

          {/* Sleek Top-Down Waymo-Style Autonomous SUV Gliding Along Trajectory (faces +X, rotated by tangent angle) */}
          <g transform={`translate(${carPose.x}, ${carPose.y}) rotate(${carPose.angle})`}>
            {/* Subtle Forward Perception / Sensor Field Cone */}
            <path d="M 22 -8 L 130 -34 A 118 118 0 0 1 130 34 L 22 8 Z" fill="url(#car-sensor-cone)" />

            {/* Subtle Concentric LiDAR Detection Rings Around Vehicle */}
            <circle
              cx="-2"
              cy="0"
              r="34"
              className="stroke-[#174b78]/[0.22] dark:stroke-[#93c5fd]/[0.24]"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle
              cx="-2"
              cy="0"
              r="50"
              className="stroke-[#3b76a3]/[0.13] dark:stroke-[#60a5fa]/[0.15]"
              strokeWidth="0.9"
            />

            {/* Vehicle Body Group (Length ~56px, Width ~26px, crisp Waymo Jaguar I-PACE silhouette) */}
            <g filter="url(#av-shadow)">
              {/* Side Mirrors */}
              <ellipse cx="9" cy="-14.5" rx="2.8" ry="1.8" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
              <ellipse cx="9" cy="14.5" rx="2.8" ry="1.8" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />

              {/* Sculpted Aerodynamic White Chassis */}
              <path
                d="M -25 -10.5 C -27 -6, -27 6, -25 10.5 C -23 12.6, -15 13.5, 4 13.4 C 16 13.3, 24.5 11.4, 27.5 7.2 C 29 4.2, 29 -4.2, 27.5 -7.2 C 24.5 -11.4, 16 -13.3, 4 -13.4 C -15 -13.5, -23 -12.6, -25 -10.5 Z"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1"
              />

              {/* Subtle Hood Contour Lines */}
              <path
                d="M 14 -8.2 L 24 -6.4 M 14 8.2 L 24 6.4"
                stroke="#cbd5e1"
                strokeWidth="0.75"
                strokeLinecap="round"
              />

              {/* Dark Panoramic Glass Canopy (Front Windshield + Roof Glass + Rear Glass) */}
              <path
                d="M -18.5 -8.8 C -20.5 -5, -20.5 5, -18.5 8.8 C -15 9.8, 4 9.8, 13 8.4 C 15.5 4.8, 15.5 -4.8, 13 -8.4 C 4 -9.8, -15 -9.8, -18.5 -8.8 Z"
                fill="#162231"
              />

              {/* Inner Roof Panel (White Roof Center with Rear/Front Glass Exposure) */}
              <rect x="-11.5" y="-7.2" width="16.5" height="14.4" rx="4.2" fill="#f8fafc" />

              {/* Specular Glint on Front Windshield */}
              <path
                d="M 8.5 -6.8 C 11 -3.5, 11 3.5, 8.5 6.8"
                stroke="#93c5fd"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Signature Waymo Roof LiDAR Sensor Pod */}
              <circle cx="-2.5" cy="0" r="5.6" fill="#0f172a" stroke="#cbd5e1" strokeWidth="0.9" />
              <circle cx="-2.5" cy="0" r="3.4" fill="#174b78" />
              <circle cx="-2.5" cy="0" r="1.5" fill="#93c5fd" />

              {/* Crisp Front LED Headlights & Subtle Red Tail Lights */}
              <path d="M 25.2 -8.2 L 27.2 -5.5 M 25.2 8.2 L 27.2 5.5" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M -25.4 -7.8 L -26.2 -4.8 M -25.4 7.8 L -26.2 4.8" stroke="#f87171" strokeOpacity="0.82" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* Layer 5: Right Wing Counter-Balanced Trajectory System */}
        <g>
          {/* Translucent Autonomous Corridor Ribbon */}
          <path
            d="M 2335 1390 C 2235 1140, 2030 1045, 2085 775 C 2140 505, 2325 450, 2195 190 C 2135 78, 2025 10, 1915 -40"
            stroke="url(#corridor-wash-left)"
            strokeWidth="40"
            strokeLinecap="round"
          />

          {/* Companion Merging Highway Arc */}
          <path
            d="M 2440 870 C 2285 855, 2165 825, 2085 775 C 2005 725, 1920 610, 1840 410"
            className="stroke-[#174b78]/[0.20] dark:stroke-[#93c5fd]/[0.22]"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 2305 1390 C 2205 1145, 1998 1052, 2053 772 C 2108 494, 2292 442, 2162 184"
            className="stroke-[#174b78]/[0.22] dark:stroke-[#93c5fd]/[0.24]"
            strokeWidth="1.4"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />

          {/* Multi-Modal Candidate Rollout Fan */}
          <path
            d="M 2085 775 C 2105 635, 2020 540, 1885 480"
            className="stroke-[#3b76a3]/[0.26] dark:stroke-[#60a5fa]/[0.26]"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M 2085 775 C 2190 675, 2265 620, 2385 570"
            className="stroke-[#3b76a3]/[0.22] dark:stroke-[#60a5fa]/[0.22]"
            strokeWidth="1.4"
            strokeDasharray="4 6"
          />

          {/* Primary Ego-Trajectory Spline */}
          <path
            d="M 2335 1390 C 2235 1140, 2030 1045, 2085 775 C 2140 505, 2325 450, 2195 190 C 2135 78, 2025 10, 1915 -40"
            stroke="url(#traj-right-main)"
            strokeWidth="4.2"
            strokeLinecap="round"
            className="dark:opacity-90"
          />

          {/* Crisp Geometric Waypoint Rings */}
          <g transform="translate(2085, 775)">
            <circle r="15" className="fill-[#174b78]/[0.08] stroke-[#174b78]/35 dark:fill-[#93c5fd]/[0.10] dark:stroke-[#93c5fd]/40" strokeWidth="1.2" />
            <circle r="5" className="fill-[#174b78] dark:fill-[#93c5fd]" />
          </g>
          <g transform="translate(2195, 190)">
            <circle r="11" className="fill-transparent stroke-[#3b76a3]/35 dark:stroke-[#60a5fa]/40" strokeWidth="1.2" />
            <circle r="4" className="fill-[#3b76a3] dark:fill-[#60a5fa]" />
          </g>
        </g>

        {/* Layer 6: Subtle Panoramic Horizon Connector Arc */}
        <path
          d="M -40 1055 C 580 940, 1820 420, 2440 295"
          className="stroke-[#174b78]/[0.10] dark:stroke-[#93c5fd]/[0.10]"
          strokeWidth="1.2"
          strokeDasharray="4 10"
        />
      </svg>
    </div>
  );
};
