import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <Container className="py-28 text-center sm:py-36">
        <p className="eyebrow">Error 404</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl sm:text-6xl">This page seems to be missing from the shelf.</h1>
        <span className="gold-rule mx-auto mt-8" />
        <p className="mx-auto mt-8 max-w-lg text-lg text-muted">
          The page you were looking for may have moved or may never have existed. Let&rsquo;s get you back to somewhere useful.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="secondary" arrow={false}>
            Contact me
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
