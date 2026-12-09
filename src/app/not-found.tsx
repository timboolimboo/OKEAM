import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">404</p>
      <h1 className="mt-3 font-heading text-4xl font-medium text-ink">This page has swum off</h1>
      <p className="mx-auto mt-4 max-w-md text-neutral-700">The link does not match a page on the OKEAM site.</p>
      <div className="mt-8 flex justify-center">
        <Button href="/" variant="dark">
          Back home
        </Button>
      </div>
    </Container>
  );
}
