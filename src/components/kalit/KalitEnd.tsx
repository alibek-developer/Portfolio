"use client";

import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { mailLink, type kalit } from "@/data/kalit";
import { cutsFor, keyPath } from "@/lib/kalit";

/** The visitor's own key: blank until they type, then every letter cuts a tooth. */
export function KalitEnd({ d, email }: { d: (typeof kalit)["uz"]; email: string }) {
  const [name, setName] = useState("");
  const cuts = cutsFor(name), clean = name.replace(/\s+/g, " ").trim();
  return (
    <section id="aloqa" className="k-end">
      <h2 className="k-title">{cuts.length ? d.end.ready : d.end.title}</h2>
      <svg viewBox="-4.7 -3.2 14.8 4.4" aria-hidden className="k-own"><path d={keyPath(cuts)} transform="scale(1 -1)" fillRule="evenodd" /></svg>
      <div className="k-end-row">
        <label htmlFor="k-name" className="k-text">{d.end.text}</label>
        <div className="k-field">
          <input id="k-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder={d.end.field} autoComplete="organization" spellCheck={false} />
          <a href={mailLink(email, clean, d.mail)} className="k-btn">{d.end.button}<ArrowRight size={22} aria-hidden /></a>
        </div>
        <a href={`mailto:${email}`} className="k-mail">{email}</a>
      </div>
    </section>
  );
}
