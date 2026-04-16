"use client";
import { useEffect, useRef } from "react";

const clientTypes = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    type: "Residential",
    desc: "Homeowners in Merced and surrounding areas. Lawn irrigation, sprinkler repair, and home maintenance — done the same day you call.",
    callout: "Most common call: broken valve after winter",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M12 6h.01" />
        <path d="M12 10h.01" />
        <path d="M12 14h.01" />
        <path d="M16 10h.01" />
        <path d="M16 14h.01" />
        <path d="M8 10h.01" />
        <path d="M8 14h.01" />
      </svg>
    ),
    type: "Commercial",
    desc: "Property managers, businesses, and multi-unit properties. Matthew understands the urgency of commercial system failures and schedules accordingly.",
    callout: "Fast response reduces liability exposure",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" />
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" />
        <path d="M2 12h10" />
        <path d="M12 2v10" />
      </svg>
    ),
    type: "Agricultural",
    desc: "Farm and ranch irrigation systems across the Central Valley. From drip lines to large-scale sprinkler arrays, Matthew handles the full scope.",
    callout: "Serving Merced County farmland",
  },
];

export default function ClientTypesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll(".reveal-item");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="clients-heading"
      style={{
        backgroundColor: "oklch(0.17 0.030 237)",
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative word */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-20px",
          right: "-20px",
          fontFamily: "var(--font-changa), sans-serif",
          fontWeight: 800,
          fontSize: "clamp(100px, 18vw, 260px)",
          color: "oklch(1 0 0 / 0.03)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.04em",
        }}
      >
        MERCED
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <div
          className="reveal-item reveal"
          style={{ marginBottom: "64px" }}
        >
          <p
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "oklch(0.60 0.14 50)",
              marginBottom: "12px",
            }}
          >
            Who We Serve
          </p>
          <h2
            id="clients-heading"
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "white",
            }}
          >
            Three markets.
            <br />
            One expert.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
          }}
        >
          {clientTypes.map((ct, i) => (
            <div
              key={ct.type}
              className="reveal-item reveal"
              style={
                {
                  transitionDelay: `${i * 80}ms`,
                } as React.CSSProperties
              }
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  backgroundColor: "oklch(0.60 0.14 50 / 0.15)",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "oklch(0.78 0.12 55)",
                  marginBottom: "20px",
                }}
              >
                {ct.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  color: "white",
                  marginBottom: "10px",
                  letterSpacing: "-0.02em",
                }}
              >
                {ct.type}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: "oklch(0.72 0.014 237)",
                  marginBottom: "16px",
                }}
              >
                {ct.desc}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.78rem",
                  fontStyle: "italic",
                  color: "oklch(0.60 0.14 50)",
                }}
              >
                {ct.callout}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
