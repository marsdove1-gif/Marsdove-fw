/**
 * Application route metadata. This file intentionally contains no DOM/page imports,
 * so the Node server can use it for SEO and social previews.
 */
export const routeManifest = [
  { path: "/", title: "Marsdove Furniture | Premium Furniture Nigeria", description: "Discover premium modern furniture for Nigerian homes and offices. Shop sofas, tables, wardrobes, beds, and timeless interior pieces from Marsdove." },
  { path: "/shop", title: "Shop Premium Furniture | Marsdove", description: "Browse premium furniture collections including sofas, beds, wardrobes, dining tables, and custom interior pieces designed for modern living." },
  { path: "/product/:slug", title: ctx => ctx.product?.name ? `${ctx.product.name} | Marsdove Furniture` : (ctx.params.slug ? `${formatSlug(ctx.params.slug)} | Marsdove Furniture` : "Product Details | Marsdove Furniture"), description: ctx => ctx.product?.description || "Explore premium furniture details, specifications, pricing, and custom options from Marsdove.", image: ctx => ctx.product?.images?.[0] || "/images/icons/web-app-manifest-512x512.png", data: "product" },
  { path: "/wishlist", title: "Wishlist | Marsdove", description: "Save furniture you love and revisit them anytime.", private: true },
  { path: "/cart", title: "Your Shopping Cart | Marsdove", description: "Review your selected furniture items, quantities, and order details before checkout.", private: true },
  { path: "/login", title: "Login | Marsdove", description: "Login to your Marsdove account to manage orders, wishlist, and premium furniture purchases." },
  { path: "/register", title: "Create Account | Marsdove", description: "Create your Marsdove account to shop premium furniture, manage orders, and enjoy a personalized experience." },
  { path: "/about", title: "About Marsdove Furniture", description: "Learn about Marsdove's mission, craftsmanship, premium furniture philosophy, and dedication to elegant modern living." },
  { path: "/admin", title: "Admin Dashboard | Marsdove", description: "Manage products, inventory and store operations.", private: true },
  { path: "/admin/product/:slug/edit", title: "Edit Product | Marsdove", description: "Update product details, pricing, inventory and media for Marsdove store products.", private: true },
  { path: "/index.html", redirect: "/" }
];
function formatSlug(value) { return decodeURIComponent(value).replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()); }
export function getRouteMeta(pathname) {
  const clean = pathname.split("?")[0].replace(/\/$/, "") || "/";
  return routeManifest.find(r => r.path === clean) || routeManifest.find(r => {
    const a=r.path.split("/").filter(Boolean), b=clean.split("/").filter(Boolean);
    return a.length===b.length && a.every((x,i)=>x.startsWith(":")||x===b[i]);
  }) || null;
}
export function routeParams(pattern, pathname) {
  const a=pattern.split("/").filter(Boolean), b=pathname.split("/").filter(Boolean), out={};
  if(a.length!==b.length) return out;
  a.forEach((x,i)=>{ if(x.startsWith(":")) out[x.slice(1)] = decodeURIComponent(b[i]); });
  return out;
}
