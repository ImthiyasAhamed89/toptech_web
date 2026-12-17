import React, { useEffect, useRef, useState } from "react";
import { LED_SCREEN_PAGES } from "../data/TopTechData";

export default function LedScreenDropdown({ activeSlug, onSelectPage }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelect = (slug) => {
    setOpen(false);
    if (typeof onSelectPage === "function") {
      onSelectPage(slug);
    }
  };

  return (
    <div ref={wrapRef} className="tt-dd-wrap">
      <button
        type="button"
        className={`tt-dd-trigger${activeSlug ? " is-active" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        LED Screens <span className="tt-dd-caret">▾</span>
      </button>

      {open && (
        <div className="tt-dd-menu" role="menu">
          {LED_SCREEN_PAGES.map((item) => {
            const isSelected = activeSlug === item.slug;
            return (
              <div key={item.slug} className="tt-dd-row">
                <button
                  type="button"
                  role="menuitem"
                  className={`tt-dd-item${isSelected ? " is-selected" : ""}`}
                  onClick={() => handleSelect(item.slug)}
                >
                  <span className="tt-dd-item-top">
                    <strong>{item.title}</strong>
                  </span>
                  {item.summary && <small>{item.summary}</small>}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
