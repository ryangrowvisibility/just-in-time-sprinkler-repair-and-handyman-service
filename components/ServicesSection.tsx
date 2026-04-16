"use client";
import { useEffect, useRef, useState } from "react";

const sprinklerServices = [
  {
    title: "Sprinkler System Repair",
    desc: "Full diagnostic and repair of residential, commercial, and agricultural irrigation systems. Matthew requests photos or video upfront to arrive with the right parts.",
  },
  {
    title: "Valve Replacement",
    desc: "Replacement of faulty or leaking sprinkler valves. Identifies failures accurately and replaces with compatible, reliable components.",
  },
  {
    title: "Sprinkler Adjustment & Tuning",
    desc: "Coverage optimization, head adjustments, and arc corrections to eliminate dry spots and water waste.",
  },
  {
    title: "Irrigation Installation",
    desc: "New system installation for residential lawns, commercial properties, and agricultural fields.",
  },
  {
    title: "Leak Detection & Repair",
    desc: "Diagnosing and repairing underground and surface leaks — from hairline cracks to burst lines.",
  },
];

const handymanServices = [
  {
    title: "General Handyman",
    desc: "A wide range of home repair and maintenance tasks handled efficiently with the same same-day responsiveness as irrigation work.",
  },
  {
    title: "Lawn Care",
    desc: "Lawn maintenance services alongside irrigation — keep the system and the lawn both performing at their best.",
  },
];

function ServiceCard({ title, desc }: { title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "28px 28px",
        backgroundColor: hovered
          ? "oklch(0.92 0.06 75)"
          : "oklch(0.97 0.008 80)",
        transition: "background-color 0.2s, transform 0.22s cubic-bezier(0.23,1,0.32,1)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-changa), sans-serif",
          fontWeight: 700,
          fontSize: "1.05rem",
          color: "oklch(0.20 0.025 237)",
          marginBottom: "8px",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-libre-franklin), sans-serif",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          color: "oklch(0.44 0.020 237)",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

export default function ServicesSection() {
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
      { threshold: 0.1 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      style={{
        backgroundColor: "oklch(0.93 0.012 80)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          className="reveal-item reveal"
          style={{ marginBottom: "60px" }}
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
            What We Do
          </p>
          <h2
            id="services-heading"
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "oklch(0.20 0.025 237)",
            }}
          >
            Sprinkler &amp; Irrigation
          </h2>
        </div>

        {/* Sprinkler services grid */}
        <div
          className="reveal-item reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2px",
            backgroundColor: "oklch(0.86 0.012 80)",
            marginBottom: "48px",
          }}
        >
          {sprinklerServices.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        {/* Handyman divider */}
        <div
          className="reveal-item reveal"
          style={{ marginBottom: "32px", marginTop: "64px" }}
        >
          <h2
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "oklch(0.20 0.025 237)",
            }}
          >
            Handyman &amp; Lawn
          </h2>
        </div>

        <div
          className="reveal-item reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2px",
            backgroundColor: "oklch(0.86 0.012 80)",
          }}
        >
          {handymanServices.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
