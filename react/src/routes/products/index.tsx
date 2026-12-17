import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site-config";
import {
  products,
  getCategoryByKey,
  getProductsByCategory,
  getDisplayPrice,
} from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Shafa Care Clinic | Skin Boosters & Treatments" },
      {
        name: "description",
        content:
          "Browse Shafa Care Clinic products in Amman: skin boosters (Ejal 40, BioLife) and aesthetic treatments. Professional skincare with transparent pricing.",
      },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "Products — Shafa Care Clinic Amman",
      },
      {
        property: "og:description",
        content:
          "Skincare products and aesthetic treatments in Amman: Ejal 40, BioLife skin boosters, and more at Shafa Care Clinic.",
      },
      { property: "og:url", content: `${site.url}/products` },
      { name: "twitter:title", content: "Products — Shafa Care Clinic Amman" },
      {
        name: "twitter:description",
        content: "Skincare products and aesthetic treatments in Amman.",
      },
    ],
    links: [
      { rel: "canonical", href: `${site.url}/products` },
      { rel: "alternate", hrefLang: "en", href: `${site.url}/products` },
      { rel: "alternate", hrefLang: "ar", href: `${site.url}/products` },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { t } = useI18n();

  return (
    <>
      <section className="border-b border-border/60 bg-brand-soft/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-foreground">
            Products
          </span>
          <h1 className="mt-5 text-4xl font-bold md:text-5xl">Clinic Products</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Professional skincare and aesthetic treatments available at Shafa Care Clinic in Amman.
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
                <h2 className="text-2xl font-bold mb-6 text-center">{category.title.en}</h2>
                <p className="mb-8 text-muted-foreground">{category.description.en}</p>
                <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
                  {categoryProducts.map((product) => {
                    const { price, discount } = getDisplayPrice(product);
                    return (
                      <Link
                        key={product.slug}
                        to={`/products/${product.slug}` as string}
                        className="group rounded-2xl border border-border/60 bg-card p-6 transition hover:shadow-md"
                      >
                        <div className="h-48 w-full rounded-xl bg-brand-soft/50 mb-4 flex items-center justify-center overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name.en}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="text-lg font-semibold">{product.name.en}</h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {product.description.en}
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
          to="/contact"
          className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90"
        >
          {t.actions.book}
        </Link>
      </div>
    </>
  );
}
