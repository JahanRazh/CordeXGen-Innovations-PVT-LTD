"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SHOWREEL_CHAPTERS } from "@/data/siteData";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";

const TOTAL_DURATION = 16; // 16s loop (4s per chapter)

const CHAPTER_IMAGES = [
  "/images/service-web.jpg",
  "/images/service-mobile.jpg",
  "/images/service-software.jpg",
  "/images/service-ai.jpg",
] as const;

interface HeroSectionProps {
  hero?: SiteConfig["hero"];
}

export function HeroSection({ hero = DEFAULT_SITE_CONFIG.hero }: HeroSectionProps) {
  const [mode, setMode] = useState<"reel" | "3d">("reel");
  const [playing, setPlaying] = useState(true);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [timeLabel, setTimeLabel] = useState("00:00");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const stage3dRef = useRef<HTMLDivElement | null>(null);
  const stageAreaRef = useRef<HTMLDivElement | null>(null);

  const elapsedRef = useRef(0);
  const playingRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const drawFrame = useCallback((t: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const idx = Math.min(3, Math.floor((t % TOTAL_DURATION) / 4));
    const localT = (t % 4) / 4;
    const ch = SHOWREEL_CHAPTERS[idx];

    setChapterIdx(idx);

    ctx.clearRect(0, 0, w, h);

    const aura = ctx.createRadialGradient(
      w * 0.72,
      h * 0.45,
      10,
      w * 0.72,
      h * 0.45,
      200
    );
    aura.addColorStop(0, ch.accent + "28");
    aura.addColorStop(1, "transparent");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // Subtle animated scan ring accent
    ctx.strokeStyle = ch.accent + "45";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(w * 0.76, h * 0.45, 58 + Math.sin(t * 2.5) * 6, 0, Math.PI * 2);
    ctx.stroke();

    const slideIn = Math.min(1, localT * 4);
    ctx.globalAlpha = slideIn;
    ctx.fillStyle = ch.accent;
    ctx.font = "800 11px Inter, sans-serif";
    ctx.fillText("CORDEXGEN SHOWCASE", 28, h * 0.62);

    ctx.fillStyle = "#F4F7FF";
    ctx.font = "900 22px Inter, sans-serif";
    const words = ch.headline.split(" ");
    ctx.fillText(words.slice(0, 2).join(" "), 28, h * 0.73);
    ctx.fillText(words.slice(2).join(" "), 28, h * 0.82);

    ctx.fillStyle = "#C8D5F0";
    ctx.font = "600 12px Inter, sans-serif";
    ctx.fillText(ch.sub, 28, h * 0.91);
    ctx.globalAlpha = 1;

    const pct = ((t % TOTAL_DURATION) / TOTAL_DURATION) * 100;
    setProgressPct(pct);
    const sec = Math.floor(t % TOTAL_DURATION);
    setTimeLabel(`00:${String(sec).padStart(2, "0")}`);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    reducedMotionRef.current = prefersReduced;
    if (prefersReduced) {
      playingRef.current = false;
      setPlaying(false);
    }

    drawFrame(0);
    if (prefersReduced) return;

    let lastTimestamp = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      if (playingRef.current) {
        elapsedRef.current = (elapsedRef.current + dt) % TOTAL_DURATION;
        drawFrame(elapsedRef.current);
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrame]);

  const togglePlay = () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);
  };

  const handleChapterClick = (idx: number) => {
    elapsedRef.current = idx * 4;
    drawFrame(elapsedRef.current);
  };

  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    elapsedRef.current = ratio * TOTAL_DURATION;
    drawFrame(elapsedRef.current);
  };

  const handleJumpToReel = () => {
    setMode("reel");
    if (!playingRef.current) {
      playingRef.current = true;
      setPlaying(true);
    }
    stageAreaRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current || !shellRef.current) return;
    const rect = shellRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    if (glowRef.current) {
      glowRef.current.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      glowRef.current.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    }

    const rotateY = (x - 0.5) * 14;
    const rotateX = -(y - 0.5) * 14;
    shellRef.current.style.transform = `rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg)`;

    if (stage3dRef.current) {
      stage3dRef.current.style.transform = `rotateX(${(rotateX * 1.3).toFixed(
        2
      )}deg) rotateY(${(rotateY * 1.3).toFixed(2)}deg)`;
    }
  };

  const handleMouseLeave = () => {
    if (shellRef.current) {
      shellRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
    if (stage3dRef.current) {
      stage3dRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  const activeChapter = SHOWREEL_CHAPTERS[chapterIdx];

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <div className="status">
            <span className="dot" /> {hero.statusBadge}
          </div>
          <div className="eyebrow">{hero.eyebrow}</div>
          <h1>
            {hero.headingLine1}
            <br />
            <span className="gradient">{hero.headingHighlight}</span>{" "}
            {hero.headingLine2}
          </h1>
          <p className="hero-desc">{hero.description}</p>
          <div className="hero-actions">
            <a href="#portfolio" className="btn">
              {hero.primaryCta}
            </a>
            <button
              type="button"
              className="outline-btn"
              onClick={handleJumpToReel}
            >
              {hero.secondaryCta}
            </button>
          </div>
        </div>

        <div className="hero-visual" ref={stageAreaRef}>
          <div
            className="stage-switcher"
            role="tablist"
            aria-label="Hero showcase mode"
          >
            <button
              type="button"
              className={`stage-tab${mode === "reel" ? " active" : ""}`}
              role="tab"
              aria-selected={mode === "reel"}
              onClick={() => setMode("reel")}
            >
              ▶ Interactive Showreel
            </button>
            <button
              type="button"
              className={`stage-tab${mode === "3d" ? " active" : ""}`}
              role="tab"
              aria-selected={mode === "3d"}
              onClick={() => setMode("3d")}
            >
              ✦ 3D Core Emblem
            </button>
          </div>

          <div
            className="hero-card-shell"
            ref={shellRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="pointer-glow" ref={glowRef} />

            {/* Interactive Showreel Video Player */}
            <div className={`reel-view${mode !== "reel" ? " hidden" : ""}`}>
              <div className="reel-topbar">
                <span className="reel-badge">
                  <span className="rec-dot" /> CORDEXGEN · 2026 SHOWREEL
                </span>
                <span>{activeChapter.title}</span>
              </div>
              <div className="reel-canvas-wrap">
                {CHAPTER_IMAGES.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={SHOWREEL_CHAPTERS[idx]?.title || "CordeXGen showcase"}
                    className={`reel-bg-img${chapterIdx === idx ? " active" : ""}`}
                  />
                ))}
                <div className="reel-scrim" />
                <canvas
                  id="showreelCanvas"
                  ref={canvasRef}
                  width={640}
                  height={400}
                />
              </div>
              <div className="reel-controls">
                <div className="reel-progress-row">
                  <button
                    type="button"
                    className="reel-play-btn"
                    aria-label="Pause or play showreel"
                    onClick={togglePlay}
                  >
                    {playing ? "❚❚" : "▶"}
                  </button>
                  <div
                    className="reel-scrubber"
                    role="slider"
                    aria-label="Showreel progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPct)}
                    onClick={handleScrubberClick}
                  >
                    <div
                      className="reel-scrubber-fill"
                      style={{ width: `${progressPct.toFixed(2)}%` }}
                    />
                  </div>
                  <span className="reel-time">{timeLabel}</span>
                </div>
                <div className="reel-chapters">
                  {SHOWREEL_CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      className={`chapter-btn${chapterIdx === ch.id ? " active" : ""
                        }`}
                      onClick={() => handleChapterClick(ch.id)}
                    >
                      {ch.buttonLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive 3D Emblem Stage */}
            <div className={`emblem-view${mode === "3d" ? " active" : ""}`}>
              <div
                className="stage-3d"
                ref={stage3dRef}
                aria-label="Interactive CordeXGen 3D emblem"
              >
                <div className="ring ring-outer" />
                <div className="ring ring-inner" />
                <div className="core">
                  <strong>CXG</strong>
                  <small>INNOVATE / CREATE</small>
                </div>
                <div className="float-tag tag-one">✦ Smart Technology</div>
                <div className="float-tag tag-two">⌘ Digital Solutions</div>
              </div>
            </div>
          </div>

          <span className="stage-hint">
            {mode === "reel"
              ? "Move cursor over player for 3D tilt · Switch chapters to preview capabilities"
              : "Move cursor over emblem to tilt in 3D · Switch back to watch showreel"}
          </span>
        </div>
      </div>
    </section>
  );
}
