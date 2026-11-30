import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { LocLink } from "@/components/I18nProvider";
import { formatDate, posts, postPath } from "@/lib/blog";
import { localize } from "@/lib/i18n";

type P = { params: Promise<{ lang: string }> };

// The blog is English only; /ar/blog redirects to /blog (see next.config.mjs).
export const generateStaticParams = () => [{ lang: "en" }];
export const dynamicParams = false;

export const metadata: Metadata = {
  title: { absolute: "Dubai Property Blog | Guides for Landlords and Investors | iFind" },
  description: "Practical guides from iFind Real Estate on renting, buying and managing property in Dubai, for landlords, tenants, buyers and investors.",
  alternates: { canonical: localize("en", "/blog") },
};

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line pt-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(56rem 24rem at 12% 0%, rgb(var(--c-gold-500) / 0.14), transparent 62%)" }} />
        <div className="container-page py-14 sm:py-20">
          <p className="eyebrow mb-5">Blog</p>
          <h1 className="t-h1 max-w-3xl">Dubai property guides</h1>
          <div className="gold-rule mt-7" />
          <p className="t-lede mt-7 max-w-2xl">Practical advice for landlords, buyers and investors, written by the iFind team.</p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <LocLink href={postPath(p.slug)} className="group block border border-line bg-char transition-colors hover:border-gold-500/50">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-gold-500/50">
                    <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="t-small text-mute">{formatDate(p.date)} · {p.readMinutes} min read</p>
                    <h2 className="t-h3 mt-3">{p.title}</h2>
                    <p className="t-body t-justify mt-3 text-mute">{p.excerpt}</p>
                    <span className="mt-5 inline-block text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-gold-500">Read the guide</span>
                  </div>
                </LocLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
