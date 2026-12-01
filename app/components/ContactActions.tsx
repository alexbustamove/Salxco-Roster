"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const contactEmail = "contact@salxco.com";
const instagramUrl = "https://www.instagram.com/salxco";

export function ContactActions() {
  const [isOpen, setIsOpen] = useState(false);
  const contactButtonRef = useRef<HTMLButtonElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const returnFocusTarget = contactButtonRef.current;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.setTimeout(() => firstFieldRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      returnFocusTarget?.focus();
    };
  }, [isOpen]);

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const inquiry = String(data.get("inquiry") ?? "General inquiry").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Website inquiry — ${inquiry}`;
    const body = [`Name: ${name}`, `Email: ${email}`, `Inquiry: ${inquiry}`, "", message].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <nav className="site-contact-actions" aria-label="Contact and social media">
        <button
          ref={contactButtonRef}
          className="site-contact-button"
          type="button"
          onClick={() => setIsOpen(true)}
        >
          Contact <span aria-hidden="true">↗</span>
        </button>
        <a
          className="site-instagram-button"
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Follow SALXCO on Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.1" />
            <circle className="instagram-dot" cx="17.4" cy="6.7" r="1" />
          </svg>
        </a>
      </nav>

      {isOpen && (
        <div
          className="contact-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            className="contact-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
          >
            <div className="contact-dialog-header">
              <div>
                <p>Contact</p>
                <h2 id="contact-dialog-title">Get in Touch.</h2>
              </div>
              <button
                className="contact-dialog-close"
                type="button"
                aria-label="Close contact form"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>

            <form className="contact-form" onSubmit={submitInquiry}>
              <label>
                <span>Name</span>
                <input ref={firstFieldRef} name="name" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className="contact-form-wide">
                <span>Inquiry</span>
                <select name="inquiry" defaultValue="Artist management">
                  <option>Artist management</option>
                  <option>Brand partnership</option>
                  <option>Press and media</option>
                  <option>General inquiry</option>
                </select>
              </label>
              <label className="contact-form-wide">
                <span>Message</span>
                <textarea name="message" rows={5} required />
              </label>
              <div className="contact-form-footer contact-form-wide">
                <p>Your email app will open with your message.</p>
                <button type="submit">
                  Send Email <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
