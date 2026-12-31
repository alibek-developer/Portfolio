"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EASE, getLenis, scrollToId } from "@/lib/animations";
import { localePath, type Lang } from "@/lib/i18n";
import type { Dictionary } from "@/data/translations";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LocalTime } from "@/components/ui/LocalTime";
import { cn } from "@/lib/utils";

const ITEMS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "work", key: "work" },
  { id: "contact", key: "contact" },
] as const;

type Props = { lang: Lang; dict: Dictionary; /** "/" for the home page, "/work/slug" for case studies */ path: string };

export function Navbar({ lang, dict, path }: Props) {
  const isHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active section + keep the URL hash in step so a language switch lands on the same section
  useEffect(() => {
    if (!isHome) return;
    const els = ITEMS.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(e.target.id);
          history.replaceState(null, "", e.target.id === "home" ? window.location.pathname : `#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  const lockScroll = (lock: boolean) => {
    document.documentElement.style.overflow = lock ? "hidden" : "";
    if (lock) getLenis()?.stop();
    else getLenis()?.start();
  };

  const closeMenu = useCallback(() => {
    const el = overlayRef.current;
    if (closingRef.current) return;
    const finish = () => {
      closingRef.current = false;
      setOpen(false);
      lockScroll(false);
      toggleRef.current?.focus();
    };
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    closingRef.current = true;
    gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut", onComplete: finish });
  }, []);

  const openMenu = () => {
    setOpen(true);
    lockScroll(true);
  };

  // animate in, focus first link, trap focus, close on Escape
  useEffect(() => {
    if (!open) return;
    const el = overlayRef.current;
    if (!el) return;
    const links = Array.from(el.querySelectorAll<HTMLElement>("a"));
    links[0]?.focus();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-menu-item]"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: EASE, stagger: 0.07, delay: 0.25 });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeMenu();
      if (e.key !== "Tab") return;
      const order = [toggleRef.current, ...links, el.querySelector<HTMLElement>("[data-lang]")].filter((n): n is HTMLElement => !!n);
      const first = order[0];
      const last = order[order.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => () => lockScroll(false), []);

  const hrefFor = (id: string) => (isHome ? `#${id}` : localePath(lang, id === "home" ? "/" : `/#${id}`));
  const go = (id: string) => (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    if (open) closeMenu();
    // wait for the menu to release the scroll lock before scrolling
    window.setTimeout(() => scrollToId(id), open ? 750 : 0);
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 text-white", !open && "mix-blend-difference")} data-scrolled={scrolled || undefined}>
      <div className="container-x relative flex h-16 items-center justify-between md:h-20">
        <a href={hrefFor("home")} onClick={go("home")} className="font-serif text-2xl leading-none tracking-tight" aria-label="Alibek">
          Alibek<sup className="ml-0.5 text-[0.5em] align-top">®</sup>
        </a>

        <p aria-hidden className="label pointer-events-none absolute left-1/2 hidden -translate-x-1/2 !text-current lg:block">
          <LocalTime label="UZ" />
        </p>

        <nav aria-label={dict.a11y.mainNav} className="hidden items-center gap-10 md:flex">
          {ITEMS.map((item) => (
            <a
              key={item.id}
              href={hrefFor(item.id)}
              onClick={go(item.id)}
              aria-current={isHome && active === item.id ? "location" : undefined}
              className={cn("group relative py-2 text-sm transition-opacity", active === item.id && isHome ? "opacity-100" : "opacity-60 hover:opacity-100")}
            >
              {dict.nav[item.key]}
              <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500", active === item.id && isHome ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            </a>
          ))}
          <LanguageSwitcher lang={lang} path={path} label={dict.a11y.language} />
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
          onClick={() => (open ? closeMenu() : openMenu())}
          className="relative -mr-3 flex size-12 items-center justify-center md:hidden" data-cursor=""
        >
          <span aria-hidden className={cn("absolute h-px w-6 bg-current transition-transform duration-500", open ? "rotate-45" : "-translate-y-1.5")} />
          <span aria-hidden className={cn("absolute h-px w-6 bg-current transition-transform duration-500", open ? "-rotate-45" : "translate-y-1.5")} />
        </button>
      </div>

      {open && (
        <div ref={overlayRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label={dict.a11y.mainNav} className="theme-ink fixed inset-0 z-[-1] flex flex-col justify-between bg-bg px-[var(--gutter)] pb-10 pt-28 text-fg md:hidden">
          <nav aria-label={dict.a11y.mainNav}>
            <ul className="flex flex-col gap-2">
              {ITEMS.map((item) => (
                <li key={item.id} className="overflow-hidden">
                  <a data-menu-item href={hrefFor(item.id)} onClick={go(item.id)} className="block py-1 font-serif text-[clamp(3rem,15vw,5.5rem)] leading-none tracking-tight">
                    {dict.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div data-lang>
            <LanguageSwitcher lang={lang} path={path} label={dict.a11y.language} />
          </div>
        </div>
      )}
    </header>
  );
}
