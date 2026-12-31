import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { personal } from "@/data/personal";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, isLang } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Story } from "@/components/sections/Story";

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
      <Navbar lang={lang} dict={dict} path="/" />
      <main id="main">
        <Story lang={lang} dict={dict} />
      </main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}
