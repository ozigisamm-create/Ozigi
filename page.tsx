import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/ui/CtaSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { services } from "@/data/services";
import { demoProjects, clientProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  ...buildMetadata({
    title: site.title,
    description:
      "Helping authors improve how their books are discovered across AI-powered platforms, search engines, and digital channels. Strategic book visibility, SEO, authority building, and marketing.",
    path: "/",
  }),
  // The home page uses the full brand title rather than the "Page | Name" template.
  title: { absolute: `${site.title} | ${site.name}` },
};

const expertise = ["AI Book Visibility", "Search Engine Optimization", "Digital Authority", "Book Marketing", "Reader Discovery"];

const challenges = [
  "Their books are not clearly connected to relevant reader searches.",
  "Book and author information may be inconsistent across platforms.",
  "Their online presence may not communicate their book\u2019s strongest themes.",
  "Their books may have limited supporting digital authority.",
  "Potential readers may struggle to find a clear path to purchase.",
];

const channels = ["search engines", "AI tools", "personal recommendations", "online bookstores", "digital communities"];

const flow = ["Research", "Audit", "Strategy", "Optimization", "Authority", "Measurement"];

export default function HomePage() {
  const featured = [...clientProjects, ...demoProjects].slice(0, 3);
  const showingDemos = clientProjects.length === 0;

  const sameAs = [site.contact.linkedin, site.contact.x, site.contact.instagram].filter(Boolean);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${absoluteUrl("/")}#person`,
      name: site.name,
      jobTitle: site.title,
      url: absoluteUrl("/"),
      description: site.description,
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${absoluteUrl("/")}#service`,
      name: `${site.name}: ${site.title}`,
      url: absoluteUrl("/"),
      description: site.description,
      provider: { "@id": `${absoluteUrl("/")}#person` },
      serviceType: services.map((s) => s.title),
      audience: { "@type": "Audience", audienceType: "Authors and publishers" },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full border border-gold/20" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
          <div className="lg:col-span-7">
            <p className="eyebrow">{site.title}</p>
            <h1 className="mt-5 text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.5rem]">
              Your Book Deserves to Be <span className="italic text-gold-deep">Discovered.</span>
            </h1>
            <span className="gold-rule mt-8" />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/85 sm:text-xl sm:leading-relaxed">
              In an increasingly AI-driven world, helping the right readers find your book requires more than traditional promotion. I help
              authors strengthen their visibility across AI-powered discovery platforms, search engines, and digital channels.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/services">Explore My Services</ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary" arrow={false}>
                View My Work
              </ButtonLink>
            </div>
            <p className="mt-10 max-w-md border-l-2 border-gold pl-4 font-serif text-lg italic text-navy/80">
              Make your book easier to discover. Easier to understand. Easier to find.
            </p>
          </div>
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------- Expertise */}
      <section aria-label="Areas of expertise" className="on-dark bg-navy text-ivory">
        <Container className="py-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center sm:justify-between">
            {expertise.map((e) => (
              <li key={e} className="flex items-center gap-3 font-serif text-lg text-ivory/90">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
                {e}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Problem */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow="The challenge" title="Being Published Is One Thing. Being Discovered Is Another." />
              <p className="mt-6 text-[1.05rem] leading-relaxed text-charcoal/85">
                Readers find books in many ways: through{" "}
                {channels.map((c, i) => (
                  <span key={c}>
                    {i === channels.length - 1 ? "and " : ""}
                    <strong className="font-semibold text-navy">{c}</strong>
                    {i < channels.length - 1 ? (i === channels.length - 2 ? " " : ", ") : ""}
                  </span>
                ))}
                . A book that is easy to understand in all of those places has a far better chance of reaching the people it was written for.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Challenges authors commonly encounter</p>
              <ul className="mt-5 divide-y divide-stone border-y border-stone">
                {challenges.map((c, i) => (
                  <li key={c}>
                    <Reveal delay={i * 60} className="flex items-start gap-5 py-5">
                      <span aria-hidden className="mt-0.5 font-serif text-2xl text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[1.05rem] text-charcoal">{c}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                These are common discoverability challenges, not assumptions about every author or every book.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Services */}
      <section className="bg-ivory py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What I do"
              title="Five Ways to Strengthen Your Book&rsquo;s Discoverability"
              lead="Each service can stand alone or work together as part of a considered visibility strategy."
            />
          </Reveal>
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.slug} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/services" variant="secondary">
              See all services in detail
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ How I work */}
      <section className="on-dark relative overflow-hidden bg-navy py-20 text-ivory sm:py-28">
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full border border-gold/15" />
        <Container className="relative">
          <Reveal>
            <p className="eyebrow">How I work</p>
            <h2 className="mt-3 max-w-3xl text-3xl text-ivory sm:text-4xl lg:text-[2.75rem]">The Book Visibility System</h2>
            <span className="gold-rule mt-6" />
            <p className="mt-6 max-w-2xl text-lg text-ivory/75">
              A clear, repeatable method that starts with understanding your book and ends with honest measurement of what has changed.
            </p>
          </Reveal>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:grid-cols-6">
            {flow.map((step, i) => (
              <li key={step} className="relative bg-navy p-6 transition-colors duration-500 hover:bg-navy-800">
                <span className="font-serif text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-serif text-xl text-ivory">{step}</p>
                {i < flow.length - 1 && (
                  <ArrowRight aria-hidden className="absolute right-4 top-6 hidden h-4 w-4 text-gold/60 lg:block" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <ButtonLink href="/process" variant="gold">
              Explore the full process
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ Selected work */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Selected work"
                title={showingDemos ? "Sample Research & Demonstration Projects" : "Selected Case Studies"}
              />
            </Reveal>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline">
              View the full portfolio <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          {showingDemos && (
            <p className="mt-6 max-w-3xl rounded-xl border border-gold/40 bg-ivory px-5 py-4 text-[0.95rem] leading-relaxed text-charcoal/85">
              <strong className="font-semibold text-navy">Please note:</strong> the projects below are demonstrations that show how I analyse a book&rsquo;s
              discoverability and develop recommendations. The books and authors are fictional, and they are not client engagements.
            </p>
          )}
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 90} className="h-full">
                  <ProjectCard project={p} compact />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
