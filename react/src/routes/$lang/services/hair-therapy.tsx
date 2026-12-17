import { createFileRoute, Link } from "@tanstack/react-router";
import { Droplets, Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import { products, getProductsByCategory, getDisplayPrice } from "@/data/products";

const slug = "hair-therapy";

export const Route = createFileRoute("/$lang/services/hair-therapy")({
  head: ({ params }) => ({
    meta: [
      {
        title:
          params.lang === "ar"
            ? "علاج الشعر بلازما وميزوثيرابي في عمّان — عيادة شفا"
            : "Hair Therapy Plasma & Meso in Amman — Shafa Care Clinic",
      },
      {
        name: "description",
        content:
          params.lang === "ar"
            ? "علاج الشعر المتقدم بالبلازما والميزوثيرابي في عمّان — تعزيز نمو الشعر وصحة فروة الرأس مع علاج غير جراحي احترافي."
            : "Advanced hair therapy with plasma and mesotherapy in Amman — promoting hair growth and scalp health with professional, non-surgical treatment.",
      },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content:
          params.lang === "ar"
            ? "علاج الشعر — عيادة شفا الطبية عمّان"
            : "Hair Therapy — Shafa Care Clinic Amman",
      },
      {
        property: "og:description",
        content:
          params.lang === "ar"
            ? "علاج الشعر المتقدم بالبلازما والميزوثيرابي في عمّان — تعزيز نمو الشعر وصحة فروة الرأس مع علاج غير جراحي احترافي."
            : "Advanced hair therapy with plasma and mesotherapy in Amman — promoting hair growth and scalp health with professional, non-surgical treatment.",
      },
      { property: "og:url", content: `${site.url}/${params.lang}/services/${slug}` },
      {
        name: "twitter:title",
        content:
          params.lang === "ar"
            ? "علاج الشعر — عيادة شفا الطبية عمّان"
            : "Hair Therapy — Shafa Care Clinic Amman",
      },
      {
        name: "twitter:description",
        content:
          params.lang === "ar"
            ? "علاج الشعر المتقدم بالبلازما والميزوثيرابي في عمّان."
            : "Advanced hair therapy with plasma and mesotherapy in Amman.",
      },
    ],
    links: [
      { rel: "canonical", href: `${site.url}/${params.lang}/services/${slug}` },
      { rel: "alternate", hrefLang: "x-default", href: `${site.url}/en/services/${slug}` },
      { rel: "alternate", hrefLang: "en", href: `${site.url}/en/services/${slug}` },
      { rel: "alternate", hrefLang: "ar", href: `${site.url}/ar/services/${slug}` },
    ],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { t, lang } = useI18n();
  const treatmentProducts = getProductsByCategory("treatments");

  const name = (p: { en: string; ar: string }) => (lang === "ar" ? p.ar : p.en);

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
            <Droplets className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            {lang === "ar" ? "علاج الشعر بلازما وميزوثيرابي" : "Hair Therapy — Plasma & Meso"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {lang === "ar"
              ? "علاج الشعر المتقدم بالبلازما والميزوثيرابي في عمّان — تعزيز نمو الشعر وصحة فروة الرأس مع علاج غير جراحي احترافي."
              : "Advanced hair therapy with plasma and mesotherapy in Amman — promoting hair growth and scalp health with professional, non-surgical treatment."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="text-2xl font-bold">
            {lang === "ar" ? "علاج الشعر المتقدم" : "Advanced Hair Therapy"}
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "يجمع علاج الشعر لدينا بين البلازما والميزوثيرابي لتحفيز نمو الشعر، وتحسين صحة فروة الرأس، وتقليل تساقط الشعر. هذا العلاج غير الجراحي مناسب للرجال والنساء الذين يعانون من تساقط الشعر أو المراحل المبكرة من الصلع."
              : "Our hair therapy combines plasma and mesotherapy to stimulate hair growth, improve scalp health, and reduce hair loss. This non-surgical treatment is suitable for both men and women experiencing thinning hair or early-stage hair loss."}
          </p>
          <h3 className="mt-8 text-xl font-semibold">
            {lang === "ar" ? "المنتجات ذات الصلة" : "Related Products"}
          </h3>
          <div className="mt-4 space-y-3">
            {treatmentProducts.map((p) => {
              const { price, discount } = getDisplayPrice(p);
              return (
                <div key={p.slug} className="flex items-start gap-3 text-sm">
                  <span className="text-muted-foreground">•</span>
                  <div>
                    <div className="font-medium">{name(p.name)}</div>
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
          to={`/${lang}/contact` as string}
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
          to={`/${lang}/services` as string}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
        >
          ← {lang === "ar" ? "العودة إلى جميع الخدمات" : "Back to all services"}
        </Link>
      </div>
    </>
  );
}
