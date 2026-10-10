import { Router } from "./md-router.js";
import Layout from "../components/layout/Layout.js";
import WishlistPage from "../pages/WishlistPage.js";
import HomePage from "../pages/HomePage.js";
import ShopPage from "../pages/ShopPage.js";
import ProductPage from "../pages/ProductPage.js";
import CartPage from "../pages/CartPage.js";
import AboutPage from "../pages/AboutPage.js";
import LoginPage from "../pages/LoginPage.js";
import RegisterPage from "../pages/RegisterPage.js";
import CreateProductPage from "../pages/CreateProductPage.js";
import EditProductPage from "../pages/EditProductPage.js";
import { authGuard } from "../guards/authGuard.js";
import { adminGuard } from "../guards/adminGuard.js";
import { routeManifest } from "./manifest.js";

const pages = { "/": HomePage, "/shop": ShopPage, "/product/:slug": ProductPage, "/wishlist": WishlistPage, "/cart": CartPage, "/about": AboutPage, "/login": LoginPage, "/register": RegisterPage, "/admin": CreateProductPage, "/admin/product/:slug/edit": EditProductPage };
const guarded = new Set(["/wishlist", "/cart"]);
const admin = new Set(["/admin", "/admin/product/:slug/edit"]);

export function registerRoutes() {
  Router.setConfig({ appName: "Marsdove" });
  for (const meta of routeManifest) {
    if (meta.redirect) { Router.register(meta.path, () => null, { redirect: meta.redirect }); continue; }
    const page = pages[meta.path];
    if (!page) continue;
    const guards = [];
    if (guarded.has(meta.path)) guards.push(authGuard);
    if (admin.has(meta.path)) guards.push(adminGuard);
    Router.register(meta.path, page, { ...meta, guards, layout: Layout });
  }
}
