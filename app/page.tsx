import Image from "next/image";
import NavBar from "./components/NavBar";

const photos = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/aRMccR3JvQFaaLUwQGC7rg/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/fKbt1POQ4QpOVhX4Gl8b5g/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/eRECgEymujrWULPqTISQaA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/7uibs3-1gursfB6i7YZJuw/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/gQ5FwKK1uTgnbujhQ-Qx8g/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/oYyevmtbRtAhU51SCxSnxg/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/G3kfaglWP2pTZJCjAGj5AA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/83j4AV6i-4XJRoZCcfOyWg/l.jpg",
];

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "House Cleaning",
    desc: "Thorough residential cleaning by trained employees who consistently deliver spotless results every visit.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 8v4M12 16h.01" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Deep Cleaning",
    desc: "Full-home intensive top-to-bottom service for homes that need a comprehensive, detailed clean.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Recurring Maid Services",
    desc: "Weekly, biweekly, or monthly cleaning schedules — consistent quality you can count on every time.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <path d="M5 12H3l9-9 9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Move-In / Move-Out",
    desc: "Make your new home shine before you arrive, or leave your old one spotless. We handle real estate transitions.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <rect x="2" y="7" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Commercial Cleaning",
    desc: "Professional commercial deep cleaning and move-in/move-out services for offices and businesses throughout Fresno County.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="26" height="26">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "AirBnB & Short-Term Rental",
    desc: "Fast turnaround cleaning for short-term rentals and vacation properties. Your guests arrive to a perfect home.",
  },
];

const testimonials = [
  {
    story:
      "Power Pros is the best cleaning company I have ever used. Everything shines and smells amazing after they clean. The staff are professional, friendly, and truly care about what the customer wants.",
    context: "Residential Cleaning",
  },
  {
    story:
      "The crew was absolutely amazing — professional and went above and beyond to ensure our satisfaction. I've already referred them to all of my family and friends.",
    context: "Deep Cleaning Service",
  },
];

const differentiators = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Trained Employees",
    desc: "Not a franchise—all employees are professionally trained by Power Pros for consistent quality on every job.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9 12 11 14 15 10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "BBB A+ Accredited",
    desc: "Accredited with the Better Business Bureau since 2022 — a verified mark of professional integrity and reliability.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="2" y1="12" x2="22" y2="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Fresno County Coverage",
    desc: "Serving all of Fresno County — from the city to rural areas in Squaw Valley and beyond.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Responds to Every Review",
    desc: "Jim Avila personally responds to every Google and Yelp review — because the relationship doesn't end after the clean.",
  },
];

export default function Page() {
  return (
    <>
      <NavBar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        id="hero"
        style={{
          minHeight: "100dvh",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          background: "oklch(0.99 0.003 220)",
          overflow: "hidden",
        }}
      >
        {/* Left: Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(96px, 14vw, 128px) 24px 64px clamp(24px, 8vw, 80px)",
          }}
        >
          {/* BBB Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "oklch(0.70 0.14 78 / 0.12)",
              border: "1px solid oklch(0.70 0.14 78 / 0.35)",
              borderRadius: "4px",
              padding: "8px 16px",
              marginBottom: "32px",
              width: "fit-content",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="oklch(0.60 0.14 78)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "oklch(0.50 0.14 78)",
              }}
            >
              BBB A+ Accredited · Since 2022
            </span>
          </div>

          <h1
            style={{
              fontFamily: '"Raleway", sans-serif',
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "oklch(0.18 0.055 237)",
              margin: "0 0 22px",
            }}
          >
            Everything
            <br />
            <span style={{ color: "oklch(0.52 0.18 228)" }}>Shines.</span>
          </h1>

          <p
            style={{
              fontFamily: '"Jost", sans-serif',
              fontSize: "1.08rem",
              fontWeight: 400,
              lineHeight: 1.7,
              color: "oklch(0.38 0.040 237)",
              margin: "0 0 36px",
              maxWidth: "460px",
            }}
          >
            Fresno&apos;s certified professional cleaning service. Founded by Jim
            Avila in 2021, staffed by trained employees who treat your home like
            their own. Residential and commercial cleaning across all of Fresno
            County.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "48px" }}>
            <a
              href="tel:5598033209"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "oklch(0.52 0.18 228)",
                color: "oklch(0.99 0.002 220)",
                padding: "14px 28px",
                borderRadius: "4px",
                fontFamily: '"Jost", sans-serif',
                fontSize: "1rem",
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.28-1.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (559) 803-3209
            </a>
            <a
              href="https://www.facebook.com/p/Power-pros-Cleaning-Service-100071170362848/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "transparent",
                color: "oklch(0.28 0.050 237)",
                padding: "14px 28px",
                borderRadius: "4px",
                border: "1px solid oklch(0.82 0.015 222)",
                fontFamily: '"Jost", sans-serif',
                fontSize: "1rem",
                fontWeight: 500,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              Follow Us
            </a>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              paddingTop: "24px",
              borderTop: "1px solid oklch(0.88 0.010 222)",
            }}
          >
            {[
              { v: "4.0★", l: "Google Reviews" },
              { v: "A+", l: "BBB Rating" },
              { v: "2021", l: "Founded" },
              { v: "100%", l: "Owner-Responded Reviews" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  style={{
                    fontFamily: '"Raleway", sans-serif',
                    fontSize: "1.4rem",
                    fontWeight: 800,
                    color: "oklch(0.52 0.18 228)",
                    lineHeight: 1.1,
                  }}
                >
                  {s.v}
                </div>
                <div
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    color: "oklch(0.55 0.030 237)",
                    textTransform: "uppercase",
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Photo strip */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: "repeat(4, 1fr)",
            height: "100dvh",
            position: "sticky",
            top: 0,
          }}
        >
          {photos.slice(0, 4).map((src, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Image
                src={src}
                alt={`Power Pros Cleaning Service - professional cleaning photo ${i + 1}`}
                fill
                priority={i === 0}
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── DIFFERENTIATORS ───────────────────────────────────── */}
      <section
        style={{
          background: "oklch(0.22 0.055 237)",
          padding: "clamp(56px, 8vw, 80px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "40px 48px",
            }}
          >
            {differentiators.map((d, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "oklch(0.52 0.18 228 / 0.2)",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "oklch(0.65 0.18 228)",
                    flexShrink: 0,
                  }}
                >
                  {d.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: '"Raleway", sans-serif',
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "oklch(0.96 0.005 220)",
                      margin: "0 0 6px",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {d.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontSize: "0.88rem",
                      lineHeight: 1.65,
                      color: "oklch(0.72 0.025 230)",
                      margin: 0,
                    }}
                  >
                    {d.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────── */}
      <section
        id="services"
        style={{
          background: "oklch(0.99 0.003 220)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "52px" }}>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.52 0.18 228)",
                margin: "0 0 12px",
              }}
            >
              What We Offer
            </p>
            <h2
              style={{
                fontFamily: '"Raleway", sans-serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "oklch(0.18 0.055 237)",
                margin: 0,
              }}
            >
              Every Clean.{" "}
              <span style={{ color: "oklch(0.52 0.18 228)" }}>
                Done Right.
              </span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {services.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "oklch(0.96 0.006 220)",
                  padding: "32px",
                  borderRadius: "6px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ color: "oklch(0.52 0.18 228)" }}>{s.icon}</div>
                <h3
                  style={{
                    fontFamily: '"Raleway", sans-serif',
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "oklch(0.20 0.052 237)",
                    margin: 0,
                    letterSpacing: "0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    color: "oklch(0.42 0.038 237)",
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ────────────────────────────────────── */}
      <section
        id="photos"
        style={{
          background: "oklch(0.96 0.006 220)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "40px" }}>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.52 0.18 228)",
                margin: "0 0 12px",
              }}
            >
              Our Work
            </p>
            <h2
              style={{
                fontFamily: '"Raleway", sans-serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: "oklch(0.18 0.055 237)",
                margin: 0,
              }}
            >
              See the Difference.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "auto auto",
              gap: "6px",
            }}
          >
            {photos.map((src, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "1",
                  overflow: "hidden",
                  borderRadius: "4px",
                  gridColumn: i === 0 ? "1 / 3" : i === 4 ? "3 / 5" : "auto",
                  gridRow: i === 0 ? "1 / 2" : i === 4 ? "2 / 3" : "auto",
                }}
              >
                <Image
                  src={src}
                  alt={`Power Pros Cleaning - professional cleaning result ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section
        id="testimonials"
        style={{
          background: "oklch(0.99 0.003 220)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "52px" }}>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.52 0.18 228)",
                margin: "0 0 12px",
              }}
            >
              What Customers Say
            </p>
            <h2
              style={{
                fontFamily: '"Raleway", sans-serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: "oklch(0.18 0.055 237)",
                margin: 0,
              }}
            >
              They&apos;ll Tell Their Friends.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "24px",
              marginBottom: "40px",
            }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{
                  background: "oklch(0.96 0.006 220)",
                  padding: "40px",
                  borderRadius: "6px",
                }}
              >
                <div style={{ display: "flex", gap: "4px", marginBottom: "22px" }}>
                  {[...Array(4)].map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="oklch(0.52 0.18 228)" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "1.02rem",
                    fontStyle: "italic",
                    lineHeight: 1.72,
                    color: "oklch(0.28 0.045 237)",
                    margin: "0 0 22px",
                  }}
                >
                  &ldquo;{t.story}&rdquo;
                </p>
                <div
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "oklch(0.52 0.18 228)",
                  }}
                >
                  — Verified Review · {t.context}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section
        id="about"
        style={{
          background: "oklch(0.22 0.055 237)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.65 0.18 228)",
                margin: "0 0 16px",
              }}
            >
              About Power Pros
            </p>
            <h2
              style={{
                fontFamily: '"Raleway", sans-serif',
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "oklch(0.96 0.005 220)",
                margin: "0 0 24px",
              }}
            >
              Built on{" "}
              <span style={{ color: "oklch(0.65 0.18 228)" }}>Standards.</span>
              <br />
              Not Just Speed.
            </h2>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "oklch(0.72 0.025 230)",
                margin: "0 0 20px",
              }}
            >
              Jim Avila founded Power Pros Cleaning Service in 2021 with one
              goal: professional-quality cleaning that homeowners could actually
              depend on. Not a franchise, not a gig-worker platform — a real
              company with trained employees and a name Jim puts behind every
              job.
            </p>
            <p
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "oklch(0.72 0.025 230)",
                margin: "0 0 32px",
              }}
            >
              Power Pros earned BBB A+ accreditation in 2022 and serves Fresno
              County — from city neighborhoods to rural communities. Jim
              personally responds to every review because he believes the
              relationship with a customer doesn&apos;t end when the job does.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {[
                { label: "Founded", value: "2021" },
                { label: "BBB Rating", value: "A+" },
                { label: "Coverage", value: "Fresno County" },
                { label: "Hours", value: "Mon-Fri 8am-5pm" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: "oklch(0.28 0.050 237)",
                    padding: "16px 18px",
                    borderRadius: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "oklch(0.65 0.18 228)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: '"Raleway", sans-serif',
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "oklch(0.93 0.006 220)",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
            }}
          >
            {photos.slice(4, 8).map((src, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  overflow: "hidden",
                  borderRadius: "4px",
                }}
              >
                <Image
                  src={src}
                  alt={`Power Pros professional cleaning ${i + 5}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────── */}
      <section
        id="contact"
        style={{
          background: "oklch(0.99 0.003 220)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "64px",
              alignItems: "start",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: '"Jost", sans-serif',
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "oklch(0.52 0.18 228)",
                  margin: "0 0 16px",
                }}
              >
                Get In Touch
              </p>
              <h2
                style={{
                  fontFamily: '"Raleway", sans-serif',
                  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  color: "oklch(0.18 0.055 237)",
                  margin: "0 0 32px",
                  lineHeight: 1.1,
                }}
              >
                Ready for a{" "}
                <span style={{ color: "oklch(0.52 0.18 228)" }}>
                  Spotless
                </span>{" "}
                Home?
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <a
                  href="tel:5598033209"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.52 0.18 228 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.52 0.18 228)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.28-1.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.55 0.030 237)", marginBottom: "2px" }}>Call Us</div>
                    <div style={{ fontFamily: '"Raleway", sans-serif', fontSize: "1.25rem", fontWeight: 700, color: "oklch(0.18 0.055 237)" }}>(559) 803-3209</div>
                  </div>
                </a>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.52 0.18 228 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.52 0.18 228)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.55 0.030 237)", marginBottom: "2px" }}>Based In</div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.95rem", color: "oklch(0.30 0.042 237)", lineHeight: 1.5 }}>
                      1330 E Terrace Ave<br />Fresno, CA 93704
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.52 0.18 228 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.52 0.18 228)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.55 0.030 237)", marginBottom: "2px" }}>Hours</div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.95rem", color: "oklch(0.30 0.042 237)", lineHeight: 1.5 }}>
                      Monday–Friday: 8:00 am – 5:00 pm<br />
                      Saturday–Sunday: Closed
                    </div>
                  </div>
                </div>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/p/Power-pros-Cleaning-Service-100071170362848/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.52 0.18 228 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.52 0.18 228)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.55 0.030 237)", marginBottom: "2px" }}>Facebook</div>
                    <div style={{ fontFamily: '"Jost", sans-serif', fontSize: "0.95rem", color: "oklch(0.52 0.18 228)" }}>
                      Power Pros Cleaning Service
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* BBB Callout */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div
                style={{
                  background: "oklch(0.96 0.006 220)",
                  padding: "40px",
                  borderRadius: "6px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "oklch(0.70 0.14 78 / 0.12)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                    color: "oklch(0.60 0.14 78)",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <div
                  style={{
                    fontFamily: '"Raleway", sans-serif',
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "oklch(0.50 0.14 78)",
                    letterSpacing: "-0.02em",
                    marginBottom: "6px",
                  }}
                >
                  A+
                </div>
                <div
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "oklch(0.40 0.040 237)",
                    marginBottom: "12px",
                  }}
                >
                  BBB Accredited Business
                </div>
                <p
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    color: "oklch(0.48 0.035 237)",
                    margin: 0,
                  }}
                >
                  Power Pros Cleaning Service has been BBB Accredited since
                  2022 — verified for professional integrity, transparent
                  business practices, and commitment to customer resolution.
                </p>
              </div>

              <a
                href="tel:5598033209"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  background: "oklch(0.52 0.18 228)",
                  color: "oklch(0.99 0.002 220)",
                  padding: "18px 28px",
                  borderRadius: "6px",
                  fontFamily: '"Raleway", sans-serif',
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  cursor: "pointer",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.28-1.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call (559) 803-3209
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer
        style={{
          background: "oklch(0.18 0.055 237)",
          padding: "48px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Raleway", sans-serif',
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "oklch(0.94 0.005 220)",
                marginBottom: "4px",
              }}
            >
              Power Pros Cleaning Service
            </div>
            <div
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.8rem",
                color: "oklch(0.55 0.025 230)",
              }}
            >
              BBB A+ Accredited · Fresno County, CA
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              alignItems: "center",
            }}
          >
            <a
              href="tel:5598033209"
              style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: "0.875rem",
                color: "oklch(0.72 0.025 230)",
                textDecoration: "none",
              }}
            >
              (559) 803-3209
            </a>
            <a
              href="https://www.facebook.com/p/Power-pros-Cleaning-Service-100071170362848/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Power Pros Cleaning Service on Facebook"
              style={{ color: "oklch(0.60 0.025 230)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
        <div
          style={{
            maxWidth: "1200px",
            margin: "20px auto 0",
            paddingTop: "20px",
            borderTop: "1px solid oklch(0.30 0.048 237 / 0.5)",
            fontFamily: '"Jost", sans-serif',
            fontSize: "0.75rem",
            color: "oklch(0.42 0.020 230)",
          }}
        >
          © {new Date().getFullYear()} Power Pros Cleaning Service. All rights reserved. · Serving Fresno County, CA
        </div>
      </footer>
    </>
  );
}
