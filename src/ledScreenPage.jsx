import React from 'react';
import { BRAND, LED_SCREEN_PAGES } from './topTechData';
import './smartSolution.css';

export default function LedScreenPage({ slug, onSelectPage, onBackHome }) {
  const page =
    LED_SCREEN_PAGES.find((item) => item.slug === slug) || LED_SCREEN_PAGES[0];

  return (
    <main className="tt-subpage">
      <div className="tt-container">
        <div className="tt-subpage-top">
          <button
            type="button"
            className="tt-btn tt-btn-ghost tt-btn-sm"
            onClick={() => onBackHome('#top')}
          >
            ← Back to Home
          </button>

          <div className="tt-subpage-tabs">
            {LED_SCREEN_PAGES.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`tt-subpage-tab${
                  item.slug === page.slug ? ' is-active' : ''
                }`}
                onClick={() => onSelectPage(item.slug)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <article className="tt-subpage-card">
          <span className="tt-eyebrow">{page.tag}</span>
          <h1>{page.title}</h1>
          <p className="tt-subpage-lead">{page.summary}</p>
          <p className="tt-subpage-body">
            Delivered by {BRAND.name} in {BRAND.city} with complete hardware
            integration, deployment, and ongoing technical support.
          </p>

          <h3>Key Highlights</h3>
          <ul className="tt-subpage-list">
            {page.highlights.map((point) => (
              <li key={point}>✓ {point}</li>
            ))}
          </ul>

          <div className="tt-subpage-cta">
            <button
              type="button"
              className="tt-btn tt-btn-primary"
              onClick={() => onBackHome('#contact')}
            >
              Request Consultation
            </button>
            <button
              type="button"
              className="tt-btn tt-btn-ghost"
              onClick={() => onBackHome('#top')}
            >
              Return to Overview
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}