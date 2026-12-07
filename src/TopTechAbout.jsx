import React, { useState } from 'react';
import {
  COMPANY_INFO,
  NAV_TABS,
  RECENT_MILESTONES,
  CORE_FEATURES,
} from './topTechData';
import './TopTechAbout.css';

export default function TopTechAbout({
  company = COMPANY_INFO,
  milestones = RECENT_MILESTONES,
  features = CORE_FEATURES,
  showClientPortalLink = true,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const showOverview = activeTab === 'overview' || activeTab === 'all';
  const showCapabilities =
    activeTab === 'overview' ||
    activeTab === 'capabilities' ||
    activeTab === 'features';
  const showCompliance =
    activeTab === 'overview' ||
    activeTab === 'compliance' ||
    activeTab === 'security';

  return (
    <div className="wrap about__container">
      {/* Header */}
      <div className="about__header">
        <div className="about__header-title">
          <h1>{company.name} — Saudi Arabia</h1>
          <p className="about__header-subtitle">{company.tagline}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav
        className="about__header-navigation nav-tab-wrapper"
        aria-label="Primary sections"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`nav-tab${isActive ? ' nav-tab-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Highlights / Milestones Box */}
      {showOverview && (
        <div className="about__section changelog has-subtle-background-color">
          <div className="column">
            <h2>Key Capabilities &amp; KSA Standards</h2>
            {milestones.map((item) => (
              <p key={item.tag}>
                <strong>
                  [{item.tag}] {item.title}:
                </strong>{' '}
                {item.summary}{' '}
                <a href={item.linkUrl} target="_blank" rel="noreferrer">
                  {item.linkText}
                </a>
                .
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Intro Section */}
      {showOverview && (
        <div className="about__section">
          <div className="column is-left-padding-zero is-right-padding-zero">
            <h2>
              Welcome to {company.name} ({company.domain})
            </h2>
            <p className="is-subheading">
              {company.name} empowers businesses, government entities, and
              enterprises across the Kingdom of Saudi Arabia with resilient IT
              infrastructure, enterprise cybersecurity, cloud transformation, and
              custom software engineering. Based in {company.headquarters}, our
              certified specialists deliver end-to-end technology solutions
              aligned with Saudi Vision 2030.
            </p>
          </div>
        </div>
      )}

      {/* Alternating 2-Column Feature Rows */}
      {showCapabilities &&
        features.map((feature) => (
          <div key={feature.title} className="about__section has-2-columns">
            {feature.imageFirst ? (
              <>
                <div className="column is-vertically-aligned-center is-left-padding-zero">
                  <div className="about__image">
                    <img
                      loading="lazy"
                      src={feature.image}
                      alt={feature.title}
                      height="900"
                      width="900"
                    />
                  </div>
                </div>
                <div className="column is-vertically-aligned-center is-right-padding-zero">
                  <h3>{feature.title}</h3>
                  <p>
                    <strong>{feature.subtitle}</strong>
                    <br />
                    {feature.description}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="column is-vertically-aligned-center is-left-padding-zero">
                  <h3>{feature.title}</h3>
                  <p>
                    <strong>{feature.subtitle}</strong>
                    <br />
                    {feature.description}
                  </p>
                </div>
                <div className="column is-vertically-aligned-center is-right-padding-zero">
                  <div className="about__image">
                    <img
                      loading="lazy"
                      src={feature.image}
                      alt={feature.title}
                      height="900"
                      width="900"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        ))}

      {showCompliance && (
        <>
          <hr className="is-invisible is-large" />

          {/* 2-Column Icon Highlights */}
          <div className="about__section has-2-columns">
            <div className="column is-left-padding-zero">
              <div className="about__image">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    fill="#38bdf8"
                    d="M24 6L8 13v11c0 10.5 6.8 20.3 16 23 9.2-2.7 16-12.5 16-23V13L24 6zm0 6.5l10 4.4V24c0 7.4-4.5 14.3-10 16.5-5.5-2.2-10-9.1-10-16.5v-7.1l10-4.4z"
                  />
                </svg>
              </div>
              <h3>Enterprise Security &amp; Governance</h3>
              <p>
                Every deployment follows strict Zero-Trust architecture, data
                encryption, and Saudi regulatory compliance (NCA ECC, PDPL, and
                ZATCA Phase 2 integration), ensuring business continuity and full
                audit readiness.
              </p>
            </div>

            <div className="column is-right-padding-zero">
              <div className="about__image">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    fill="#38bdf8"
                    d="M24 8a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm0 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm-14 26c0-4.4 6.3-7 14-7s14 2.6 14 7v2H10v-2z"
                  />
                </svg>
              </div>
              <h3>Dedicated Local Support in KSA</h3>
              <p>
                Our bilingual Arabic &amp; English engineering teams in Riyadh
                provide rapid on-site deployment, remote SLA monitoring, and
                strategic IT consulting tailored to your industry sector.
              </p>
            </div>
          </div>
        </>
      )}

      <hr className="is-invisible is-large" />

      {/* CTA Banner */}
      <div className="about__section has-2-columns is-wider-left has-subtle-background-color is-feature">
        <h3 className="is-section-header">Ready to modernize your IT?</h3>
        <div className="column">
          <p>
            Discover how {company.name} can architect, secure, and manage your
            organization&rsquo;s digital infrastructure across Saudi Arabia.
          </p>
        </div>
        <div className="column aligncenter">
          <div className="about__image">
            <a
              href={company.contactUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-primary button-hero"
            >
              Request a Consultation
            </a>
          </div>
        </div>
      </div>

      <hr className="is-large" />

      {/* 3-Column Company Badge / About Summary */}
      <div className="about__section has-3-columns">
        <div className="column about__image is-vertically-aligned-top is-left-padding-zero">
          <div className="toptech-badge">
            <span className="toptech-badge__title">TOP TECH</span>
            <span className="toptech-badge__domain">top.tech.sa</span>
            <span className="toptech-badge__loc">Riyadh • KSA</span>
          </div>
        </div>
        <div
          className="column is-vertically-aligned-center is-right-padding-zero"
          style={{ gridColumnEnd: 'span 2' }}
        >
          <h3>Partner with {company.name} Saudi Arabia</h3>
          <p>
            Visit{' '}
            <a href={company.websiteUrl} target="_blank" rel="noreferrer">
              {company.domain}
            </a>{' '}
            to explore our full portfolio of enterprise technology solutions,{' '}
            <a href={company.servicesUrl} target="_blank" rel="noreferrer">
              SMART CITY
            </a>
            , and digital transformation packages designed for growing Saudi
            enterprises.
          </p>
        </div>
      </div>

      {/* Bottom 2-Column Resource Cards */}
      <div className="about__section has-2-columns">
        <div className="column is-left-padding-zero">
          <div className="about__image">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                fill="#38bdf8"
                d="M32 15.5H16v3h16v-3ZM16 22h16v3H16v-3ZM28 28.5H16v3h12v-3Z"
              />
              <path
                fill="#38bdf8"
                fillRule="evenodd"
                d="M34 8H14a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V12a4 4 0 0 0-4-4Zm-20 3h20a1 1 0 0 1 1 1v24a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1V12a1 1 0 0 1 1-1Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h4>
            <a href={company.servicesUrl} target="_blank" rel="noreferrer">
              Services &amp; SLA Packages
            </a>
          </h4>
          <p>
            Review our managed IT service tiers, cloud hosting specifications,
            cybersecurity audits, and 24/7 enterprise support agreements.
          </p>
        </div>

        <div className="column is-right-padding-zero">
          <div className="about__image">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                fill="#38bdf8"
                d="M10 12h28v18H10V12zm4 4v10h20V16H14zm-6 18h32v4H8v-4z"
              />
            </svg>
          </div>
          <h4>
            <a href={company.solutionsUrl} target="_blank" rel="noreferrer">
              Enterprise Solutions Catalog
            </a>
          </h4>
          <p>
            Explore industry-specific IT architectures for finance, healthcare,
            retail, logistics, and government sectors across Saudi Arabia.
          </p>
        </div>
      </div>

      <hr className="is-large" />

      {/* Footer Navigation */}
      <div className="return-to-dashboard">
        {showClientPortalLink && (
          <>
            <a href={company.portalUrl}>Client Support Portal &rarr;</a>
            {' | '}
          </>
        )}
        <a href={company.websiteUrl} target="_blank" rel="noreferrer">
          Visit {company.domain} &rarr;
        </a>
      </div>
    </div>
  );
}