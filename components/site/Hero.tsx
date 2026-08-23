"use client";
 
import Link from "next/link";
import { useEffect, useRef } from "react";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.4 };
    const colors = ["#00d9a3", "#7b5cfa", "#ff3d9a"];
    const blobs = colors.map((color, index) => ({
      color,
      baseX: 0.25 + index * 0.28,
      baseY: 0.35 + Math.random() * 0.2,
      radius: 220 + Math.random() * 80,
      t: Math.random() * 1000,
    }));

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const onPointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.filter = "blur(80px)";
      ctx.globalCompositeOperation = "lighter";

      blobs.forEach((blob, index) => {
        blob.t += 0.003;
        const tx = blob.baseX + Math.sin(blob.t * 1.2 + index) * 0.06 + (pointer.x - 0.5) * 0.08;
        const ty = blob.baseY + Math.cos(blob.t * 1 + index) * 0.07 + (pointer.y - 0.5) * 0.08;
        ctx.beginPath();
        ctx.fillStyle = blob.color;
        ctx.globalAlpha = 0.32;
        ctx.arc(tx * width, ty * height, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    canvas.addEventListener("mousemove", onPointerMove);
    window.addEventListener("resize", resize);
    draw();

    return () => {
      canvas.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="aura-hero">
      <canvas id="aura-canvas" ref={canvasRef} />
      <div className="aura-hero-inner">
        <span className="aura-eyebrow aura-center">Tam Kapsamlı Dijital Ajans</span>
        <h1 style={{ marginTop: "1.4rem" }}>
          Fikri <span className="aura-grad">ışığa</span> dönüştüren
          <br />
          dijital ortağınız.
        </h1>
        <p>
          Reklam, web, marka ve içerik üretimini tek ekipte birleştiriyoruz. Nacar Medya ile
          strateji, üretim ve optimizasyon aynı akışta ilerler.
        </p>
        <div className="aura-hero-actions">
          <Link className="aura-btn-primary" href="/#iletisim">
            Projeni Konuşalım →
          </Link>
          <Link className="aura-btn-ghost" href="/#referanslar">
            Referansları Gör
          </Link>
        </div>
      </div>
      <div className="aura-marquee-wrap">
        <div className="aura-marquee">
          <span>
            <b>Laravel</b> · <b>Next.js</b> · <b>Vue 3</b> · <b>Python</b> · <b>Google Ads</b> ·{" "}
            <b>Trendyol</b> · <b>Hepsiburada</b> · <b>N11</b> · <b>AI Otomasyon</b> ·
          </span>
          <span>
            <b>Laravel</b> · <b>Next.js</b> · <b>Vue 3</b> · <b>Python</b> · <b>Google Ads</b> ·{" "}
            <b>Trendyol</b> · <b>Hepsiburada</b> · <b>N11</b> · <b>AI Otomasyon</b> ·
          </span>
        </div>
      </div>
    </section>
  );
}
