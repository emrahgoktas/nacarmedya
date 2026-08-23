"use client";

import { useEffect, useMemo } from "react";

const palette = ["#B98CFF", "#FF8FCF", "#6FE3DE", "#FFD98F"];

type Particle = {
  size: number;
  depth: number;
  left: number;
  baseTop: number;
  color: string;
};

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 9999) * 10000;
  return value - Math.floor(value);
};

export function AmbientDepthField() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        size: Number((3 + pseudoRandom(index + 1) * 6).toFixed(3)),
        depth: Number((0.2 + pseudoRandom(index + 11) * 0.8).toFixed(4)),
        left: Number((pseudoRandom(index + 21) * 100).toFixed(3)),
        baseTop: Number((pseudoRandom(index + 31) * 400).toFixed(3)),
        color: palette[index % palette.length],
      })),
    [],
  );

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-depth-particle]"),
    );
    if (!nodes.length) return;

    const update = () => {
      const scrollY = window.scrollY;
      nodes.forEach((node) => {
        const depth = Number(node.dataset.depth ?? "0");
        node.style.transform = `translateY(${-(scrollY * depth * 0.05)}px)`;
      });
    };

    const onScroll = () => requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="depth-field" aria-hidden="true" suppressHydrationWarning>
      {particles.map((particle, index) => (
        <div
          key={`${particle.left}-${particle.baseTop}-${index}`}
          data-depth-particle
          data-depth={particle.depth}
          className="depth-particle"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}vw`,
            top: `${particle.baseTop}vh`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
          }}
        />
      ))}
    </div>
  );
}
