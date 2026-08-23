"use client";

import { motion } from "framer-motion";
import { MouseEvent, ReactNode, useState } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
};

export function MagneticButton({ children, className }: MagneticButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.35, y: y * 0.35 });
  };

  const onLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.button
      data-magnetic
      className={className}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 240, damping: 18, mass: 0.6 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onBlur={onLeave}
      type="button"
    >
      {children}
    </motion.button>
  );
}
