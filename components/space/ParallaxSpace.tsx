"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Alien from "./Alien";
import Star from "./Star";
import Asteroid from "./Asteroid";
import Spaceship from "./Spaceship";
import Planet from "./Planet";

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

interface ShootingStarState {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  age: number;
  duration: number;
  cooldown: number;
}

interface LaserBoltState {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  age: number;
  duration: number;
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
  rotationSpeed: (rng() - 0.5) * 0.7,
  velocityX: (rng() - 0.5) * 0.6,
  velocityY: (rng() - 0.5) * 0.6,
  size: Math.round(24 + rng() * 28),
  shape: Math.floor(rng() * 4),
}));

const LASER_POOL = [0, 1] as const;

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
  const positionedLayerRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const shootingStarRef = useRef<HTMLDivElement>(null);
  const laserRefs = useRef<(HTMLDivElement | null)[]>([]);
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
        vx: 1.5,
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

    const shootingStar: ShootingStarState = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      age: 0,
      duration: 850,
      cooldown: 3200,
    };

    const lasers: LaserBoltState[] = LASER_POOL.map(() => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      age: 0,
      duration: 620,
    }));
    let laserCooldown = 3800;

    let scrollY = reducedMotion ? 0 : window.scrollY;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyTransforms = () => {
      const parallaxOffset = scrollY * 0.3;

      if (starLayerRef.current) {
        starLayerRef.current.style.transform = `translate3d(0, ${-scrollY * 0.15}px, 0)`;
      }

      // Distant ringed planet on deepest parallax layer (0.08x scroll speed)
      if (planetRef.current) {
        const planetX = viewportWidth * 0.87;
        const planetY = viewportHeight * 0.78 - scrollY * 0.08;
        planetRef.current.style.transform = `translate3d(${planetX}px, ${planetY}px, 0) translate(-50%, -50%)`;
      }

      if (shootingStarRef.current) {
        if (shootingStar.active) {
          const progress = shootingStar.age / shootingStar.duration;
          const opacity = Math.sin(progress * Math.PI) * 0.65;
          shootingStarRef.current.style.opacity = opacity.toFixed(3);
          shootingStarRef.current.style.transform = `translate3d(${shootingStar.x}px, ${shootingStar.y}px, 0) rotate(${shootingStar.angle}deg)`;
        } else {
          shootingStarRef.current.style.opacity = "0";
        }
      }

      lasers.forEach((bolt, i) => {
        const el = laserRefs.current[i];
        if (!el) return;
        if (bolt.active) {
          const progress = bolt.age / bolt.duration;
          const opacity = (1 - progress * progress) * 0.6;
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(${bolt.x}px, ${bolt.y - parallaxOffset}px, 0) translate(-50%, -50%) rotate(${bolt.angle}deg)`;
        } else {
          el.style.opacity = "0";
        }
      });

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
      const deltaMs = Math.min(now - lastTime, 50);
      const dt = deltaMs / 16.667;
      lastTime = now;

      const speed = 1.5;

      // Update asteroids
      for (const a of asteroids) {
        a.x += a.velocityX * dt;
        a.y += a.velocityY * dt;
        a.rotation = (a.rotation + a.rotationSpeed * dt) % 360;

        if (a.x < -50) a.x = viewportWidth + 50;
        if (a.x > viewportWidth + 50) a.x = -50;
        if (a.y < -50) a.y = fieldHeight + 50;
        if (a.y > fieldHeight + 50) a.y = -50;
      }

      // Update spaceships (with gentle asteroid avoidance)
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
          let desiredVx = (dx / dist) * speed;
          let desiredVy = (dy / dist) * speed;

          // Subtle obstacle avoidance around nearby asteroids
          for (const a of asteroids) {
            const ax = s.x - a.x;
            const ay = s.y - a.y;
            const aDist = Math.hypot(ax, ay);
            if (aDist > 0.001 && aDist < 105) {
              const push = ((105 - aDist) / 105) * 1.4;
              desiredVx += (ax / aDist) * push;
              desiredVy += (ay / aDist) * push;
            }
          }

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

      // Update aliens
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

      // Occasional shooting star across the viewport
      if (shootingStar.active) {
        shootingStar.age += deltaMs;
        shootingStar.x += shootingStar.vx * dt;
        shootingStar.y += shootingStar.vy * dt;
        if (shootingStar.age >= shootingStar.duration) {
          shootingStar.active = false;
          shootingStar.cooldown = 7500 + Math.random() * 6500;
        }
      } else {
        shootingStar.cooldown -= deltaMs;
        if (shootingStar.cooldown <= 0) {
          const goRight = Math.random() > 0.35;
          const angleDeg = goRight ? 22 + Math.random() * 18 : 140 + Math.random() * 18;
          const rad = (angleDeg * Math.PI) / 180;
          const starSpeed = 9 + Math.random() * 4;
          shootingStar.active = true;
          shootingStar.age = 0;
          shootingStar.duration = 750 + Math.random() * 300;
          shootingStar.x = goRight
            ? viewportWidth * (0.05 + Math.random() * 0.45)
            : viewportWidth * (0.5 + Math.random() * 0.45);
          shootingStar.y = viewportHeight * (0.05 + Math.random() * 0.35);
          shootingStar.vx = Math.cos(rad) * starSpeed;
          shootingStar.vy = Math.sin(rad) * starSpeed;
          shootingStar.angle = angleDeg;
        }
      }

      // Occasional subtle spaceship laser blip
      laserCooldown -= deltaMs;
      if (laserCooldown <= 0) {
        const freeBolt = lasers.find((b) => !b.active);
        if (freeBolt) {
          const parallaxOffset = scrollY * 0.3;
          // Prefer a spaceship currently near the visible viewport
          const visibleShips = spaceships.filter((s) => {
            const screenY = s.y - parallaxOffset;
            return screenY > 40 && screenY < viewportHeight - 40;
          });
          const pool = visibleShips.length > 0 ? visibleShips : spaceships;
          const shooter = pool[Math.floor(Math.random() * pool.length)];
          const rad = (shooter.rotation * Math.PI) / 180;
          const boltSpeed = 6.5;

          freeBolt.active = true;
          freeBolt.age = 0;
          freeBolt.duration = 560 + Math.random() * 180;
          freeBolt.x = shooter.x + Math.cos(rad) * 18;
          freeBolt.y = shooter.y + Math.sin(rad) * 18;
          freeBolt.vx = Math.cos(rad) * boltSpeed;
          freeBolt.vy = Math.sin(rad) * boltSpeed;
          freeBolt.angle = shooter.rotation;
        }
        laserCooldown = 4500 + Math.random() * 4500;
      }

      for (const bolt of lasers) {
        if (!bolt.active) continue;
        bolt.age += deltaMs;
        bolt.x += bolt.vx * dt;
        bolt.y += bolt.vy * dt;
        if (bolt.age >= bolt.duration) {
          bolt.active = false;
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
      if (reducedMotion) return;
      scrollY = window.scrollY;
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
    if (positionedLayerRef.current) {
      positionedLayerRef.current.style.opacity = "1";
    }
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

      {/* Positioned space elements stay hidden until hydrated transforms run */}
      <div
        ref={positionedLayerRef}
        className="opacity-0 motion-safe:transition-opacity motion-safe:duration-300"
      >
        {/* Distant ringed planet (deepest parallax layer) */}
        <div ref={planetRef} className="absolute top-0 left-0 will-change-transform">
          <Planet />
        </div>

        {/* Occasional shooting star */}
        <div
          ref={shootingStarRef}
          className="absolute top-0 left-0 will-change-transform opacity-0"
          style={{
            width: "110px",
            height: "2px",
            background:
              "linear-gradient(to left, rgba(248, 250, 252, 0.95), rgba(103, 232, 249, 0.55) 35%, transparent)",
            borderRadius: "9999px",
            boxShadow: "0 0 6px rgba(103, 232, 249, 0.45)",
          }}
        />

        {/* Subtle spaceship laser pulses */}
        {LASER_POOL.map((i) => (
          <div
            key={i}
            ref={(el) => {
              laserRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 will-change-transform opacity-0"
            style={{
              width: "18px",
              height: "2.5px",
              background:
                "linear-gradient(to left, rgba(207, 250, 254, 0.95), rgba(45, 212, 191, 0.7) 55%, transparent)",
              borderRadius: "9999px",
              boxShadow: "0 0 6px rgba(34, 211, 238, 0.55)",
            }}
          />
        ))}

        {/* Asteroids */}
        {ASTEROID_META.map((asteroid, i) => (
          <div
            key={asteroid.id}
            ref={(el) => {
              asteroidRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <Asteroid id={asteroid.id} size={asteroid.size} shape={asteroid.shape} />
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
    </div>
  );
}
