"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, BellRinging, CalendarCheck, CaretLeft, CheckCircle, Lock, Paperclip, Phone, ShieldCheck, Smiley, Sparkle, Storefront, TelegramLogo, Tooth } from "@phosphor-icons/react";
import { NAME_MAX, cleanName, mailLink, type namuna } from "@/data/namuna";

type Copy = (typeof namuna)["uz"];
const SERVICE_ICONS = [ShieldCheck, Sparkle, Smiley];

export function Namuna({ d, email }: { d: Copy; email: string }) {
  const [typed, setTyped] = useState("");
  const [run, setRun] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const own = cleanName(typed), name = own || d.sampleName;
  const domain = name.toLowerCase().replace(/[‘’'`ʻʼ]/g, "").replace(/[^\p{L}\p{N}]+/gu, "") || "namuna";

  const show = (e: FormEvent) => {
    e.preventDefault();
    setRun((n) => n + 1);
    const el = stage.current;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96 });
  };
  const mark = <span className="n-mark"><Tooth weight="fill" /></span>;

  return (
    <>
      <section className="n-hero">
        <h1>{d.h1[0]} <span className="n-tile" aria-hidden><Storefront weight="fill" /></span> <br />{d.h1[1]}</h1>
        <p className="n-lead">{d.lead}</p>
        <form onSubmit={show} className="n-form">
          <label htmlFor="biz" className="sr-only">{d.field}</label>
          <Storefront weight="duotone" size={26} aria-hidden />
          <input id="biz" value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={NAME_MAX} placeholder={d.placeholder} autoComplete="organization" enterKeyHint="go" spellCheck={false} />
          <button type="submit" className="n-black">{d.show}<ArrowRight weight="bold" size={18} aria-hidden /></button>
        </form>
      </section>

      <div ref={stage} className="n-stage" role="img" aria-label={`${d.stage}. ${name}`}>
        <div key={run} className="n-cards" data-run={run || undefined}>
          {/* Telegram bot */}
          <article className="n-card n-chat">
            <header><CaretLeft weight="bold" />{mark}<div><b>{name}</b><small>{d.chat.status}</small></div></header>
            <div className="n-talk">
              <p className="me s1">{d.chat.ask}</p>
              <div className="s2"><p>{d.chat.reply}</p><div className="n-keys"><i>10:00</i><i>14:30</i><i>17:00</i></div></div>
              <p className="me s3">{d.chat.pick}</p>
              <p className="s4">{d.chat.done}</p>
            </div>
            <footer><Paperclip /><span>{d.chat.input}</span><b><ArrowUp weight="bold" /></b></footer>
          </article>

          {/* website */}
          <article className="n-card n-site">
            <div className="n-bar"><i /><i /><i /><span><Lock weight="fill" />{domain}.uz</span></div>
            <div className="n-page">
              <nav><b className="n-brand">{mark}<span>{name}</span></b><span className="n-links">{d.site.links.map((l) => <i key={l}>{l}</i>)}</span><em>{d.site.book}</em></nav>
              <div className="n-photo">
                <h2>{d.site.h}</h2>
                <p>{d.site.p}</p>
                <div><em>{d.site.book}<ArrowRight weight="bold" /></em><em className="ghost"><Phone weight="duotone" />{d.site.call}</em></div>
              </div>
              <ul>{d.site.items.map((s, i) => { const Icon = SERVICE_ICONS[i]; return <li key={s}><Icon weight="duotone" /><b>{s}</b><ArrowRight /></li>; })}</ul>
            </div>
          </article>

          {/* phone */}
          <article className="n-phone">
            <div className="n-screen">
              <div className="n-top"><span>9:41</span><i /><span /></div>
              <b className="n-brand">{mark}<span>{name}</span></b>
              <div className="n-pic" />
              <h3>{d.phone.title}</h3>
              <small>{d.phone.service}</small>
              <div className="n-days">{d.phone.days.map((x, i) => <span key={x} data-on={i === 1 || undefined}><small>{x}</small><b>{12 + i}</b></span>)}</div>
              <div className="n-times">{["10:00", "11:30", "14:30", "17:00"].map((x) => <i key={x} data-on={x === "14:30" || undefined}>{x}</i>)}</div>
              <em>{d.phone.button}</em>
            </div>
          </article>

          {/* the owner's day */}
          <article className="n-desk">
            <div className="n-card n-push s5"><span className="n-bell"><BellRinging weight="fill" /></span><div><b>{d.desk.fresh}</b><small>{d.desk.rows[2][1]}, 14:30</small></div></div>
            <div className="n-card n-list">
              <h3><CalendarCheck weight="duotone" />{d.desk.title}</h3>
              <ul>{d.desk.rows.map(([t, s], i) => <li key={t} data-new={i === 2 || undefined}><b>{t}</b><span>{s}{i === 2 && <small><TelegramLogo weight="fill" />{d.desk.from}</small>}</span>{i === 2 && <CheckCircle weight="fill" />}</li>)}</ul>
            </div>
          </article>
        </div>
      </div>
      <p className="n-sample">{d.sample}</p>

      <section className="n-ask">
        <h2>{own ? <>{d.cta.lead[0]}<span>{own}</span>{d.cta.lead[1]}</> : d.cta.empty}</h2>
        <a href={mailLink(email, own, d.cta)} className="n-black n-big">{d.cta.button}<ArrowRight weight="bold" size={20} aria-hidden /></a>
      </section>
    </>
  );
}

