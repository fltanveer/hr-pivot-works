"use client";

import { useEffect, useRef, useState } from "react";
import { CTA, SITE } from "@/content/site";
import "./booking-modal.css";

const CALENDLY_ORIGIN = new URL(SITE.calendly).origin;

/**
 * Opens every booking link on the site in a dialog instead of a new page.
 *
 * Mounted once in the root layout. It listens for clicks on links to the Calendly page, so the
 * links stay ordinary links: they still work without JavaScript, and Cmd/Ctrl-click still opens
 * a tab. Nothing is requested from Calendly until someone opens the dialog.
 */
export function BookingModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const booked = useRef(false);
  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || !link.href.startsWith(SITE.calendly) || link.closest("dialog")) return;
      const el = dialog.current;
      if (!el || typeof el.showModal !== "function") return;
      e.preventDefault();
      const url = new URL(SITE.calendly);
      url.searchParams.set("embed_domain", window.location.hostname);
      url.searchParams.set("embed_type", "Inline");
      // The dialog's own heading covers these details, so the calendar can start at the top.
      url.searchParams.set("hide_event_type_details", "1");
      setSrc(url.href);
      if (!el.open) el.showModal();
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin === CALENDLY_ORIGIN && e.data?.event === "calendly.event_scheduled") booked.current = true;
    };
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  const close = () => dialog.current?.close();

  // Closing part-way keeps the visitor's place. After a booking, the next opening starts fresh.
  const onClose = () => {
    if (!booked.current) return;
    booked.current = false;
    setSrc(null);
    setLoaded(false);
  };

  return (
    <dialog
      ref={dialog}
      className="booking-dialog"
      aria-labelledby="booking-title"
      aria-describedby="booking-note"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="booking-panel">
        <div className="booking-bar">
          <div className="booking-heading">
            <h2 id="booking-title" className="booking-title">
              {CTA.short}
            </h2>
            <p id="booking-note" className="booking-note">
              30 minutes by phone. Complimentary and confidential.
            </p>
          </div>
          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="booking-tab">
            Open in a new tab
          </a>
          <button type="button" className="booking-close" onClick={close} autoFocus>
            <span className="sr-only">Close booking window</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden focusable="false">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="booking-body">
          {!loaded && (
            <p className="booking-loading" role="status">
              Loading available times…
            </p>
          )}
          {src && (
            <iframe
              src={src}
              title={`Choose a time with ${SITE.founderShort}`}
              className="booking-frame"
              onLoad={() => setLoaded(true)}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
