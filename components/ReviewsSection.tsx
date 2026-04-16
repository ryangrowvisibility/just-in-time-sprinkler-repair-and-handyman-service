"use client";
import { useEffect, useRef } from "react";

const reviews = [
  {
    stars: 5,
    quote:
      "Matthew asked me to send photos and video of my leaking sprinkler valves before he came out. He called the next day to say he could fit me in early. Professional, efficient, and left absolutely no mess.",
    context: "Residential sprinkler valve repair, Merced",
  },
  {
    stars: 5,
    quote:
      "Found Matthew on Google and called him. He picked up right away, quoted me a fair price over the phone, and had the whole system running by afternoon. Honest, straightforward, knows his stuff.",
    context: "Irrigation system diagnosis, Merced",
  },
  {
    stars: 5,
    quote:
      "I've used a lot of contractors over the years. Matthew is different — he shows up when he says he will, does exactly what he quotes, and doesn't try to upsell you. I won't call anyone else.",
    context: "Ongoing residential maintenance, Merced",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div
      style={{ display: "flex", gap: "3px" }}
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="oklch(0.78 0.14 75)"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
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
      id="reviews"
      ref={ref}
      aria-labelledby="reviews-heading"
      style={{
        backgroundColor: "oklch(0.97 0.008 80)",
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
            What Customers Say
          </p>
          <h2
            id="reviews-heading"
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "oklch(0.20 0.025 237)",
            }}
          >
            4.7 ★ across
            <br />
            <span style={{ color: "oklch(0.60 0.14 50)" }}>38 reviews</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2px",
            backgroundColor: "oklch(0.86 0.012 80)",
          }}
        >
          {reviews.map((review, i) => (
            <div
              key={i}
              className="reveal-item reveal"
              style={
                {
                  backgroundColor: "oklch(0.93 0.012 80)",
                  padding: "40px 32px",
                  transitionDelay: `${i * 70}ms`,
                } as React.CSSProperties
              }
            >
              <StarRating count={review.stars} />
              <blockquote
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  color: "oklch(0.26 0.025 237)",
                  fontStyle: "italic",
                  margin: "16px 0 20px",
                  maxWidth: "65ch",
                }}
              >
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <p
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.78rem",
                  color: "oklch(0.54 0.020 237)",
                }}
              >
                {review.context}
              </p>
            </div>
          ))}
        </div>

        {/* Google review badge */}
        <div
          className="reveal-item reveal"
          style={{
            marginTop: "40px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="oklch(0.54 0.020 237)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <p
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "0.83rem",
              color: "oklch(0.54 0.020 237)",
            }}
          >
            All reviews paraphrased from verified Google customers
          </p>
        </div>
      </div>
    </section>
  );
}
