import { createFileRoute, Link } from "@tanstack/react-router";
import { Droplets, Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import { products, getProductsByCategory, getDisplayPrice } from "@/data/products";

const slug = "hair-therapy";
const title = "Hair Therapy — Plasma & Meso";
const desc =
  "Advanced hair therapy with plasma and mesotherapy in Amman — promoting hair growth and scalp health with professional, non-surgical treatment.";
const ogDesc = "Hair therapy with plasma & mesotherapy in Amman at Shafa Care Clinic.";

export const Route = createFileRoute("/services/hair-therapy")({
  head: () => ({
    meta: [
      { title: "Hair Therapy Plasma & Meso in Amman — Shafa Care Clinic" },
      { name: "description", content: desc },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Hair Therapy — Shafa Care Clinic Amman" },
      { property: "og:description", content: ogDesc },
      { property: "og:url", content: `${site.url}/services/${slug}` },
      { name: "twitter:title", content: "Hair Therapy — Shafa Care Clinic Amman" },
      { name: "twitter:description", content: ogDesc },
    ],
    links: [
      { rel: "canonical", href: `${site.url}/services/${slug}` },
      { rel: "alternate", hrefLang: "en", href: `${site.url}/services/${slug}` },
      { rel: "alternate", hrefLang: "ar", href: `${site.url}/services/${slug}` },
    ],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { t } = useI18n();
  const treatmentProducts = getProductsByCategory("treatments");

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
            <Droplets className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-4xl font-bold md:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{desc}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="text-2xl font-bold">Advanced Hair Therapy</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our hair therapy combines plasma and mesotherapy to stimulate hair growth, improve scalp
            health, and reduce hair loss. This non-surgical treatment is suitable for both men and
            women experiencing thinning hair or early-stage hair loss.
          </p>
          <h3 className="mt-8 text-xl font-semibold">Related Products</h3>
          <div className="mt-4 space-y-3">
            {treatmentProducts.map((p) => {
              const { price, discount } = getDisplayPrice(p);
              return (
                <div key={p.slug} className="flex items-start gap-3 text-sm">
                  <span className="text-muted-foreground">•</span>
                  <div>
                    <div className="font-medium">{p.name.en}</div>
                    <div className="text-muted-foreground">
                      {discount ? `~${discount}~` : ""} {price}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
        >
          <Phone className="h-4 w-4" /> {t.actions.book}
        </Link>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.7_0.17_150)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
        </a>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
        >
          ← Back to all services
        </Link>
      </div>
    </>
  );
}
