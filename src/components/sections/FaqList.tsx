"use client";

import { useId, useState } from "react";

/**
 * Accordion. Buttons inside headings, aria-expanded + aria-controls,
 * answers stay in the DOM (and in the FAQ schema) so search engines read them.
 * Height animates through grid-template-rows, so no layout is measured in JS.
 */
export function FaqList({ items }: { items: { q: string; a: string[] }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${base}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-navy-900 md:text-xl"
              >
                {item.q}
                <svg className="faq-icon shrink-0 text-teal-600" width="20" height="20" viewBox="0 0 20 20" aria-hidden focusable="false">
                  <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line className="v" x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </h3>
            <div id={`${base}-a-${i}`} role="region" aria-labelledby={`${base}-q-${i}`} className="faq-panel" data-open={isOpen} inert={!isOpen}>
              <div>
                <div className="max-w-[68ch] space-y-3 pb-6 text-navy-700">
                  {item.a.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
