"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Alien from "./Alien";
import Star from "./Star";
import Asteroid from "./Asteroid";
import Spaceship from "./Spaceship";

interface AsteroidState {
  x: number;
  y: number;
  rotation: number;
  rotationSpeed: number;
  velocityX: number;
  velocityY: number;
}

interface SpaceshipState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  targetX: number;
  targetY: number;
}

interface AlienState {
  x: number;
  y: number;
  direction: 1 | -1;
  zigzagDirection: 1 | -1;
}

const ALIEN_COLORS = ["#2dd4bf", "#38bdf8", "#94a3b8"] as const;
const ALIEN_SPEEDS = [
  { vertical: 0.25, horizontal: 0.35 },
  { vertical: 0.28, horizontal: 0.32 },
  { vertical: 0.22, horizontal: 0.38 },
] as const;

// Deterministic PRNG so SSR and client initial renders match without hydration mismatches
function createPrng(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const rng = createPrng(42);

const STARS = Array.from({ length: 50 }, (_, id) => ({
  id,
  nx: Number(rng().toFixed(4)),
  ny: Number(rng().toFixed(4)),
  size: Number((1 + rng() * 2).toFixed(2)),
  animationDuration: Number((1.5 + rng() * 3).toFixed(2)),
  animationDelay: Number((rng() * 4).toFixed(2)),
}));

const ASTEROID_META = Array.from({ length: 10 }, (_, id) => ({
  id,
  nx: rng(),
  ny: rng(),
  rotation: rng() * 360,
  rotationSpeed: (rng() - 0.5) * 0.8,
  velocityX: (rng() - 0.5) * 0.6,
  velocityY: (rng() - 0.5) * 0.6,
  size: Math.round(20 + rng() * 25),
  shape: Math.floor(rng() * 3),
}));

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function ParallaxSpace() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const starLayerRef = useRef<HTMLDivElement>(null);
  const asteroidRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spaceshipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const alienRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;
    let fieldHeight = Math.max(viewportHeight * 3, document.documentElement.scrollHeight);

    const asteroids: AsteroidState[] = ASTEROID_META.map((meta) => ({
      x: meta.nx * viewportWidth,
      y: meta.ny * fieldHeight,
      rotation: meta.rotation,
      rotationSpeed: meta.rotationSpeed,
      velocityX: meta.velocityX,
      velocityY: meta.velocityY,
    }));

    const getRandomTarget = (index: number) => {
      const marginX = Math.min(100, viewportWidth * 0.1);
      const spanX = Math.max(100, viewportWidth - marginX * 2);
      if (index === 0) {
        return {
          x: marginX + Math.random() * spanX,
          y: 100 + Math.random() * Math.max(200, viewportHeight - 200),
        };
      }
      if (index === 1) {
        return {
          x: marginX + Math.random() * spanX,
          y: viewportHeight * 1.4 + Math.random() * Math.max(200, fieldHeight * 0.4),
        };
      }
      return {
        x: marginX + Math.random() * spanX,
        y: viewportHeight * 0.8 + Math.random() * Math.max(200, viewportHeight),
      };
    };

    const spaceships: SpaceshipState[] = [0, 1, 2].map((i) => {
      const t = getRandomTarget(i);
      return {
        x: viewportWidth * [0.5, 0.33, 0.4][i],
        y: viewportHeight * [0.5, 2.0, 1.5][i],
        vx: 0,
        vy: 0,
        rotation: 0,
        targetX: t.x,
        targetY: t.y,
      };
    });

    const aliens: AlienState[] = [
      { x: viewportWidth * 0.2, y: viewportHeight * 0.2, direction: 1, zigzagDirection: 1 },
      { x: viewportWidth * 0.5, y: viewportHeight * 1.5, direction: 1, zigzagDirection: -1 },
      { x: viewportWidth * 0.7, y: viewportHeight * 2.4, direction: -1, zigzagDirection: 1 },
    ];

    let scrollY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyTransforms = () => {
      const parallaxOffset = scrollY * 0.3;

      if (starLayerRef.current) {
        starLayerRef.current.style.transform = `translate3d(0, ${-scrollY * 0.15}px, 0)`;
      }

      asteroids.forEach((a, i) => {
        const el = asteroidRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${a.x}px, ${a.y - parallaxOffset}px, 0) translate(-50%, -50%) rotate(${a.rotation}deg)`;
        }
      });

      spaceships.forEach((s, i) => {
        const el = spaceshipRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${s.x}px, ${s.y - parallaxOffset}px, 0) translate(-50%, -50%) rotate(${s.rotation}deg)`;
        }
      });

      aliens.forEach((a, i) => {
        const el = alienRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${a.x}px, ${a.y - parallaxOffset}px, 0) translate(-50%, -50%)`;
        }
      });
    };

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50) / 16.667;
      lastTime = now;

      const speed = 1.5;

      for (const a of asteroids) {
        a.x += a.velocityX * dt;
        a.y += a.velocityY * dt;
        a.rotation = (a.rotation + a.rotationSpeed * dt) % 360;

        if (a.x < -50) a.x = viewportWidth + 50;
        if (a.x > viewportWidth + 50) a.x = -50;
        if (a.y < -50) a.y = fieldHeight + 50;
        if (a.y > fieldHeight + 50) a.y = -50;
      }

      for (let i = 0; i < spaceships.length; i++) {
        const s = spaceships[i];
        const dx = s.targetX - s.x;
        const dy = s.targetY - s.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 50) {
          const next = getRandomTarget(i);
          s.targetX = next.x;
          s.targetY = next.y;
        }

        if (dist > 0.001) {
          const desiredVx = (dx / dist) * speed;
          const desiredVy = (dy / dist) * speed;
          const steer = Math.min(1, 0.03 * dt);
          s.vx += (desiredVx - s.vx) * steer;
          s.vy += (desiredVy - s.vy) * steer;

          const currentSpeed = Math.hypot(s.vx, s.vy);
          if (currentSpeed > 0.001) {
            s.vx = (s.vx / currentSpeed) * speed;
            s.vy = (s.vy / currentSpeed) * speed;
          }
        }

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rotation = Math.atan2(s.vy, s.vx) * (180 / Math.PI);
      }

      const leftBound = viewportWidth * 0.1;
      const rightBound = viewportWidth * 0.9;
      for (let i = 0; i < aliens.length; i++) {
        const a = aliens[i];
        const { vertical, horizontal } = ALIEN_SPEEDS[i];
        a.y += a.direction * vertical * dt;
        a.x += a.zigzagDirection * horizontal * dt;

        if (a.y >= fieldHeight) {
          a.y = fieldHeight;
          a.direction = -1;
        } else if (a.y <= 0) {
          a.y = 0;
          a.direction = 1;
        }

        if (a.x >= rightBound) {
          a.x = rightBound;
          a.zigzagDirection = -1;
        } else if (a.x <= leftBound) {
          a.x = leftBound;
          a.zigzagDirection = 1;
        }
      }

      applyTransforms();
      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (reducedMotion || document.hidden || rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (reducedMotion) {
        applyTransforms();
      }
    };

    const handleResize = () => {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      fieldHeight = Math.max(viewportHeight * 3, document.documentElement.scrollHeight);
      applyTransforms();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    applyTransforms();
    startLoop();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopLoop();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Stars layer (single GPU transform on scroll) */}
      <div ref={starLayerRef} className="absolute inset-x-0 top-0 h-[300vh] will-change-transform">
        {STARS.map((star) => (
          <Star key={star.id} {...star} reducedMotion={reducedMotion} />
        ))}
      </div>

      {/* Asteroids */}
      {ASTEROID_META.map((asteroid, i) => (
        <div
          key={asteroid.id}
          ref={(el) => {
            asteroidRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          <Asteroid size={asteroid.size} shape={asteroid.shape} />
        </div>
      ))}

      {/* Spaceships */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => {
            spaceshipRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          <Spaceship index={i} reducedMotion={reducedMotion} />
        </div>
      ))}

      {/* Space Invader Aliens */}
      {ALIEN_COLORS.map((color, i) => (
        <div
          key={i}
          ref={(el) => {
            alienRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          <Alien color={color} />
        </div>
      ))}
    </div>
  );
}
