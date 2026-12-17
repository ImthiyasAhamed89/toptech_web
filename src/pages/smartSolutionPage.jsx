import React from "react";
import {
  SMART_SOLUTION_PAGES,
  SMART_INFRASTRUCTURE_DETAIL,
  SMART_SOLUTION_FULL_PAGES,
} from "../data/TopTechData";
import "../styles/smartSolution.css";

export default function SmartSolutionPage({
  slug,
  onSelectPage,
  onBackHome,
  onNavigate,
}) {
  const pages = Array.isArray(SMART_SOLUTION_PAGES) ? SMART_SOLUTION_PAGES : [];
  const SLUG_ALIASES = {
    "smart-street-lighting": "smart-lighting",
    "smart-lighting": "smart-lighting",
  };
  const normalizedSlug = SLUG_ALIASES[slug] || slug;
  const handleSelect = (nextSlug) => {
    if (typeof onSelectPage === "function") {
      onSelectPage(nextSlug);
    } else if (typeof onNavigate === "function") {
      onNavigate(nextSlug);
    }
  };

  const smartCityGroup = pages.find((item) => item.slug === "smart-city");
  const smartCityChildren = Array.isArray(smartCityGroup?.children)
    ? smartCityGroup.children
    : [];

  const smartCitySubTabs = smartCityGroup
    ? [
        {
          slug: smartCityGroup.slug || "smart-city",
          title: smartCityGroup.title || "Smart City",
        },
        ...smartCityChildren,
      ]
    : [];

  const otherTopTabs = pages.filter(
    (item) => item.slug !== "smart-city" && !item.isGroupOnly,
  );
  const topTabs = [
    ...(smartCityGroup
      ? [{ slug: "smart-city", title: smartCityGroup.title || "Smart City" }]
      : []),
    ...otherTopTabs,
  ];

  let parentPage = null;
  let activePage = null;

  for (const item of pages) {
    if (item.slug === normalizedSlug) {
      parentPage = item;
      activePage = item;
      break;
    }
    if (Array.isArray(item.children)) {
      const childMatch = item.children.find((c) => c.slug === normalizedSlug);
      if (childMatch) {
        parentPage = item;
        activePage = childMatch;
        break;
      }
    }
  }

  if (!activePage) {
    parentPage = smartCityGroup || topTabs[0] || pages[0];
    activePage = smartCityGroup || topTabs[0] || pages[0];
  }

  const currentSlug =
    activePage?.slug || normalizedSlug || slug || "smart-city";
  const isSmartCitySection =
    currentSlug === "smart-city" ||
    smartCityChildren.some((c) => c.slug === currentSlug);
  const isSmartInfra = currentSlug === "smart-infrastructure";
  const shm = SMART_INFRASTRUCTURE_DETAIL || {};

  const detail =
    SMART_SOLUTION_FULL_PAGES?.[currentSlug] ||
    SMART_SOLUTION_FULL_PAGES?.[parentPage?.slug] ||
    SMART_SOLUTION_FULL_PAGES?.["smart-city"] ||
    SMART_SOLUTION_FULL_PAGES?.["smart-parking"] ||
    {};
  const selectedServiceName = isSmartInfra
    ? shm.heading || "Smart Infrastructure"
    : activePage?.title || detail.heading || "Smart City";
  const handleBack = (target = "#top", selectedService = "") => {
    const serviceToPass = selectedService || selectedServiceName;
    if (typeof onBackHome === "function") {
      onBackHome(target, serviceToPass);
    } else if (typeof onNavigate === "function") {
      onNavigate(target, serviceToPass);
    } else if (typeof window !== "undefined") {
      window.location.hash = target;
    }
  };
  const introGallery =
    Array.isArray(detail.introImages) && detail.introImages.length > 0
      ? detail.introImages
      : detail.introImage
        ? [detail.introImage]
        : [];

  return (
    <main className="tt-subpage">
      <div className="tt-container">
        <div className="tt-subpage-top">
          <button
            type="button"
            className="tt-btn tt-btn-ghost tt-btn-sm"
            onClick={() => handleBack("#top")}
          >
            ← Back to Home
          </button>

          <div className="tt-subpage-tabs">
            {topTabs.map((item) => {
              const isTabActive =
                item.slug === currentSlug ||
                (item.slug === "smart-city" && isSmartCitySection);

              return (
                <button
                  key={item.slug}
                  type="button"
                  className={`tt-subpage-tab${isTabActive ? " is-active" : ""}`}
                  onClick={() => handleSelect(item.slug)}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        {isSmartCitySection && smartCitySubTabs.length > 0 && (
          <div className="tt-subpage-subtabs">
            {smartCitySubTabs.map((tab) => (
              <button
                key={tab.slug}
                type="button"
                className={`tt-subpage-subtab${
                  tab.slug === currentSlug ? " is-active" : ""
                }`}
                onClick={() => handleSelect(tab.slug)}
              >
                {tab.title}
              </button>
            ))}
          </div>
        )}

        {isSmartInfra ? (
          <article className="tt-subpage-card tt-shm-page">
            <header className="tt-shm-hero">
              <h1 className="tt-shm-center-title">
                {shm.heading || "Smart Infrastructure"}
              </h1>
              <figure className="tt-shm-hero-figure">
                {shm.heroImage && (
                  <img
                    src={shm.heroImage}
                    alt={shm.heading || "Smart Infrastructure"}
                    className="tt-shm-hero-img"
                  />
                )}
                {shm.heroCaption && (
                  <figcaption className="tt-shm-hero-caption">
                    {shm.heroCaption}
                  </figcaption>
                )}
              </figure>
            </header>

            <section className="tt-shm-split">
              <div className="tt-shm-split-text">
                {shm.introEyebrow && (
                  <span className="tt-eyebrow">{shm.introEyebrow}</span>
                )}
                {shm.introTitle && <h2>{shm.introTitle}</h2>}
                {shm.introLead && <p>{shm.introLead}</p>}
                {Array.isArray(shm.introIndustries) && (
                  <ul className="tt-shm-industry-grid">
                    {shm.introIndustries.map((ind) => (
                      <li key={ind}>- {ind}</li>
                    ))}
                  </ul>
                )}
              </div>
              {shm.introImage && (
                <div className="tt-shm-split-media">
                  <img
                    src={shm.introImage}
                    alt={shm.introTitle || "Structural Health Monitoring"}
                    className="tt-shm-side-img"
                  />
                </div>
              )}
            </section>

            {Array.isArray(shm.benefits) && shm.benefits.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">
                  {shm.benefitsHeading || "POWERFUL BENEFITS OF REAL TIME SHM"}
                </h2>
                <div className="tt-shm-benefits-grid">
                  {shm.benefits.map((group) => (
                    <div key={group.title} className="tt-shm-benefit-card">
                      <h3>{group.title}</h3>
                      <ul>
                        {(Array.isArray(group.points) ? group.points : []).map(
                          (pt) => (
                            <li key={pt}>{pt}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="tt-shm-split tt-shm-digitex">
              <div className="tt-shm-split-text">
                {(Array.isArray(shm.digitexParagraphs)
                  ? shm.digitexParagraphs
                  : []
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              {shm.digitexImage && (
                <div className="tt-shm-split-media">
                  <img
                    src={shm.digitexImage}
                    alt="DIGITEX Structural Health Monitoring"
                    className="tt-shm-side-img"
                  />
                </div>
              )}
            </section>

            {Array.isArray(shm.applications) && shm.applications.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">
                  {shm.applicationsHeading || "APPLICATIONS"}
                </h2>
                <div className="tt-shm-apps-grid">
                  {shm.applications.map((app) => (
                    <div key={app.title} className="tt-shm-app-card">
                      <div className="tt-shm-app-img-wrap">
                        {app.image && <img src={app.image} alt={app.title} />}
                      </div>
                      <p className="tt-shm-app-label">{app.title}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="tt-shm-city-monitoring">
              <h2 className="tt-shm-section-title">
                {shm.cityMonitoringHeading || "Smart City Monitoring"}
              </h2>
              {shm.cityMonitoringImage && (
                <div className="tt-shm-center-img-wrap">
                  <img
                    src={shm.cityMonitoringImage}
                    alt={shm.cityMonitoringHeading || "Smart City Monitoring"}
                    className="tt-shm-center-img"
                  />
                </div>
              )}
              {shm.sensorsText && (
                <p className="tt-shm-sensors-text">
                  <strong>{shm.sensorsLabel || "Sensors:"}</strong>{" "}
                  {shm.sensorsText}
                </p>
              )}
            </section>

            <div className="tt-subpage-cta">
              <button
                type="button"
                className="tt-btn tt-btn-primary"
                onClick={() => handleBack("#contact", selectedServiceName)}
              >
                Request Consultation
              </button>
              <button
                type="button"
                className="tt-btn tt-btn-ghost"
                onClick={() => handleBack("#top")}
              >
                Return to Overview
              </button>
            </div>
          </article>
        ) : (
          <article className="tt-subpage-card tt-shm-page">
            <header className="tt-shm-hero">
              <h1 className="tt-shm-center-title">
                {detail.heading || activePage.title}
              </h1>
              <figure className="tt-shm-hero-figure">
                {detail.heroImage && (
                  <img
                    src={detail.heroImage}
                    alt={detail.heading || activePage.title}
                    className="tt-shm-hero-img"
                  />
                )}
                {detail.heroCaption && (
                  <figcaption className="tt-shm-hero-caption">
                    {detail.heroCaption}
                  </figcaption>
                )}
              </figure>
            </header>

            <section className="tt-shm-split">
              <div className="tt-shm-split-text">
                {detail.introEyebrow && (
                  <span className="tt-eyebrow">{detail.introEyebrow}</span>
                )}
                {detail.introTitle && <h2>{detail.introTitle}</h2>}
                {detail.introLead && <p>{detail.introLead}</p>}
                {Array.isArray(detail.introBullets) && (
                  <ul className="tt-shm-industry-grid">
                    {detail.introBullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                )}
              </div>

              {introGallery.length > 0 && (
                <div
                  className={`tt-shm-split-media${
                    introGallery.length > 1 ? " tt-shm-split-media--dual" : ""
                  }`}
                >
                  {introGallery.map((imgSrc, idx) => (
                    <img
                      key={`${imgSrc}-${idx}`}
                      src={imgSrc}
                      alt={`${detail.introTitle || activePage.title} ${idx + 1}`}
                      className="tt-shm-side-img"
                    />
                  ))}
                </div>
              )}
            </section>

            {Array.isArray(detail.pillars) && detail.pillars.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">
                  {detail.pillarsHeading}
                </h2>
                <div className="tt-shm-benefits-grid">
                  {detail.pillars.map((pillar) => (
                    <div key={pillar.title} className="tt-shm-benefit-card">
                      <h3>{pillar.title}</h3>
                      <ul>
                        {(Array.isArray(pillar.points)
                          ? pillar.points
                          : []
                        ).map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {Array.isArray(detail.modules) && detail.modules.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">
                  {detail.modulesHeading}
                </h2>
                <div className="tt-shm-apps-grid">
                  {detail.modules.map((mod) => (
                    <div key={mod.title} className="tt-shm-app-card">
                      <div className="tt-shm-app-img-wrap">
                        {mod.image && <img src={mod.image} alt={mod.title} />}
                      </div>
                      <p className="tt-shm-app-label">{mod.title}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="tt-shm-city-monitoring">
              <h2 className="tt-shm-section-title">{detail.centerHeading}</h2>
              {detail.centerImage && (
                <div className="tt-shm-center-img-wrap">
                  <img
                    src={detail.centerImage}
                    alt={detail.centerHeading || activePage.title}
                    className="tt-shm-center-img"
                  />
                </div>
              )}
              {detail.centerNoteText && (
                <p className="tt-shm-sensors-text">
                  <strong>{detail.centerNoteLabel || "Overview:"}</strong>{" "}
                  {detail.centerNoteText}
                </p>
              )}
            </section>

            <div className="tt-subpage-cta">
              <button
                type="button"
                className="tt-btn tt-btn-primary"
                onClick={() => handleBack("#contact", selectedServiceName)}
              >
                Request Consultation
              </button>
              <button
                type="button"
                className="tt-btn tt-btn-ghost"
                onClick={() => handleBack("#top")}
              >
                Return to Overview
              </button>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
