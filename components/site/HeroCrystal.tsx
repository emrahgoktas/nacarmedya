"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type ShardDef = {
  w: number;
  h: number;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
};

const palette = ["#B98CFF", "#FF8FCF", "#6FE3DE", "#FFD98F"];
const shardDefs: ShardDef[] = [
  { w: 260, h: 320, x: -40, y: -180, z: 80, rx: 14, ry: -22, rz: 6 },
  { w: 200, h: 260, x: 120, y: -40, z: -60, rx: -18, ry: 30, rz: -10 },
  { w: 230, h: 200, x: -100, y: 120, z: 120, rx: 28, ry: -12, rz: 12 },
  { w: 190, h: 280, x: 60, y: 200, z: -100, rx: -14, ry: -28, rz: -6 },
  { w: 170, h: 220, x: -160, y: -40, z: -30, rx: 8, ry: 48, rz: 4 },
];

export function HeroCrystal() {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 900px)");
    const onChange = () => setIsMobile(mediaQuery.matches);
    onChange();
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const shards = useMemo(
    () =>
      shardDefs.map((shard, index) => {
        const c1 = palette[index % palette.length];
        const c2 = palette[(index + 2) % palette.length];
        return { ...shard, c1, c2, id: index };
      }),
    [],
  );

  const canAnimate = !isMobile && !reducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--tiltX", `${tilt.x}deg`);
    root.style.setProperty("--tiltY", `${tilt.y}deg`);
    return () => {
      root.style.setProperty("--tiltX", "0deg");
      root.style.setProperty("--tiltY", "0deg");
    };
  }, [tilt.x, tilt.y]);

  return (
    <div
      className="scene-outer"
      onMouseMove={(event) => {
        if (!canAnimate) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt({ y: px * 18, x: py * -18 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-hidden="true"
    >
      <motion.div
        className="scene-spin"
        animate={canAnimate ? { rotateY: 360 } : { rotateY: 0 }}
        transition={
          canAnimate
            ? { duration: 34, ease: "linear", repeat: Number.POSITIVE_INFINITY }
            : undefined
        }
      >
        <motion.div
          className="scene-tilt"
          animate={{
            rotateX: canAnimate ? 8 + tilt.x : 8,
            rotateY: canAnimate ? tilt.y : 0,
          }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
        >
          {shards.map((shard) => (
            <div
              key={shard.id}
              className="shard"
              style={{
                transform: `translate3d(${shard.x}px, ${shard.y}px, ${shard.z}px) rotateX(${shard.rx}deg) rotateY(${shard.ry}deg) rotateZ(${shard.rz}deg)`,
              }}
            >
              <svg width={shard.w} height={shard.h} viewBox={`0 0 ${shard.w} ${shard.h}`}>
                <defs>
                  <linearGradient id={`g-${shard.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={shard.c1} />
                    <stop offset="100%" stopColor={shard.c2} />
                  </linearGradient>
                </defs>
                <polygon
                  points={`${shard.w * 0.5},0 ${shard.w},${shard.h * 0.42} ${shard.w * 0.68},${shard.h} 0,${shard.h * 0.6}`}
                  fill={`url(#g-${shard.id})`}
                  opacity={isMobile ? 0.28 : 0.4}
                />
              </svg>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
