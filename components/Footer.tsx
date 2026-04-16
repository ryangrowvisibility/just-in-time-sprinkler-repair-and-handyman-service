"use client";
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: "oklch(0.13 0.025 237)",
        color: "oklch(0.68 0.014 237)",
        padding: "48px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Top: brand + links */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <a
              href="/"
              aria-label="Just-in-Time Sprinkler Repair — Home"
              style={{
                fontFamily: "var(--font-changa), sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "white",
                textDecoration: "none",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Just-in-Time
              <span style={{ color: "oklch(0.60 0.14 50)" }}> Sprinkler</span>
            </a>
            <p
              style={{
                fontFamily: "var(--font-libre-franklin), sans-serif",
                fontSize: "0.83rem",
                color: "oklch(0.54 0.020 237)",
              }}
            >
              Merced, CA · (209) 446-3848
            </p>
          </div>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {[
              { label: "Services", href: "#services" },
              { label: "Process", href: "#process" },
              { label: "Reviews", href: "#reviews" },
              { label: "Contact", href: "#contact" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                style={{
                  fontFamily: "var(--font-libre-franklin), sans-serif",
                  fontSize: "0.875rem",
                  color: "oklch(0.60 0.025 237)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.60 0.025 237)";
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "oklch(0.26 0.020 237)",
          }}
        />

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "0.78rem",
              color: "oklch(0.44 0.020 237)",
            }}
          >
            &copy; {currentYear} Just-in-Time Sprinkler Repair and Handyman Service. Merced, CA.
          </p>

          {/* Social: Facebook */}
          <a
            href="https://www.facebook.com/justintimemerced"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Just-in-Time Sprinkler on Facebook"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "oklch(0.54 0.020 237)",
              textDecoration: "none",
              fontFamily: "var(--font-libre-franklin), sans-serif",
              fontSize: "0.83rem",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "white";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "oklch(0.54 0.020 237)";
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
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
