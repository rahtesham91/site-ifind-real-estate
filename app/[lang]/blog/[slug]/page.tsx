import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { LocLink } from "@/components/I18nProvider";
import { formatDate, getPost, posts, postPath, postUrl } from "@/lib/blog";
import { localize } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

type P = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => posts.map((p) => ({ lang: "en", slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical: localize("en", postPath(slug)) },
    openGraph: { type: "article", title: post.metaTitle, description: post.description, url: postUrl(slug), publishedTime: post.date, images: [{ url: post.cover.src }] },
  };
}

export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const post = getPost(slug);
  if (lang !== "en" || !post) notFound();
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      image: `${site.url}${post.cover.src}`,
      mainEntityOfPage: postUrl(slug),
      author: { "@type": "Organization", name: "iFind Real Estate LLC" },
      publisher: { "@type": "Organization", name: "iFind Real Estate LLC", logo: { "@type": "ImageObject", url: `${site.url}/og-default.jpg` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: postUrl(slug) },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative isolate overflow-hidden border-b border-line pt-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(56rem 24rem at 12% 0%, rgb(var(--c-gold-500) / 0.14), transparent 62%)" }} />
        <div className="container-page py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="t-small mb-6 text-mute">
            <LocLink href="/blog" className="transition-colors hover:text-gold-400">Blog</LocLink>
          </nav>
          <h1 className="t-h1 max-w-4xl">{post.title}</h1>
          <div className="gold-rule mt-7" />
          <p className="t-small mt-6 text-mute">By iFind Real Estate · {formatDate(post.date)} · {post.readMinutes} min read</p>
        </div>
      </section>

      <article className="py-12 sm:py-20">
        <div className="container-page">
          <div className="relative mx-auto aspect-[16/8] max-w-4xl overflow-hidden border border-gold-500/50">
            <Image src={post.cover.src} alt={post.cover.alt} fill priority sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-5">
            {post.blocks.map((b, i) => {
              switch (b.t) {
                case "h2":
                  return <h2 key={i} className="t-h3 !mt-12 border-t border-line pt-9">{b.text}</h2>;
                case "p":
                  return <p key={i} className="t-body t-justify">{b.text}</p>;
                case "pLink":
                  return (
                    <p key={i} className="t-body t-justify">
                      {b.before}
                      <a href={b.href} target="_blank" rel="noopener noreferrer" className="text-gold-500 underline underline-offset-4 hover:text-gold-400">{b.anchor}</a>
                      {b.after}
                    </p>
                  );
                case "ul":
                  return (
                    <ul key={i} className="space-y-3">
                      {b.items.map((li) => (
                        <li key={li} className="t-body flex gap-3">
                          <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-500" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case "check":
                  return (
                    <ul key={i} className="space-y-3 border border-gold-500/50 bg-char p-6 sm:p-8">
                      {b.items.map((li) => (
                        <li key={li} className="t-body flex gap-3">
                          <span aria-hidden="true" className="mt-[0.35rem] h-4 w-4 shrink-0 border border-gold-500" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  );
              }
            })}

            <div className="!mt-14 border border-gold-500/50 bg-char p-6 sm:p-8">
              <h2 className="t-h3">Need help renting your apartment?</h2>
              <p className="t-body t-justify mt-4">
                iFind Real Estate helps Dubai landlords prepare, price and lease their properties with less vacant time. Contact our team for a free rental valuation of your apartment.
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <LocLink href="/contact" className="btn-gold">Contact us</LocLink>
                <a href={whatsappLink("Hello iFind, I would like a rental valuation for my apartment.")} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp us</a>
              </div>
            </div>
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
