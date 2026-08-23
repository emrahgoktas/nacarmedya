"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { caseStudies } from "@/lib/content/case-studies";

export function Coverflow() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>(".cf-card"));

    const updateCoverflow = () => {
      const center = container.scrollLeft + container.clientWidth / 2;
      cards.forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = (cardCenter - center) / card.offsetWidth;
        const clamped = Math.max(-2.5, Math.min(2.5, dist));
        const rotateY = clamped * -35;
        const translateZ = -Math.abs(clamped) * 140;
        const translateX = clamped * -20;
        const opacity = 1 - Math.abs(clamped) * 0.28;
        const blur = Math.abs(clamped) * 2.5;

        card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`;
        card.style.opacity = `${Math.max(0.35, opacity)}`;
        card.style.filter = `blur(${blur}px)`;
      });
    };

    const onScroll = () => requestAnimationFrame(updateCoverflow);
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCoverflow);
    container.scrollLeft = (container.scrollWidth - container.clientWidth) / 2;
    const timeoutId = window.setTimeout(updateCoverflow, 50);

    return () => {
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCoverflow);
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="coverflow-wrap">
      <div className="coverflow" id="coverflow" ref={containerRef}>
        {caseStudies.map((work, index) => (
          <Link className="cf-card" key={`${work.slug}-${index}`} href={`/vaka-calismalari/${work.slug}`}>
            {!failedImages[work.slug] ? (
              <div className="cf-image-layer" aria-hidden="true">
                <Image
                  src={work.image}
                  alt={`${work.client} ekran görüntüsü`}
                  fill
                  sizes="(max-width: 900px) 280px, 320px"
                  className="cf-image"
                  loading="lazy"
                  onError={() =>
                    setFailedImages((previous) => ({ ...previous, [work.slug]: true }))
                  }
                />
              </div>
            ) : null}
            <div className="cf-overlay" aria-hidden="true" />
            <div className="work-client">{work.client}</div>
            <div className="work-title">{work.title}</div>
            <p className="work-problem">{work.problem}</p>
            <p className="work-approach">{work.approach}</p>
            <p className="work-result">{work.result}</p>
          </Link>
        ))}
      </div>
      <div className="cf-hint">← kaydır →</div>
    </div>
  );
}
