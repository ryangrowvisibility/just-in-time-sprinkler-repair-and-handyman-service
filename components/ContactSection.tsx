"use client";
import { useEffect, useRef } from "react";

export default function ContactSection() {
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
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      style={{
        backgroundColor: "oklch(0.93 0.012 80)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "64px",
            alignItems: "start",
          }}
        >
          {/* Left: CTA */}
          <div className="reveal-item reveal">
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
              Get In Touch
            </p>
            <h2
              id="contact-heading"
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
              Ready when
              <br />
              you need us.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-libre-franklin), sans-serif",
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "oklch(0.44 0.020 237)",
                marginBottom: "36px",
                maxWidth: "52ch",
              }}
            >
              Call or text anytime. If you have photos or video of the issue, send
              them along — it helps Matthew diagnose the problem before he arrives
              and makes the whole job faster.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Phone */}
              <a
                href="tel:+12094463848"
                aria-label="Call (209) 446-3848"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  color: "oklch(0.20 0.025 237)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.60 0.14 50)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.20 0.025 237)";
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "oklch(0.60 0.14 50 / 0.12)",
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "oklch(0.60 0.14 50)",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.26 9.11 19.79 19.79 0 01.22 .5 2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                (209) 446-3848
              </a>

              {/* Email */}
              <a
                href="mailto:Justintimesprinkler@gmail.com"
                aria-label="Email Justintimesprinkler@gmail.com"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  color: "oklch(0.44 0.020 237)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.60 0.14 50)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.44 0.020 237)";
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "oklch(0.86 0.012 80)",
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="17"
                    height="17"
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
                </div>
                Justintimesprinkler@gmail.com
              </a>
            </div>

            {/* Main CTA */}
            <div style={{ marginTop: "40px" }}>
              <a
                href="tel:+12094463848"
                style={{
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  backgroundColor: "oklch(0.60 0.14 50)",
                  color: "white",
                  padding: "16px 32px",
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
                Call Matthew Now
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
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Info */}
          <div
            className="reveal-item reveal"
            style={{ transitionDelay: "100ms" } as React.CSSProperties}
          >
            <div
              style={{
                backgroundColor: "oklch(0.97 0.008 80)",
                padding: "40px",
                borderRadius: "4px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-changa), sans-serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "oklch(0.20 0.025 237)",
                  marginBottom: "28px",
                  letterSpacing: "-0.01em",
                }}
              >
                Service Details
              </h3>

              <dl>
                {[
                  {
                    label: "Hours",
                    value: "Open 24 hours — 7 days a week, 365 days a year",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                    ),
                  },
                  {
                    label: "Service Area",
                    value: "Merced, CA and surrounding areas",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" /><circle cx="12" cy="10" r="3" />
                      </svg>
                    ),
                  },
                  {
                    label: "Address",
                    value: "602 Elise Ct, Merced, CA 95340",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                    ),
                  },
                  {
                    label: "Facebook",
                    value: "facebook.com/justintimemerced",
                    href: "https://www.facebook.com/justintimemerced",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                      </svg>
                    ),
                  },
                ].map(({ label, value, icon, href }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      gap: "14px",
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        color: "oklch(0.60 0.14 50)",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <dt
                        style={{
                          fontFamily: "var(--font-libre-franklin), sans-serif",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: "oklch(0.54 0.020 237)",
                          marginBottom: "3px",
                        }}
                      >
                        {label}
                      </dt>
                      <dd
                        style={{
                          fontFamily: "var(--font-libre-franklin), sans-serif",
                          fontSize: "0.9rem",
                          color: "oklch(0.26 0.025 237)",
                          margin: 0,
                        }}
                      >
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "inherit",
                              textDecoration: "none",
                              transition: "color 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLElement).style.color =
                                "oklch(0.60 0.14 50)";
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLElement).style.color =
                                "oklch(0.26 0.025 237)";
                            }}
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
