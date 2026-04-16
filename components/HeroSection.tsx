"use client";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const items = el.querySelectorAll("[data-stagger]");
    items.forEach((item, i) => {
      const el = item as HTMLElement;
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = `opacity 0.55s cubic-bezier(0.23,1,0.32,1) ${i * 80}ms, transform 0.55s cubic-bezier(0.23,1,0.32,1) ${i * 80}ms`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        });
      });
    });
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      style={{
        minHeight: "100dvh",
        backgroundColor: "oklch(0.97 0.008 80)",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "64px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative "24/7" background number */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-40px",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-changa), sans-serif",
          fontWeight: 800,
          fontSize: "clamp(200px, 30vw, 420px)",
          color: "oklch(0.60 0.14 50 / 0.07)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.04em",
        }}
      >
        24/7
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          {/* Badge */}
          <div
            data-stagger
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "oklch(0.92 0.06 75)",
              color: "oklch(0.48 0.12 50)",
              padding: "5px 12px",
              borderRadius: "3px",
              fontSize: "0.78rem",
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
            </svg>
            Available Now · Merced, CA
          </div>

          {/* Main headline */}
          <h1
            id="hero-heading"
            data-stagger
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "oklch(0.20 0.025 237)",
              marginBottom: "24px",
            }}
          >
            Sprinkler
            <br />
            <span style={{ color: "oklch(0.60 0.14 50)" }}>Repair Done</span>
            <br />
            Right Away.
          </h1>

          {/* Sub-headline */}
          <p
            data-stagger
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              lineHeight: 1.65,
              color: "oklch(0.44 0.020 237)",
              maxWidth: "520px",
              marginBottom: "40px",
            }}
          >
            Matthew handles residential, commercial, and agricultural irrigation
            systems across Merced — with honest pricing, same-day response, and
            the expertise to fix it the first time.
          </p>

          {/* CTA buttons */}
          <div
            data-stagger
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <a
              href="tel:+12094463848"
              aria-label="Call Matthew now at (209) 446-3848"
              style={{
                fontFamily: "var(--font-changa), sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                backgroundColor: "oklch(0.60 0.14 50)",
                color: "white",
                padding: "14px 28px",
                borderRadius: "4px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition:
                  "background-color 0.2s, transform 0.16s cubic-bezier(0.23,1,0.32,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "oklch(0.54 0.14 50)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "oklch(0.60 0.14 50)";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "scale(0.97)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.26 9.11 19.79 19.79 0 01.22 .5 2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call Now
            </a>

            <a
              href="mailto:Justintimesprinkler@gmail.com"
              style={{
                fontFamily: "var(--font-changa), sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                backgroundColor: "transparent",
                color: "oklch(0.20 0.025 237)",
                padding: "14px 28px",
                borderRadius: "4px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                border: "1.5px solid oklch(0.86 0.012 80)",
                transition:
                  "border-color 0.2s, background-color 0.2s, transform 0.16s cubic-bezier(0.23,1,0.32,1)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.60 0.14 50)";
                el.style.backgroundColor = "oklch(0.92 0.06 75)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.86 0.012 80)";
                el.style.backgroundColor = "transparent";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "scale(0.97)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
              </svg>
              Get Free Estimate
            </a>
          </div>

          {/* Hero trust note */}
          <p
            data-stagger
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "0.83rem",
              color: "oklch(0.54 0.020 237)",
              marginTop: "20px",
              fontStyle: "italic",
            }}
          >
            4.7 ★ across 38 reviews · Open 24 hours, 7 days a week, 365 days a year
          </p>
        </div>
      </div>
    </section>
  );
}
