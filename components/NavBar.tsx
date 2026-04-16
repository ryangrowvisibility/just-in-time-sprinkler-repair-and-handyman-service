"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      role="banner"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.3s, box-shadow 0.3s",
        backgroundColor: scrolled
          ? "oklch(0.97 0.008 80 / 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        boxShadow: scrolled
          ? "0 1px 0 oklch(0.86 0.012 80)"
          : "none",
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          aria-label="Just-in-Time Sprinkler Repair — Home"
          style={{
            fontFamily: "var(--font-changa), sans-serif",
            fontWeight: 700,
            fontSize: "1.1rem",
            color: "oklch(0.20 0.025 237)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          Just-in-Time
          <span style={{ color: "oklch(0.60 0.14 50)" }}> Sprinkler</span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <nav
            aria-label="Site sections"
            style={{ display: "flex", gap: "24px" }}
            className="hidden sm:flex"
          >
            {["Services", "Process", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "oklch(0.44 0.020 237)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "oklch(0.20 0.025 237)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color =
                    "oklch(0.44 0.020 237)")
                }
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="tel:+12094463848"
            aria-label="Call (209) 446-3848"
            style={{
              fontFamily: "var(--font-changa), sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
              backgroundColor: "oklch(0.60 0.14 50)",
              color: "white",
              padding: "8px 18px",
              borderRadius: "4px",
              textDecoration: "none",
              transition: "background-color 0.2s, transform 0.16s",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.backgroundColor = "oklch(0.54 0.14 50)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.backgroundColor = "oklch(0.60 0.14 50)";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(0.97)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            <svg
              width="14"
              height="14"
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
            (209) 446-3848
          </a>
        </div>
      </nav>
    </header>
  );
}
