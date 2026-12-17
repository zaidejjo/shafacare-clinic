import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import { products, getProductsByCategory, getDisplayPrice } from "@/data/products";

const slug = "aesthetics";
const serviceKey = "aesthetics";

export const Route = createFileRoute("/$lang/services/aesthetics")({
  head: ({ params }) => ({
    meta: [
      {
        title:
          params.lang === "ar"
            ? "التجميل في عمّان — عيادة شفا الطبية"
            : "Aesthetics in Amman — Shafa Care Clinic",
      },
      {
        name: "description",
        content:
          params.lang === "ar"
            ? "تقدّم عيادة شفا الطبية علاجات تجميلية غير جراحية متقدمة في عمّان: منشطات البشرة، وعلاج الشعر، والبلازما، والميزوثيرابي."
            : "Advanced non-surgical aesthetics in Amman: skin boosters, hair therapy, plasma & mesotherapy at Shafa Care Clinic.",
      },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content:
          params.lang === "ar"
            ? "التجميل — عيادة شفا الطبية عمّان"
            : "Aesthetics — Shafa Care Clinic Amman",
      },
      {
        property: "og:description",
        content:
          params.lang === "ar"
            ? "علاجات تجميلية متقدمة في عمّان: منشطات البشرة، وعلاج الشعر، والبلازما، والميزوثيرابي في عيادة شفا."
            : "Advanced non-surgical aesthetics in Amman: skin boosters, hair therapy, plasma & mesotherapy at Shafa Care Clinic.",
      },
      { property: "og:url", content: `${site.url}/${params.lang}/services/${slug}` },
      {
        name: "twitter:title",
        content:
          params.lang === "ar"
            ? "التجميل — عيادة شفا الطبية عمّان"
            : "Aesthetics — Shafa Care Clinic Amman",
      },
      {
        name: "twitter:description",
        content:
          params.lang === "ar"
            ? "علاجات تجميلية متقدمة في عمّان: منشطات البشرة، وعلاج الشعر، والبلازما، والميزوثيرابي."
            : "Advanced non-surgical aesthetics in Amman: skin boosters, hair therapy, plasma & mesotherapy at Shafa Care Clinic.",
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
  const s = t.services.items[serviceKey];
  const categoryProducts = getProductsByCategory("skin-boosters");
  const treatmentProducts = getProductsByCategory("treatments");

  const name = (p: { en: string; ar: string }) => (lang === "ar" ? p.ar : p.en);
  const desc = (p: { en: string; ar: string }) => (lang === "ar" ? p.ar : p.en);

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
            <Sparkles className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-4xl font-bold md:text-5xl">{s.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{s.desc}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-border/60 bg-card p-8 md:p-12">
            <h2 className="text-2xl font-bold">
              {lang === "ar" ? "التجميل غير الجراحي المتقدم" : "Advanced Non-Surgical Aesthetics"}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {lang === "ar"
                ? "تقدم مؤسسة التجميل لدينا أحدث العلاجات غير الغازية لتعزيز جمالك الطبيعي. بدءًا من منشطات البشرة مثل إيجل 40 وبايو لايف، وصولاً إلى علاج الشعر المتقدم بالبلازما والميزوثيرابي، نساعدك على الظهور والشعور بأفضل حال."
                : "Our aesthetics department offers cutting-edge, non-invasive treatments to enhance your natural beauty. From skin boosters like Ejal 40 and BioLife to advanced hair therapy with plasma and mesotherapy, we help you look and feel your best."}
            </p>
            <h3 className="mt-8 text-xl font-semibold">
              {lang === "ar" ? "المنتجات ذات الصلة" : "Related Products"}
            </h3>
            <div className="mt-4 space-y-3">
              {categoryProducts.map((p) => {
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
        </div>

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
      </section>
    </>
  );
}
