import { hydrate, render } from "preact";
import App, { preloadRoute } from "./App";
import "./global.css";

async function mountApp() {
  const root = document.getElementById("root");
  if (!root) return;

  // Preload the active route chunk (and MDX post if applicable) before hydrating
  // so the first client render matches the prerendered DOM with zero Loading flash.
  await preloadRoute(window.location.pathname);

  const hasPrerenderedDom =
    root.hasChildNodes() &&
    !root.querySelector(".loading-fallback") &&
    root.innerHTML.trim() !== "<!--app-html-->";

  if (hasPrerenderedDom) {
    hydrate(<App />, root);
  } else {
    render(<App />, root);
  }
}

mountApp();
