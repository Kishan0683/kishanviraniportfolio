"use client";

import { FormEvent, useState } from "react";

export default function ContactForm({ email }: { email: string }) {
  const [note, setNote] = useState("This opens your email app with the message filled in.");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${from}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setNote("Opening your email app...");
  }

  return (
    <form className="contact-form card spot reveal from-right" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Your name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" required />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} placeholder="Tell me about your project..." required />
      </div>
      <button type="submit" className="btn btn-primary full">
        Send Message →
      </button>
      <p className="form-note">{note}</p>
    </form>
  );
}
