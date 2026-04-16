"use client";
import { useEffect, useRef } from "react";

const steps = [
  {
    num: "01",
    heading: "Send photos or video",
    body: "Before scheduling, Matthew asks you to send photos or video of the issue. This lets him assess the problem accurately, arrive prepared, and give you a reliable estimate before he shows up.",
  },
  {
    num: "02",
    heading: "Same-day scheduling",
    body: "Matthew often fits you in the same day — even earlier if an appointment opens up. He'll call when he's on his way and give you a precise arrival window.",
  },
  {
    num: "03",
    heading: "Clean, efficient work",
    body: "Matthew works quickly and leaves no mess behind. Customers consistently note he finishes faster than expected, with no damage to surrounding landscaping.",
  },
  {
    num: "04",
    heading: "Honest pricing, always",
    body: "No surprise charges. The price you're quoted is the price you pay. If the scope changes, Matthew tells you first.",
  },
];

export default function ProcessSection() {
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
      id="process"
      ref={ref}
      aria-labelledby="process-heading"
      style={{
        backgroundColor: "oklch(0.97 0.008 80)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          className="reveal-item reveal"
          style={{ marginBottom: "64px", maxWidth: "540px" }}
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
            How It Works
          </p>
          <h2
            id="process-heading"
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "oklch(0.20 0.025 237)",
              marginBottom: "20px",
            }}
          >
            Matthew&rsquo;s process
            <br />
            sets him apart.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "1rem",
              lineHeight: 1.65,
              color: "oklch(0.44 0.020 237)",
            }}
          >
            Most contractors show up blind. Matthew asks for photos and video
            upfront — so he arrives with the right parts and a clear plan. It&rsquo;s
            a small difference that makes every job smoother.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "2px",
            backgroundColor: "oklch(0.86 0.012 80)",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal-item reveal"
              style={
                {
                  backgroundColor: "oklch(0.97 0.008 80)",
                  padding: "40px 32px",
                  transitionDelay: `${i * 60}ms`,
                } as React.CSSProperties
              }
            >
              <div
                style={{
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 800,
                  fontSize: "3rem",
                  lineHeight: 1,
                  color: "oklch(0.60 0.14 50 / 0.25)",
                  marginBottom: "20px",
                  letterSpacing: "-0.03em",
                }}
              >
                {step.num}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  color: "oklch(0.20 0.025 237)",
                  marginBottom: "10px",
                  letterSpacing: "-0.01em",
                }}
              >
                {step.heading}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: "oklch(0.44 0.020 237)",
                }}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
