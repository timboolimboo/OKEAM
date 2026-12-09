import { Container } from "@/components/Container";
import { ImageBlob } from "@/components/ImageBlob";
import { Media } from "@/components/PlaceholderImage";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="py-14 md:py-20">
      <Container className={image ? "grid items-center gap-10 md:grid-cols-2" : "max-w-3xl"}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">{eyebrow}</p>
          <h1 className="mt-3 font-heading text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 md:text-lg">{lede}</p>
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {image ? (
          <ImageBlob>
            <Media image={image} alt={imageAlt ?? ""} sizes="(max-width: 768px) 100vw, 50vw" />
          </ImageBlob>
        ) : null}
      </Container>
    </section>
  );
}
