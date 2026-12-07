import React from 'react';
import {
  BRAND,
  SMART_SOLUTION_PAGES,
  SMART_INFRASTRUCTURE_DETAIL,
  SMART_SOLUTION_FULL_PAGES,
} from './TopTechData';
import './smartSolution.css';

export default function SmartSolutionPage({
  slug,
  onSelectPage,
  onBackHome,
  onNavigate,
}) {
  const pages = Array.isArray(SMART_SOLUTION_PAGES) ? SMART_SOLUTION_PAGES : [];

  const handleBack = (target = '#top') => {
    if (typeof onBackHome === 'function') {
      onBackHome(target);
    } else if (typeof onNavigate === 'function') {
      onNavigate(target);
    } else if (typeof window !== 'undefined') {
      window.location.hash = target;
    }
  };

  const handleSelect = (nextSlug) => {
    if (typeof onSelectPage === 'function') {
      onSelectPage(nextSlug);
    } else if (typeof onNavigate === 'function') {
      onNavigate(nextSlug);
    }
  };

  let parentPage = pages[0] || {
    slug: 'smart-city',
    title: 'Smart City',
    highlights: [],
  };
  let activePage = parentPage;

  for (const item of pages) {
    if (item.slug === slug) {
      parentPage = item;
      activePage = item;
      break;
    }
    if (Array.isArray(item.children)) {
      const childMatch = item.children.find((c) => c.slug === slug);
      if (childMatch) {
        parentPage = item;
        activePage = childMatch;
        break;
      }
    }
  }

  const currentSlug = activePage?.slug || slug;
  const isSmartInfra = currentSlug === 'smart-infrastructure';
  const shm = SMART_INFRASTRUCTURE_DETAIL || {};
  const detail =
    SMART_SOLUTION_FULL_PAGES?.[currentSlug] ||
    SMART_SOLUTION_FULL_PAGES?.[parentPage?.slug] ||
    SMART_SOLUTION_FULL_PAGES?.['smart-city'] ||
    {};

  return (
    <main className="tt-subpage">
      <div className="tt-container">
        {/* Top Navigation Bar */}
        <div className="tt-subpage-top">
          <button
            type="button"
            className="tt-btn tt-btn-ghost tt-btn-sm"
            onClick={() => handleBack('#top')}
          >
            ← Back to Home
          </button>

          <div className="tt-subpage-tabs">
            {pages.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`tt-subpage-tab${
                  item.slug === parentPage.slug ? ' is-active' : ''
                }`}
                onClick={() => handleSelect(item.slug)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-tabs if parent has children */}
        {Array.isArray(parentPage.children) && parentPage.children.length > 0 && (
          <div className="tt-subpage-subtabs">
            {parentPage.children.map((child) => (
              <button
                key={child.slug}
                type="button"
                className={`tt-subpage-subtab${
                  child.slug === currentSlug ? ' is-active' : ''
                }`}
                onClick={() => handleSelect(child.slug)}
              >
                {child.title}
              </button>
            ))}
          </div>
        )}

        {/* 1. Dedicated Smart Infrastructure (SHM) Full Page */}
        {isSmartInfra ? (
          <article className="tt-subpage-card tt-shm-page">
            <header className="tt-shm-hero">
              <h1 className="tt-shm-center-title">
                {shm.heading || 'Smart Infrastructure'}
              </h1>
              <figure className="tt-shm-hero-figure">
                {shm.heroImage && (
                  <img
                    src={shm.heroImage}
                    alt={shm.heading || 'Smart Infrastructure'}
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
                    alt={shm.introTitle || 'Structural Health Monitoring'}
                    className="tt-shm-side-img"
                  />
                </div>
              )}
            </section>

            {Array.isArray(shm.benefits) && shm.benefits.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">
                  {shm.benefitsHeading || 'POWERFUL BENEFITS OF REAL TIME SHM'}
                </h2>
                <div className="tt-shm-benefits-grid">
                  {shm.benefits.map((group) => (
                    <div key={group.title} className="tt-shm-benefit-card">
                      <h3>{group.title}</h3>
                      <ul>
                        {(Array.isArray(group.points) ? group.points : []).map(
                          (pt) => (
                            <li key={pt}>{pt}</li>
                          )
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
                  {shm.applicationsHeading || 'APPLICATIONS'}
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
                {shm.cityMonitoringHeading || 'Smart City Monitoring'}
              </h2>
              {shm.cityMonitoringImage && (
                <div className="tt-shm-center-img-wrap">
                  <img
                    src={shm.cityMonitoringImage}
                    alt={shm.cityMonitoringHeading || 'Smart City Monitoring'}
                    className="tt-shm-center-img"
                  />
                </div>
              )}
              {shm.sensorsText && (
                <p className="tt-shm-sensors-text">
                  <strong>{shm.sensorsLabel || 'Sensors:'}</strong>{' '}
                  {shm.sensorsText}
                </p>
              )}
            </section>

            <div className="tt-subpage-cta">
              <button
                type="button"
                className="tt-btn tt-btn-primary"
                onClick={() => handleBack('#contact')}
              >
                Request Consultation
              </button>
              <button
                type="button"
                className="tt-btn tt-btn-ghost"
                onClick={() => handleBack('#top')}
              >
                Return to Overview
              </button>
            </div>
          </article>
        ) : (
          /* 2. Full Rich Page for Every Other Smart Solution Value */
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
              {detail.introImage && (
                <div className="tt-shm-split-media">
                  <img
                    src={detail.introImage}
                    alt={detail.introTitle || activePage.title}
                    className="tt-shm-side-img"
                  />
                </div>
              )}
            </section>

            {Array.isArray(detail.pillars) && detail.pillars.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">{detail.pillarsHeading}</h2>
                <div className="tt-shm-benefits-grid">
                  {detail.pillars.map((pillar) => (
                    <div key={pillar.title} className="tt-shm-benefit-card">
                      <h3>{pillar.title}</h3>
                      <ul>
                        {(Array.isArray(pillar.points) ? pillar.points : []).map(
                          (pt) => (
                            <li key={pt}>{pt}</li>
                          )
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="tt-shm-split tt-shm-digitex">
              <div className="tt-shm-split-text">
                {(Array.isArray(detail.turnkeyParagraphs)
                  ? detail.turnkeyParagraphs
                  : []
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p>
                  Delivered by <strong>{BRAND?.name || 'TOP.TECH'}</strong> in{' '}
                  {BRAND?.city || 'Riyadh, Saudi Arabia'}.
                </p>
              </div>
              {detail.turnkeyImage && (
                <div className="tt-shm-split-media">
                  <img
                    src={detail.turnkeyImage}
                    alt={detail.heading || activePage.title}
                    className="tt-shm-side-img"
                  />
                </div>
              )}
            </section>

            {Array.isArray(detail.modules) && detail.modules.length > 0 && (
              <section className="tt-shm-section">
                <h2 className="tt-shm-section-title">{detail.modulesHeading}</h2>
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
                  <strong>{detail.centerNoteLabel || 'Overview:'}</strong>{' '}
                  {detail.centerNoteText}
                </p>
              )}
            </section>

            <div className="tt-subpage-cta">
              <button
                type="button"
                className="tt-btn tt-btn-primary"
                onClick={() => handleBack('#contact')}
              >
                Request Consultation
              </button>
              <button
                type="button"
                className="tt-btn tt-btn-ghost"
                onClick={() => handleBack('#top')}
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
// import React from 'react';
// import { BRAND, SMART_SOLUTION_PAGES } from './topTechData';
// import './SmartSolution.css';

// function findSolutionEntry(slug) {
//   for (const item of SMART_SOLUTION_PAGES) {
//     if (item.slug === slug) {
//       return { page: item, parent: null };
//     }
//     if (Array.isArray(item.children)) {
//       const childMatch = item.children.find((child) => child.slug === slug);
//       if (childMatch) {
//         return { page: childMatch, parent: item };
//       }
//     }
//   }
//   return { page: SMART_SOLUTION_PAGES[0], parent: null };
// }

// export default function SmartSolutionPage({ slug, onSelectPage, onBackHome }) {
//   const { page: pageData, parent } = findSolutionEntry(slug);
//   const smartCityItem = SMART_SOLUTION_PAGES.find(
//     (item) => item.slug === 'smart-city'
//   );

//   return (
//     <main className="tt-subpage">
//       <div className="tt-container">
//         <div className="tt-subpage-top">
//           <button
//             type="button"
//             className="tt-btn tt-btn-ghost tt-btn-sm"
//             onClick={onBackHome}
//           >
//             ← Back to Home
//           </button>

//           <div className="tt-subpage-tabs">
//             {SMART_SOLUTION_PAGES.map((tab) => {
//               const isTabActive =
//                 tab.slug === pageData.slug || parent?.slug === tab.slug;

//               return (
//                 <button
//                   key={tab.slug}
//                   type="button"
//                   className={`tt-subpage-tab${isTabActive ? ' is-active' : ''}`}
//                   onClick={() => onSelectPage(tab.slug)}
//                 >
//                   {tab.title}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Smart City sub-tabs when viewing Smart City or one of its 4 modules */}
//         {(pageData.slug === 'smart-city' || parent?.slug === 'smart-city') &&
//           smartCityItem?.children && (
//             <div className="tt-subpage-subtabs">
//               {smartCityItem.children.map((sub) => (
//                 <button
//                   key={sub.slug}
//                   type="button"
//                   className={`tt-subpage-subtab${
//                     sub.slug === pageData.slug ? ' is-active' : ''
//                   }`}
//                   onClick={() => onSelectPage(sub.slug)}
//                 >
//                   {sub.title}
//                 </button>
//               ))}
//             </div>
//           )}

//         <section className="tt-subpage-card">
//           <span className="tt-eyebrow">
//             {parent ? `${parent.title.toUpperCase()} • ` : 'SMART SOLUTION • '}
//             {BRAND.name.toUpperCase()}
//           </span>
//           <h1>{pageData.title}</h1>
//           <p className="tt-subpage-lead">{pageData.subtitle}</p>
//           <p className="tt-subpage-body">{pageData.summary}</p>

//           <h3>Key Capabilities</h3>
//           <ul className="tt-subpage-list">
//             {pageData.highlights.map((point) => (
//               <li key={point}>✓ {point}</li>
//             ))}
//           </ul>

//           <div className="tt-subpage-cta">
//             <button
//               type="button"
//               className="tt-btn tt-btn-primary"
//               onClick={onBackHome}
//             >
//               Request Consultation on Home Page
//             </button>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }   