"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

const SEEN_KEY = "new-year-2027-seen";
// Hidden from 1 February 2027 (months count from 0), in the visitor's time.
const ENDS = new Date(2027, 1, 1);
const SHOW_AFTER_MS = 700;

const LEAVES = 16;
const leafColors = ["text-sprout", "text-moss", "text-sprout-light"];

// Storage can be blocked by the browser; the popup still works without it.
function wasSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

/** New Year greeting, shown once per visit until the end of January 2027. */
export default function NewYearPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    if (new Date() >= ENDS || wasSeen()) return;
    const timer = setTimeout(() => ref.current?.showModal(), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="new-year-title"
      aria-describedby="new-year-message"
      data-lenis-prevent
      onClose={markSeen}
      // The dialog has no padding, so a click on it is a click outside the card.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="new-year on-dark m-auto max-h-[calc(100dvh-32px)] w-[min(480px,calc(100vw-32px))] overflow-y-auto rounded-[80px_16px_80px_16px] bg-canopy text-white shadow-2xl"
    >
      <div className="relative overflow-hidden px-7 pb-10 pt-12 text-center md:px-12">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full hover:bg-canopy-light"
        >
          <X size={26} aria-hidden="true" />
        </button>

        <div className="relative flex h-[236px] items-center justify-center">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2">
            {Array.from({ length: LEAVES }, (_, i) => (
              <span
                key={i}
                className="absolute"
                style={{ transform: `rotate(${(360 / LEAVES) * i}deg)` }}
              >
                <svg
                  viewBox="0 0 20 40"
                  fill="currentColor"
                  className={`new-year-leaf ${leafColors[i % leafColors.length]}`}
                  style={
                    {
                      "--reach": i % 2 ? "-112px" : "-98px",
                      animationDelay: `${150 + (i % 4) * 60}ms`,
                    } as React.CSSProperties
                  }
                >
                  <path d="M10 0C20 12 20 28 10 40C0 28 0 12 10 0Z" />
                </svg>
              </span>
            ))}
          </div>
          <p
            aria-hidden="true"
            className="relative font-display text-[54px] font-bold leading-none tracking-[-0.04em]"
          >
            2027
          </p>
        </div>

        <h2
          id="new-year-title"
          className="mt-6 font-display text-[32px] font-bold leading-tight tracking-[-0.02em] md:text-[38px]"
        >
          Happy New Year<span className="sr-only"> 2027</span>!
        </h2>
        <p
          id="new-year-message"
          className="mx-auto mt-3 max-w-[34ch] text-[18px] leading-relaxed text-mist"
        >
          Thank you for visiting. I wish you a year of good health, happiness,
          and success.
        </p>
        <p className="mt-3 text-[17px] font-semibold text-sprout">
          Senura Perera
        </p>
        <button
          type="button"
          onClick={close}
          className="btn btn-sprout mt-7 cursor-pointer"
        >
          Continue to site
        </button>
      </div>
    </dialog>
  );
}
