import { render } from "preact";
import App from "./App";
import "./global.css";

async function preloadInitialRoute(pathname: string): Promise<void> {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  try {
    if (cleanPath === "/menu") {
      await import("./pages/Menu");
    } else if (cleanPath === "/wine") {
      await import("./pages/Wine");
    } else if (cleanPath === "/farm") {
      await import("./pages/Farm");
    } else if (cleanPath === "/spaces") {
      await import("./pages/Spaces");
    } else if (cleanPath === "/giftcard") {
      await import("./pages/GiftCard");
    } else if (cleanPath === "/blog") {
      await import("./pages/Blog");
    } else if (cleanPath.startsWith("/blog/")) {
      await import("./pages/BlogPost");
    } else if (cleanPath === "/recipes") {
      await import("./pages/Recipes");
    } else if (cleanPath.startsWith("/recipes/")) {
      await import("./pages/RecipePost");
    } else if (cleanPath === "/faq") {
      await import("./pages/Faq");
    }
  } catch {
    // Fallback to normal lazy rendering if preload fails
  }
}

async function mount() {
  const root = document.getElementById("root");
  if (!root) return;

  await preloadInitialRoute(window.location.pathname);
  root.replaceChildren();
  render(<App />, root);
}

mount();
