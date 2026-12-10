import React, { useEffect, useRef, useState } from 'react';
import { SMART_SOLUTION_PAGES } from '../data/TopTechData';
import '../styles/smartSolution.css';

export default function SmartSolutionDropdown({
  activeSlug,
  onSelectPage,
  onBackHome,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubSlug, setOpenSubSlug] = useState(null);
  const wrapRef = useRef(null);

  const pages = Array.isArray(SMART_SOLUTION_PAGES) ? SMART_SOLUTION_PAGES : [];

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
        setOpenSubSlug(null);
      }
    };

    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setOpenSubSlug(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleChoose = (slug) => {
    setIsOpen(false);
    setOpenSubSlug(null);
    if (typeof onSelectPage === 'function') {
      onSelectPage(slug);
    } else if (typeof onBackHome === 'function') {
      onBackHome('#top');
    }
  };

  const isAnySmartSolutionActive = pages.some(
    (item) =>
      item.slug === activeSlug ||
      (Array.isArray(item.children) &&
        item.children.some((child) => child.slug === activeSlug))
  );

  return (
    <div
      className="tt-dd-wrap"
      ref={wrapRef}
      onMouseLeave={() => setOpenSubSlug(null)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`tt-dd-trigger${
          isOpen || isAnySmartSolutionActive ? ' is-active' : ''
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>Smart Solutions</span>
        <span className="tt-dd-caret" aria-hidden="true">
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="tt-dd-menu" role="menu">
          {pages.map((item) => {
            const hasChildren =
              Array.isArray(item.children) && item.children.length > 0;
            const isSubOpen = openSubSlug === item.slug;
            const isItemActive =
              item.slug === activeSlug ||
              (hasChildren &&
                item.children.some((child) => child.slug === activeSlug));

            return (
              <div
                key={item.slug}
                className="tt-dd-row"
                onMouseEnter={() => {
                  if (hasChildren) {
                    setOpenSubSlug(item.slug);
                  } else {
                    setOpenSubSlug(null);
                  }
                }}
              >
                <button
                  type="button"
                  role="menuitem"
                  className={`tt-dd-item${
                    isItemActive || isSubOpen ? ' is-selected' : ''
                  }`}
                  onClick={() => {
                    if (hasChildren) {
                      setOpenSubSlug((prev) =>
                        prev === item.slug ? null : item.slug
                      );
                    } else {
                      handleChoose(item.slug);
                    }
                  }}
                >
                  <div className="tt-dd-item-top">
                    <strong>{item.title}</strong>
                    {hasChildren && (
                      <span className="tt-dd-arrow" aria-hidden="true">
                        ›
                      </span>
                    )}
                  </div>
                  {Array.isArray(item.highlights) && item.highlights[0] && (
                    <small>{item.highlights[0]}</small>
                  )}
                </button>

                {hasChildren && isSubOpen && (
                  <div
                    className="tt-dd-submenu"
                    role="menu"
                    aria-label={`${item.title} sub-options`}
                  >
                    {/* <button
                      type="button"
                      role="menuitem"
                      className={`tt-dd-item${
                        activeSlug === item.slug ? ' is-selected' : ''
                      }`}
                      onClick={() => handleChoose(item.slug)}
                    >
                      <div className="tt-dd-item-top">
                        <strong>All {item.title}</strong>
                      </div>
                      <small>Overview & connected urban operations</small>
                    </button> */}

                    {item.children.map((child) => (
                      <button
                        key={child.slug}
                        type="button"
                        role="menuitem"
                        className={`tt-dd-item${
                          activeSlug === child.slug ? ' is-selected' : ''
                        }`}
                        onClick={() => handleChoose(child.slug)}
                      >
                        <div className="tt-dd-item-top">
                          <strong>{child.title}</strong>
                        </div>
                        {Array.isArray(child.highlights) &&
                          child.highlights[0] && (
                            <small>{child.highlights[0]}</small>
                          )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}