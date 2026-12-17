import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/$lang/products")({
  component: ProductsLayout,
});

function ProductsLayout() {
  return <Outlet />;
}
