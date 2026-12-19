import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { personal } from "@/data/personal";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, isLang } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { Statement } from "@/components/sections/Statement";
import { Contact } from "@/components/sections/Contact";
import { Marquee } from "@/components/ui/Marquee";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/", d.meta.title, d.meta.description);
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDictionary(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: "Software Engineer",
    url: personal.siteUrl,
    email: `mailto:${personal.email}`,
    sameAs: [personal.github],
    address: { "@type": "PostalAddress", addressCountry: "UZ" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Preloader />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        {dict.a11y.skip}
      </a>
      <Navbar lang={lang} dict={dict} path="/" />
      <main id="main">
        <Hero dict={dict} />
        <div aria-hidden className="overflow-hidden py-6 md:py-10">
          <Marquee items={dict.hero.marquee} speed={50} className="theme-ink -rotate-[1.2deg] scale-[1.04] bg-bg py-4 font-serif text-[clamp(1.6rem,3.6vw,3.4rem)] leading-none text-fg" />
        </div>
        <About dict={dict} />
        <SelectedWork lang={lang} dict={dict} />
        <Experience dict={dict} />
        <TechStack dict={dict} />
        <Statement dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer lang={lang} dict={dict} path="/" />
    </>
  );
}
