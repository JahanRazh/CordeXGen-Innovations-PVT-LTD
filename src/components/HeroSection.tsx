"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SHOWREEL_CHAPTERS } from "@/data/siteData";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/lib/siteConfigTypes";

const TOTAL_DURATION = 16; // 16s loop (4s per chapter)

interface HeroSectionProps {
  hero?: SiteConfig["hero"];
  emblem?: SiteConfig["emblem"];
  showreelChapters?: SiteConfig["showreelChapters"];
}

export function HeroSection({
  hero = DEFAULT_SITE_CONFIG.hero,
  emblem = DEFAULT_SITE_CONFIG.emblem,
  showreelChapters = SHOWREEL_CHAPTERS,
}: HeroSectionProps) {
  const [mode, setMode] = useState<"reel" | "3d">(hero.defaultMode || "reel");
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
    const idx = Math.min(
      showreelChapters.length - 1,
      Math.floor((t % TOTAL_DURATION) / 4)
    );
    const localT = (t % 4) / 4;
    const ch = showreelChapters[idx] ?? SHOWREEL_CHAPTERS[0];

    setChapterIdx(idx);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#070B18");
    grad.addColorStop(1, "#101833");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(148, 170, 220, 0.08)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    const aura = ctx.createRadialGradient(
      w * 0.72,
      h * 0.45,
      10,
      w * 0.72,
      h * 0.45,
      220
    );
    aura.addColorStop(0, ch.accent + "38");
    aura.addColorStop(1, "transparent");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.72;
    const cy = h * 0.46;

    if (idx === 0) {
      for (let i = 0; i < 3; i++) {
        const offset = Math.sin(t * 2 + i) * 6;
        ctx.fillStyle =
          i === 1 ? "rgba(0, 229, 255, 0.14)" : "rgba(16, 23, 43, 0.9)";
        ctx.strokeStyle =
          i === 1 ? "#00E5FF" : "rgba(148, 170, 220, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(
          cx - 110 + i * 24,
          cy - 80 + i * 22 + offset,
          180,
          110,
          10
        );
        ctx.fill();
        ctx.stroke();
      }
    } else if (idx === 1) {
      const bob = Math.sin(t * 2.5) * 6;
      ctx.fillStyle = "#0D1428";
      ctx.strokeStyle = "#6657FF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 55, cy - 95 + bob, 110, 190, 18);
      ctx.fill();
      ctx.stroke();
      for (let b = 0; b < 4; b++) {
        const barW = 45 + Math.sin(t * 3 + b) * 28;
        ctx.fillStyle = b % 2 === 0 ? "#00E5FF" : "#6657FF";
        ctx.fillRect(cx - 38, cy - 55 + b * 32 + bob, barW, 12);
      }
    } else if (idx === 2) {
      for (let b = 0; b < 7; b++) {
        const bh = 40 + Math.abs(Math.sin(t * 2.2 + b * 0.7)) * 95;
        ctx.fillStyle = b % 2 === 0 ? "#00E5A0" : "#00E5FF";
        ctx.beginPath();
        ctx.roundRect(cx - 115 + b * 32, cy + 75 - bh, 20, bh, 5);
        ctx.fill();
      }
    } else {
      const nodes: [number, number][] = [
        [cx - 75, cy - 55],
        [cx + 75, cy - 55],
        [cx - 95, cy + 25],
        [cx + 95, cy + 25],
        [cx, cy - 10],
        [cx, cy + 75],
      ];
      ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
      ctx.lineWidth = 1.5;
      nodes.forEach(([x1, y1], i) => {
        nodes.slice(i + 1).forEach(([x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      });
      nodes.forEach(([nx, ny], nodeIdx) => {
        const pulse = 6 + Math.sin(t * 4 + nodeIdx) * 2.5;
        ctx.fillStyle = nodeIdx % 2 === 0 ? "#00E5FF" : "#8C79FF";
        ctx.beginPath();
        ctx.arc(nx, ny, pulse, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const slideIn = Math.min(1, localT * 4);
    ctx.globalAlpha = slideIn;
    ctx.fillStyle = ch.accent;
    ctx.font = "800 11px Inter, sans-serif";
    ctx.fillText("CORDEXGEN SHOWCASE", 28, h * 0.34);

    ctx.fillStyle = "#F4F7FF";
    ctx.font = "900 22px Inter, sans-serif";
    const words = ch.headline.split(" ");
    ctx.fillText(words.slice(0, 2).join(" "), 28, h * 0.45);
    ctx.fillText(words.slice(2).join(" "), 28, h * 0.54);

    ctx.fillStyle = "#9BA9C3";
    ctx.font = "600 12px Inter, sans-serif";
    ctx.fillText(ch.sub, 28, h * 0.65);
    ctx.globalAlpha = 1;

    const pct = ((t % TOTAL_DURATION) / TOTAL_DURATION) * 100;
    setProgressPct(pct);
    const sec = Math.floor(t % TOTAL_DURATION);
    setTimeLabel(`00:${String(sec).padStart(2, "0")}`);
  }, [showreelChapters]);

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
        const nextElapsed = elapsedRef.current + dt;
        if (nextElapsed >= TOTAL_DURATION) {
          elapsedRef.current = 0;
          playingRef.current = false;
          setPlaying(false);
          drawFrame(0);
          setMode("3d");
        } else {
          elapsedRef.current = nextElapsed;
          drawFrame(elapsedRef.current);
        }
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
    elapsedRef.current = 0;
    drawFrame(0);
    playingRef.current = true;
    setPlaying(true);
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

  const activeChapter = showreelChapters[chapterIdx] ?? showreelChapters[0];

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <div className="status status-cyber">
            <span className="dot" /> {hero.statusBadge}
          </div>
          <div className="eyebrow eyebrow-cyber">{hero.eyebrow}</div>
          <h1 className="hero-title">
            <span className="hero-line">{hero.headingLine1}</span>{" "}
            <span className="hero-line">
              <span className="gradient-cyber">{hero.headingHighlight}</span>{" "}
              <span className="hero-line-accent">{hero.headingLine2}</span>
            </span>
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
              onClick={() => {
                setMode("reel");
                if (!playingRef.current) {
                  elapsedRef.current = 0;
                  drawFrame(0);
                  playingRef.current = true;
                  setPlaying(true);
                }
              }}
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
            className={`hero-card-shell${
              mode === "3d" ? " hero-card-shell--transparent" : ""
            }`}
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
                  {showreelChapters.map((ch) => (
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
                className={`stage-3d stage-3d--${emblem.style || "prism"}`}
                ref={stage3dRef}
                aria-label="Interactive CordeXGen 3D emblem"
              >
                <div className="emblem-aura" />
                <div className="ring ring-outer" />
                <div className="ring ring-inner" />
                <div className="ring ring-gyro" />
                <div className="core">
                  {emblem.image ? (
                    <>
                      <img
                        src={emblem.image}
                        alt={emblem.centerCode || "CordeXGen 3D Core Emblem"}
                        className="core-image"
                      />
                      {emblem.centerSubtitle && (
                        <small>{emblem.centerSubtitle}</small>
                      )}
                    </>
                  ) : (
                    <>
                      <strong>{emblem.centerCode}</strong>
                      <small>{emblem.centerSubtitle}</small>
                    </>
                  )}
                </div>
                <div className="float-tag tag-one">{emblem.tagOne}</div>
                <div className="float-tag tag-two">{emblem.tagTwo}</div>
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
