import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import { getProductBySlug, getDisplayPrice } from "@/data/products";

export const Route = createFileRoute("/products/slug")({
  head: ({ params }) => {
    const { slug } = params as unknown as { slug: string };
    const product = getProductBySlug(slug);
    if (!product) {
      return {
        meta: [
          { title: "Product Not Found — Shafa Care Clinic" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: `${product.name.en} — Shafa Care Clinic` },
        {
          name: "description",
          content: product.description.en,
        },
        { name: "robots", content: "index, follow" },
        {
          property: "og:title",
          content: `${product.name.en} — Shafa Care Clinic Amman`,
        },
        {
          property: "og:description",
          content: product.description.en,
        },
        {
          property: "og:url",
          content: `${site.url}/products/${slug}`,
        },
        {
          property: "og:image",
          content: product.image.startsWith("http") ? product.image : `${site.url}${product.image}`,
        },
        { name: "twitter:title", content: `${product.name.en} — Shafa Care Clinic Amman` },
        {
          name: "twitter:description",
          content: product.description.en,
        },
      ],
      links: [
        { rel: "canonical", href: `${site.url}/products/${slug}` },
        { rel: "alternate", hrefLang: "en", href: `${site.url}/products/${slug}` },
        { rel: "alternate", hrefLang: "ar", href: `${site.url}/ar/products/${slug}` },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = (useParams as any)({}) as { slug: string };
  const { t } = useI18n();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold md:text-5xl">Product Not Found</h1>
        <p className="mt-4 text-muted-foreground">The product you're looking for doesn't exist.</p>
        <Link
          to="/products"
          className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
        >
          Browse all products
        </Link>
      </section>
    );
  }

  const { price, discount } = getDisplayPrice(product);

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="h-80 w-full rounded-2xl bg-brand-soft/50 flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.name.en}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-foreground">
                {product.category}
              </span>
              <h1 className="mt-4 text-4xl font-bold md:text-5xl">{product.name.en}</h1>
              <p className="mt-4 text-muted-foreground leading-relaxed">{product.description.en}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-brand">{price}</span>
                {discount && (
                  <span className="text-lg text-muted-foreground line-through">~{discount}~</span>
                )}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
                >
                  Book Appointment
                </Link>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.7_0.17_150)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                  WhatsApp
                </a>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  ← Back to products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
