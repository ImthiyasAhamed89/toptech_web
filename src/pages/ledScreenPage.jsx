import React from "react";
import { LED_SCREEN_PAGES } from "../data/TopTechData";
import "../styles/ledScreen.css";

export default function LedScreenPage({
  slug,
  onSelectPage,
  onBackHome,
  onNavigate,
}) {
  const pages = Array.isArray(LED_SCREEN_PAGES) ? LED_SCREEN_PAGES : [];
  const activePage = pages.find((p) => p.slug === slug) || pages[0];

  if (!activePage) return null;

  const handleBack = (target = "#top", selectedService = "") => {
    if (typeof onBackHome === "function") {
      onBackHome(target, selectedService);
    } else if (typeof onNavigate === "function") {
      onNavigate(target, selectedService);
    } else if (typeof window !== "undefined") {
      window.location.hash = target;
    }
  };

  return (
    <main className="tt-led-page">
      <div className="tt-container">
        <div className="tt-led-topbar">
          <button
            type="button"
            className="tt-btn tt-btn-ghost tt-btn-sm"
            onClick={() => handleBack("#top")}
          >
            ← Back to Home
          </button>

          <div className="tt-led-tabs">
            {pages.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`tt-led-tab${
                  item.slug === activePage.slug ? " is-active" : ""
                }`}
                onClick={() => onSelectPage?.(item.slug)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <article className="tt-led-card">
          <div className="tt-led-hero-grid">
            <div className="tt-led-hero-copy">
              <span className="tt-eyebrow">{activePage.tag}</span>
              <h1>{activePage.title}</h1>
              {activePage.subtitle && (
                <p className="tt-led-subtitle">{activePage.subtitle}</p>
              )}
              {activePage.summary && (
                <p className="tt-led-summary">{activePage.summary}</p>
              )}
              {activePage.description && (
                <p className="tt-led-description">{activePage.description}</p>
              )}

              <ul className="tt-led-highlights">
                {activePage.highlights.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>

            {activePage.heroImage && (
              <div className="tt-led-hero-media">
                <img
                  src={activePage.heroImage}
                  alt={activePage.title}
                  className="tt-led-hero-img"
                />
              </div>
            )}
          </div>

          {Array.isArray(activePage.referenceImages) &&
            activePage.referenceImages.length > 0 && (
              <section className="tt-led-ref-section">
                <h2 className="tt-led-sec-title">REFERENCE INSTALLATIONS</h2>
                <div className="tt-led-ref-grid">
                  {activePage.referenceImages.map((ref, idx) => (
                    <figure key={idx} className="tt-led-ref-card">
                      <img
                        src={ref.src}
                        alt={ref.caption || activePage.title}
                      />
                      {ref.caption && <figcaption>{ref.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}

          {Array.isArray(activePage.specs) && activePage.specs.length > 0 && (
            <section className="tt-led-specs-section">
              <h2 className="tt-led-sec-title">KEY TECHNICAL SPECIFICATIONS</h2>

              <div className="tt-led-specs-table-wrapper">
                <table className="tt-led-specs-table">
                  <thead>
                    <tr>
                      <th>SPECIFICATION</th>
                      <th>VALUE</th>
                    </tr>
                  </thead>

                  <tbody>
                    {activePage.specs.map((spec, index) => (
                      <tr key={spec.label || index}>
                        <td>{spec.label}</td>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <div className="tt-led-cta">
            <button
              type="button"
              className="tt-btn tt-btn-primary"
              onClick={() =>
                handleBack("#contact", activePage?.title || "LED Screen")
              }
            >
              Request LED Screen Quote
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
