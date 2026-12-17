import productsData from "./products.json";

export interface ProductCategory {
  key: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
}

export interface Product {
  slug: string;
  name: { en: string; ar: string };
  category: string;
  description: { en: string; ar: string };
  basePrice: number;
  discountPrice: number | null;
  discountEnabled: boolean;
  image: string;
  featured: boolean;
}

export interface ProductsData {
  categories: ProductCategory[];
  products: Product[];
}

export const products: ProductsData = productsData as ProductsData;

export function getProductBySlug(slug: string): Product | undefined {
  return products.products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryKey: string): Product[] {
  return products.products.filter((p) => p.category === categoryKey);
}

export function getCategoryByKey(key: string): ProductCategory | undefined {
  return products.categories.find((c) => c.key === key);
}

export function formatPrice(price: number): string {
  return `${price} JD`;
}

export function getDisplayPrice(product: Product): { price: string; discount?: string } {
  const base = formatPrice(product.basePrice);
  if (product.discountEnabled && product.discountPrice !== null) {
    return { price: formatPrice(product.discountPrice), discount: base };
  }
  return { price: base };
}
