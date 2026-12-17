import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  BRAND,
  SLIDESHOW_DATA,
  SERVICES_DATA,
  lifecycleSteps,
  ABOUT_US_DATA,
  CLIENTS_DATA,
  PARTNERS_DATA,
} from "../data/TopTechData";
import SmartSolutionDropdown from "../components/smartSolutionDropdown";
import SmartSolutionPage from "./smartSolutionPage";
import LedScreenDropdown from "../components/ledScreenDropdown";
import LedScreenPage from "./ledScreenPage";
import "../styles/TopTechLanding.css";
import topTechLogo from "../assets/logos/topTechLogo.jpg";

const SERVICE_LOOKUP = {
  "smart city": "Smart City",
  "smart parking": "Smart Parking",
  "smart monitoring": "Smart Monitoring",
  "smart pole": "Smart Pole",
  "smart waste": "Smart Waste Management",
  "smart waste management": "Smart Waste Management",
  "smart infrastructure": "Smart Infrastructure",
  "smart street lighting": "Smart Street Lighting",
  "smart stadiums": "Smart Stadiums",
  "indoor led screen": "Indoor LED Screen",
  "outdoor led screen": "Outdoor LED Screen",
  "dms display for its": "DMS Display For ITS",
  "dms display": "DMS Display For ITS",
  "led sports display": "LED Sports Display",
  "led sports": "LED Sports Display",
};

function resolveServiceOption(rawValue) {
  if (!rawValue || typeof rawValue !== "string") return "";
  const key = rawValue.trim().toLowerCase();
  if (SERVICE_LOOKUP[key]) return SERVICE_LOOKUP[key];
  if (key.includes("indoor")) return "Indoor LED Screen";
  if (key.includes("outdoor")) return "Outdoor LED Screen";
  if (key.includes("dms")) return "DMS Display For ITS";
  if (key.includes("sports")) return "LED Sports Display";

  return rawValue.trim();
}
export default function TopTechLanding({
  initialSection = null,
  pageType = null,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams();

  const activeSolutionSlug = pageType === "solution" ? slug || null : null;
  const activeLedSlug = pageType === "led" ? slug || "default" : null;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    service: "Smart City",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [shakingCardId, setShakingCardId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const incomingService = location.state?.preselectedService;
    if (!incomingService) return;

    const matchedService = resolveServiceOption(incomingService);
    setSubmitted(false);
    setSubmitError("");
    setFormData((prev) => ({
      ...prev,
      service: matchedService,
    }));
  }, [location.state]);

  useEffect(() => {
    const brandName = BRAND?.name || "TOP.TECH";
    if (activeSolutionSlug) {
      const readable = activeSolutionSlug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      document.title = `${brandName} | ${readable}`;
    } else if (activeLedSlug) {
      document.title = `${brandName} | LED Screen Solutions`;
    } else if (initialSection === "services") {
      document.title = `${brandName} | Services`;
    } else if (initialSection === "why-us") {
      document.title = `${brandName} | About Us`;
    } else if (initialSection === "contact") {
      document.title = `${brandName} | Contact Us`;
    } else {
      document.title = `${brandName} | Smart City & Smart Facility Solutions`;
    }
  }, [activeSolutionSlug, activeLedSlug, initialSection]);

  useEffect(() => {
    if (!initialSection || activeSolutionSlug || activeLedSlug) return;
    requestAnimationFrame(() => {
      const target = document.getElementById(initialSection);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  }, [initialSection, activeSolutionSlug, activeLedSlug]);

  useEffect(() => {
    if (
      isPaused ||
      activeSolutionSlug ||
      activeLedSlug ||
      !SLIDESHOW_DATA?.length
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDESHOW_DATA.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, activeSolutionSlug, activeLedSlug]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSelectSolution = (nextSlug) => {
    setMobileMenuOpen(false);
    if (!nextSlug) {
      navigate("/");
      return;
    }
    navigate(`/solutions/${nextSlug}`);
  };

  const handleSelectLed = (nextSlug) => {
    setMobileMenuOpen(false);
    if (!nextSlug) {
      navigate("/led-screen");
      return;
    }
    navigate(`/led-screen/${nextSlug}`);
  };

  const handleBackHome = (targetPathOrHash = "/", selectedService = "") => {
    setMobileMenuOpen(false);

    if (targetPathOrHash === "#services" || targetPathOrHash === "/services") {
      navigate("/services");
      requestAnimationFrame(() => {
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    if (targetPathOrHash === "#why-us" || targetPathOrHash === "/about") {
      navigate("/about");
      requestAnimationFrame(() => {
        document
          .getElementById("why-us")
          ?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    if (targetPathOrHash === "#contact" || targetPathOrHash === "/contact") {
      navigate("/contact", {
        state: selectedService
          ? { preselectedService: selectedService }
          : undefined,
      });
      requestAnimationFrame(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    navigate("/");
    requestAnimationFrame(() => {
      const selector = targetPathOrHash.startsWith("#")
        ? targetPathOrHash
        : "#top";
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };
  const SLIDE_SLUG_MAP = {
    "smart-lighting": "smart-street-lighting",
  };

  const handleSlideCtaClick = (e, rawHref = "") => {
    if (!rawHref) return;

    e.preventDefault();
    setMobileMenuOpen(false);

    // Hash link (#services, #contact, #why-us) -> handleBackHome through smooth scroll + navigate
    if (rawHref === "#contact" || rawHref === "/contact") {
      handleBackHome(rawHref);
      return;
    }

    // Internal path (/solutions/..., /led-screen/..., /services, /contact, etc.)
    const cleanPath = rawHref.startsWith("/") ? rawHref : `/${rawHref}`;
    const segments = cleanPath.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1];

    // Slug mismatch இருந்தா மட்டும் மாத்தும் (உதா: smart-lighting -> smart-street-lighting)
    if (lastSegment && SLIDE_SLUG_MAP[lastSegment]) {
      segments[segments.length - 1] = SLIDE_SLUG_MAP[lastSegment];
      navigate(`/${segments.join("/")}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate(cleanPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePrevSlide = () => {
    if (!SLIDESHOW_DATA?.length) return;
    setActiveSlide((prev) =>
      prev === 0 ? SLIDESHOW_DATA.length - 1 : prev - 1,
    );
  };

  const handleNextSlide = () => {
    if (!SLIDESHOW_DATA?.length) return;
    setActiveSlide((prev) => (prev + 1) % SLIDESHOW_DATA.length);
  };

  const handleCardClick = (id) => {
    setShakingCardId(null);
    requestAnimationFrame(() => {
      setShakingCardId(id);
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mdezzwnd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send inquiry. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err.message || "Something went wrong while sending your inquiry.",
      );
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentSlide = SLIDESHOW_DATA?.[activeSlide] || SLIDESHOW_DATA?.[0];
  const logoSrc = BRAND?.logo || topTechLogo;
  const aboutParagraphs = Array.isArray(ABOUT_US_DATA?.paragraphs)
    ? ABOUT_US_DATA.paragraphs
    : [];

  return (
    <div className="tt-page">
      <header className="tt-header">
        <div className="tt-container tt-nav">
          <a
            href="/"
            className="tt-brand"
            onClick={(e) => {
              e.preventDefault();
              handleBackHome("/");
            }}
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={`${BRAND?.name || "TOP.TECH"} logo`}
                className="tt-brand-logo"
              />
            ) : (
              <span className="tt-brand-mark">TT</span>
            )}
            <span className="tt-brand-text">
              <strong>{BRAND?.name || "TOP.TECH"}</strong>
              <span className="tt-brand-sub">Smart Systems</span>
              <small>{BRAND?.domain || ""}</small>
            </span>
          </a>

          <nav
            className={`tt-nav-links${mobileMenuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleBackHome("/");
              }}
            >
              Home
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                handleBackHome("/services");
              }}
            >
              Services
            </a>
            <SmartSolutionDropdown
              activeSlug={activeSolutionSlug}
              onSelectPage={handleSelectSolution}
              onBackHome={handleBackHome}
            />
            <LedScreenDropdown
              activeSlug={activeLedSlug}
              onSelectPage={handleSelectLed}
              onBackHome={handleBackHome}
            />
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleBackHome("/about");
              }}
            >
              About Us
            </a>
          </nav>

          <div className="tt-nav-actions">
            <a
              href="/contact"
              className="tt-btn tt-btn-sm tt-btn-primary"
              onClick={(e) => {
                e.preventDefault();
                handleBackHome("/contact");
              }}
            >
              Contact Us
            </a>

            <button
              type="button"
              className="tt-mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {activeSolutionSlug ? (
        <SmartSolutionPage
          slug={activeSolutionSlug}
          onSelectPage={handleSelectSolution}
          onBackHome={(target, selectedService) =>
            handleBackHome(target || "/", selectedService)
          }
        />
      ) : activeLedSlug ? (
        <LedScreenPage
          slug={activeLedSlug === "default" ? undefined : activeLedSlug}
          onSelectPage={handleSelectLed}
          onBackHome={(target, selectedService) =>
            handleBackHome(target || "/", selectedService)
          }
        />
      ) : (
        <main className="tt-main-content">
          {currentSlide && (
            <section
              id="top"
              className="tt-hero-slider"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-label="Featured Smart Solutions Slideshow"
            >
              <div className="tt-container tt-slide-content-wrap">
                <div className="tt-slide-glass">
                  <div className="tt-slide-card-bg-layers" aria-hidden="true">
                    {SLIDESHOW_DATA.map((slide, index) => (
                      <div
                        key={`${slide.id || "slide"}-${index}`}
                        className={`tt-slide-card-bg${
                          index === activeSlide ? " is-active" : ""
                        }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                      />
                    ))}
                    <div className="tt-slide-card-overlay" />
                  </div>

                  <div className="tt-slide-glass-inner">
                    <span className="tt-slide-pill">{currentSlide.tag}</span>
                    <h1 className="tt-slide-title">{currentSlide.title}</h1>
                    <p className="tt-slide-sub">{currentSlide.subtitle}</p>

                    <div className="tt-slide-badges">
                      {Array.isArray(currentSlide.highlights) &&
                        currentSlide.highlights.map((item, idx) => (
                          <span
                            key={`${item}-${idx}`}
                            className="tt-slide-badge"
                          >
                            ✓ {item}
                          </span>
                        ))}
                    </div>

                    <div className="tt-slide-actions">
                      <a
                        href={currentSlide.ctaHref || "#services"}
                        className="tt-btn tt-btn-primary"
                        onClick={(e) =>
                          handleSlideCtaClick(
                            e,
                            currentSlide.ctaHref || "#services",
                          )
                        }
                      >
                        {currentSlide.ctaText || "Explore"}
                      </a>
                      <a
                        href="#contact"
                        className="tt-btn tt-btn-slide-ghost"
                        onClick={(e) => handleSlideCtaClick(e, "#contact")}
                      >
                        Request Consultation
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="tt-slide-thumbnails"
                  role="tablist"
                  aria-label="Choose slide"
                >
                  {SLIDESHOW_DATA.map((slide, index) => {
                    const isActive = index === activeSlide;
                    const shortLabel = (slide.tag || "").replace(
                      /^\d+\s*•\s*/,
                      "",
                    );

                    return (
                      <button
                        key={`thumb-${slide.id || index}-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSlide(index)}
                        className={`tt-thumb-btn${isActive ? " is-active" : ""}`}
                      >
                        <span className="tt-thumb-num">0{index + 1}</span>
                        <span className="tt-thumb-label">{shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="tt-arrow-btn tt-arrow-prev"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                ‹
              </button>
              <button
                type="button"
                className="tt-arrow-btn tt-arrow-next"
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                ›
              </button>

              <div className="tt-slide-dots">
                {SLIDESHOW_DATA.map((slide, index) => (
                  <button
                    key={`dot-${slide.id || index}-${index}`}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                    className={`tt-dot-btn${
                      index === activeSlide ? " is-active" : ""
                    }`}
                  />
                ))}
              </div>
            </section>
          )}

          <section id="services" className="tt-section">
            <div className="tt-container">
              <div className="tt-section-head">
                <span className="tt-eyebrow">CORE CAPABILITIES</span>
                <h2>End-to-End Technology Solutions</h2>
                <p>
                  Delivering advanced smart city, smart street lighting,
                  intelligent transportation, and smart infrastructure solutions
                  powered by IoT, automation, and innovative technologies.
                </p>
              </div>

              <div className="tt-services-grid">
                {Array.isArray(SERVICES_DATA) &&
                  SERVICES_DATA.map((service, index) => {
                    const uniqueServiceKey = `${service.id || "service"}-${index}`;
                    const isShaking = shakingCardId === uniqueServiceKey;

                    return (
                      <article
                        key={uniqueServiceKey}
                        id={service.id}
                        onClick={() => handleCardClick(uniqueServiceKey)}
                        onAnimationEnd={() => {
                          if (isShaking) setShakingCardId(null);
                        }}
                        className={`tt-service-card tt-service-card--bg${
                          isShaking ? " tt-shake" : ""
                        }`}
                        style={{
                          backgroundImage: `linear-gradient(180deg, rgba(15, 23, 42, 0.22) 0%, rgba(15, 23, 42, 0.55) 55%, rgba(7, 11, 20, 0.82) 100%), url(${service.image})`,
                        }}
                      >
                        <div className="tt-service-code">{service.code}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <ul className="tt-service-points">
                          {Array.isArray(service.points) &&
                            service.points.map((pt, ptIdx) => (
                              <li key={`${pt}-${ptIdx}`}>• {pt}</li>
                            ))}
                        </ul>
                      </article>
                    );
                  })}
              </div>
            </div>
          </section>

          <section className="lifecycle-section" id="lifecycle">
            <div className="lifecycle-container">
              <div className="lifecycle-header">
                <span className="lifecycle-kicker">END-TO-END EXCELLENCE</span>
                <h2 className="lifecycle-title">
                  Key Advantages &amp; Lifecycle Support
                </h2>
                <p className="lifecycle-subtitle">
                  From initial system engineering and custom R&amp;D to
                  commissioning and a 10-year 24/7 support commitment.
                </p>
              </div>

              <div className="lifecycle-timeline">
                {Array.isArray(lifecycleSteps) &&
                  lifecycleSteps.map((item, index) => (
                    <div
                      className="lifecycle-step"
                      key={`${item.step || "step"}-${index}`}
                    >
                      <div className="lifecycle-marker">
                        <div className="lifecycle-number">{item.step}</div>
                        {index !== lifecycleSteps.length - 1 && (
                          <div className="lifecycle-line" />
                        )}
                      </div>

                      <div className="lifecycle-card">
                        <div className="lifecycle-card-top">
                          <span className="lifecycle-badge">{item.badge}</span>
                          <span className="lifecycle-stage">
                            Phase {item.step}
                          </span>
                        </div>
                        <h3 className="lifecycle-card-title">{item.title}</h3>
                        <p className="lifecycle-card-desc">
                          {item.description}
                        </p>

                        <div className="lifecycle-tags">
                          {Array.isArray(item.highlights) &&
                            item.highlights.map((tag, i) => (
                              <span
                                className="lifecycle-tag"
                                key={`${tag}-${i}`}
                              >
                                {tag}
                              </span>
                            ))}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          {ABOUT_US_DATA && (
            <section
              id="why-us"
              className="tt-section tt-section-alt tt-about-section"
            >
              <div className="tt-container">
                <div className="tt-about-header">
                  <span className="tt-eyebrow">{ABOUT_US_DATA.eyebrow}</span>
                  <h2>{ABOUT_US_DATA.heading}</h2>
                </div>

                <div className="tt-about-feature-grid">
                  <div className="tt-about-story">
                    {aboutParagraphs.slice(0, 5).map((text, idx) => (
                      <p
                        key={`story-top-${idx}`}
                        className="tt-about-paragraph"
                      >
                        {text}
                      </p>
                    ))}
                  </div>

                  {ABOUT_US_DATA.isoImage && (
                    <aside
                      className="tt-about-cert-card"
                      aria-label="ISO Certificates"
                    >
                      <div className="tt-about-cert-badge">
                        {ABOUT_US_DATA.isoCaption}
                      </div>
                      <h3>ISO Certificates</h3>
                      <p className="tt-about-cert-sub">
                        Smart Cities • Infrastructure Monitoring • Lighting
                        Control
                      </p>
                      <div className="tt-about-img-frame">
                        <img
                          src={ABOUT_US_DATA.isoImage}
                          alt="TOP.TECH ISO Certificates"
                          className="tt-about-img"
                        />
                      </div>
                    </aside>
                  )}
                </div>

                <div className="tt-about-csc-grid">
                  <div className="tt-about-csc-copy">
                    {aboutParagraphs.slice(5).map((text, idx) => (
                      <p
                        key={`story-csc-${idx}`}
                        className="tt-about-paragraph"
                      >
                        {text}
                      </p>
                    ))}
                    {ABOUT_US_DATA.cscTitle && (
                      <div className="tt-about-csc-info">
                        <h3>{ABOUT_US_DATA.cscTitle}</h3>
                        <p>{ABOUT_US_DATA.cscCaption}</p>
                      </div>
                    )}
                  </div>

                  {ABOUT_US_DATA.cscImage && (
                    <aside
                      className="tt-about-cert-card"
                      aria-label="CSC License"
                    >
                      <div className="tt-about-cert-badge">
                        OFFICIAL LICENSE
                      </div>
                      <h3>{ABOUT_US_DATA.cscTitle}</h3>
                      <p className="tt-about-cert-sub">
                        {ABOUT_US_DATA.cscCaption}
                      </p>
                      <div className="tt-about-img-frame">
                        <img
                          src={ABOUT_US_DATA.cscImage}
                          alt="TOP.TECH CSC License"
                          className="tt-about-img"
                        />
                      </div>
                    </aside>
                  )}
                </div>

                <div className="tt-about-mvv">
                  {Array.isArray(ABOUT_US_DATA.pillars) &&
                    ABOUT_US_DATA.pillars.map((pillar, idx) => (
                      <div
                        key={`${pillar.title || "pillar"}-${idx}`}
                        className="tt-about-mvv-box"
                      >
                        <h3>{pillar.title}</h3>
                        {Array.isArray(pillar.items) ? (
                          <div className="tt-about-values-list">
                            {pillar.items.map((val, valIdx) => (
                              <span
                                key={`${val}-${valIdx}`}
                                className="tt-about-value-chip"
                              >
                                {val}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p>{pillar.description}</p>
                        )}
                      </div>
                    ))}
                </div>

                <div className="tt-about-experts">
                  <h3 className="tt-about-experts-title">
                    {ABOUT_US_DATA.expertsTitle}
                  </h3>

                  <div className="tt-about-metrics">
                    {Array.isArray(ABOUT_US_DATA.metrics) &&
                      ABOUT_US_DATA.metrics.map((metric, idx) => (
                        <div
                          key={`${metric.label || "metric"}-${idx}`}
                          className="tt-about-metric-card"
                        >
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          <section
            id="valuable-clients"
            className="tt-section tt-marquee-section"
            aria-label="Our Valuable Clients"
          >
            <div className="tt-container">
              <div className="tt-section-head">
                <span className="tt-eyebrow">TRUSTED ACROSS KSA</span>
                <h2>Our Valuable Clients</h2>
                <p>
                  Organizations and enterprises across Saudi Arabia relying on
                  TOP.TECH for smart systems and connected infrastructure.
                </p>
              </div>

              <div className="tt-marquee-viewport">
                <div className="tt-marquee-track tt-marquee-track--forward">
                  {[...(CLIENTS_DATA || []), ...(CLIENTS_DATA || [])].map(
                    (item, idx) => (
                      <div
                        key={`client-${item.id || item.name}-${idx}`}
                        className="tt-marquee-item"
                        title={item.name}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="tt-marquee-logo"
                        />
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>

          <section
            id="our-partners"
            className="tt-section tt-section-alt tt-marquee-section"
            aria-label="Our Partners"
          >
            <div className="tt-container">
              <div className="tt-section-head">
                <span className="tt-eyebrow">STRATEGIC ECOSYSTEM</span>
                <h2>Our Partners</h2>
                <p>
                  Global technology and engineering partners collaborating with
                  TOP.TECH to deliver turnkey smart solutions.
                </p>
              </div>

              <div className="tt-marquee-viewport">
                <div className="tt-marquee-track tt-marquee-track--reverse">
                  {[...(PARTNERS_DATA || []), ...(PARTNERS_DATA || [])].map(
                    (item, idx) => (
                      <div
                        key={`partner-${item.id || item.name}-${idx}`}
                        className="tt-marquee-item"
                        title={item.name}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="tt-marquee-logo"
                        />
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="tt-section">
            <div className="tt-container tt-contact-box">
              <div className="tt-contact-info">
                <span className="tt-eyebrow">START A CONVERSATION</span>
                <h2>Let&rsquo;s Build Your Next IoT Milestone</h2>
                <p>
                  As an IoT-focused enterprise across Saudi Arabia, we deliver
                  connected sensors, smart telemetry, automated control units,
                  and real-time monitoring solutions. Send us a quick inquiry
                  and our engineering team will respond promptly.
                </p>
                <div className="tt-contact-meta">
                  <div>
                    <strong>Mailing Address:</strong> {BRAND?.mailingAddress}
                  </div>
                  <div>
                    <strong>Website:</strong> {BRAND?.websiteUrl}
                  </div>
                  <div>
                    <strong>Email:</strong> {BRAND?.email}
                  </div>
                  <div>
                    <strong>Tel:</strong> {BRAND?.tel}
                  </div>
                  <div>
                    <strong>Fax:</strong> {BRAND?.fax}
                  </div>
                </div>
              </div>

              <form className="tt-form" onSubmit={handleSubmit}>
                {submitted ? (
                  <div className="tt-success">
                    <h3>Inquiry Received</h3>
                    <p>
                      Thank you, <strong>{formData.name || "Partner"}</strong>.
                      TOP.TECH at {BRAND?.domain} has logged your request
                      regarding <strong>{formData.service}</strong>.
                    </p>
                    <button
                      type="button"
                      className="tt-btn tt-btn-primary"
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError("");
                        setFormData({
                          name: "",
                          company: "",
                          email: "",
                          service: "Smart City",
                          message: "",
                        });
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="tt-field">
                      <label htmlFor="tt-name">Full Name</label>
                      <input
                        id="tt-name"
                        name="name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="tt-field-row">
                      <div className="tt-field">
                        <label htmlFor="tt-company">Company</label>
                        <input
                          id="tt-company"
                          name="company"
                          type="text"
                          disabled={isSubmitting}
                          placeholder="Organization name"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="tt-field">
                        <label htmlFor="tt-email">Work Email</label>
                        <input
                          id="tt-email"
                          name="email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          placeholder="name@company.sa"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="tt-field">
                      <label htmlFor="tt-service">Service Needed</label>
                      <select
                        id="tt-service"
                        name="service"
                        disabled={isSubmitting}
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="Smart City">Smart City</option>
                        <option value="Smart Parking">Smart Parking</option>
                        <option value="Smart Monitoring">
                          Smart Monitoring
                        </option>
                        <option value="Smart Pole">Smart Pole</option>
                        <option value="Smart Waste Management">
                          Smart Waste Management
                        </option>
                        <option value="Smart Infrastructure">
                          Smart Infrastructure
                        </option>
                        <option value="Smart Street Lighting">
                          Smart Street Lighting
                        </option>
                        <option value="Smart Stadiums">Smart Stadiums</option>
                        <option value="LED Screen">LED Screen</option>
                        <option value="Indoor LED Screen">
                          Indoor LED Screen
                        </option>
                        <option value="Outdoor LED Screen">
                          Outdoor LED Screen
                        </option>
                        <option value="DMS Display For ITS">
                          DMS Display For ITS
                        </option>
                        <option value="LED Sports Display">
                          LED Sports Display
                        </option>
                      </select>
                    </div>

                    <div className="tt-field">
                      <label htmlFor="tt-message">Project Details</label>
                      <textarea
                        id="tt-message"
                        name="message"
                        rows="3"
                        disabled={isSubmitting}
                        placeholder="Tell us about your timeline and requirements..."
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                    {submitError && (
                      <p className="tt-error" role="alert">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="tt-btn tt-btn-primary tt-btn-full"
                    >
                      {isSubmitting
                        ? "Sending Inquiry..."
                        : "Request Consultation"}
                    </button>
                  </>
                )}
              </form>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
