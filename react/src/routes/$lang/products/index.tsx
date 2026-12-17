import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import {
  products,
  getCategoryByKey,
  getProductsByCategory,
  getDisplayPrice,
} from "@/data/products";

export const Route = createFileRoute("/$lang/products/")({
  head: ({ params }) => ({
    meta: [
      {
        title:
          params.lang === "ar"
            ? "المنتجات — عيادة شفا الطبية | منشطات البشرة والعلاجات"
            : "Products — Shafa Care Clinic | Skin Boosters & Treatments",
      },
      {
        name: "description",
        content:
          params.lang === "ar"
            ? "تصفّح منتجات عيادة شفا الطبية في عمّان: منشطات البشرة (إيجل 40، بايو لايف) والعلاجات التجميلية. رعاية جلدية احترافية مع أسعار شفافة."
            : "Browse Shafa Care Clinic products in Amman: skin boosters (Ejal 40, BioLife) and aesthetic treatments. Professional skincare with transparent pricing.",
      },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content:
          params.lang === "ar"
            ? "المنتجات — عيادة شفا الطبية عمّان"
            : "Products — Shafa Care Clinic Amman",
      },
      {
        property: "og:description",
        content:
          params.lang === "ar"
            ? "منتجات العناية بالبشرة والعلاجات التجميلية في عمّان: إيجل 40، بايو لايف لمستحضرات البشرة، والمزيد في عيادة شفا."
            : "Skincare products and aesthetic treatments in Amman: Ejal 40, BioLife skin boosters, and more at Shafa Care Clinic.",
      },
      { property: "og:url", content: `${site.url}/${params.lang}/products` },
      {
        name: "twitter:title",
        content:
          params.lang === "ar"
            ? "المنتجات — عيادة شفا الطبية عمّان"
            : "Products — Shafa Care Clinic Amman",
      },
      {
        name: "twitter:description",
        content:
          params.lang === "ar"
            ? "منتجات العناية بالبشرة والعلاجات التجميلية في عمّان."
            : "Skincare products and aesthetic treatments in Amman.",
      },
    ],
    links: [
      { rel: "canonical", href: `${site.url}/${params.lang}/products` },
      { rel: "alternate", hrefLang: "x-default", href: `${site.url}/en/products` },
      { rel: "alternate", hrefLang: "en", href: `${site.url}/en/products` },
      { rel: "alternate", hrefLang: "ar", href: `${site.url}/ar/products` },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { t, lang } = useI18n();

  const title = (p: { en: string; ar: string }) => (lang === "ar" ? p.ar : p.en);
  const desc = (p: { en: string; ar: string }) => (lang === "ar" ? p.ar : p.en);

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-foreground">
            {t.nav.products}
          </span>
          <h1 className="mt-5 text-4xl font-bold md:text-5xl">
            {lang === "ar" ? "منتجات العيادة" : "Clinic Products"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {lang === "ar"
              ? "منتجات العناية بالبشرة والعلاجات التجميلية المتاحة في عيادة شفا الطبية في عمّان."
              : "Professional skincare and aesthetic treatments available at Shafa Care Clinic in Amman."}
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="mx-auto max-w-6xl">
          {products.categories.map((category) => {
            const categoryProducts = getProductsByCategory(category.key);
            if (categoryProducts.length === 0) return null;
            return (
              <div key={category.key} className="mb-16">
                <h2 className="text-2xl font-bold mb-6">{title(category.title)}</h2>
                <p className="mb-8 text-muted-foreground">{desc(category.description)}</p>
                <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
                  {categoryProducts.map((product) => {
                    const { price, discount } = getDisplayPrice(product);
                    return (
                      <Link
                        key={product.slug}
                        to={`/${lang}/products/${product.slug}`}
                        className="group rounded-2xl border border-border/60 bg-card p-6 transition hover:shadow-md"
                      >
                        <div className="h-48 w-full rounded-xl bg-brand-soft/50 mb-4 flex items-center justify-center overflow-hidden">
                          <img
                            src={product.image}
                            alt={title(product.name)}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="text-lg font-semibold">{title(product.name)}</h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {desc(product.description)}
                        </p>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-lg font-bold text-brand">{price}</span>
                          {discount && (
                            <span className="text-sm text-muted-foreground line-through">
                              ~{discount}~
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mx-auto mt-16 max-w-2xl text-center">
        <Link
          to={`/${lang}/contact`}
          className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
        >
          {t.actions.book}
        </Link>
      </div>
    </>
  );
}
