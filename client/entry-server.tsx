import { renderToString } from "preact-render-to-string";
import { StaticRouter } from "react-router-dom";
import { AppShell, preloadRoute } from "./App";
import {
  HeadProvider,
  type HeadCollector,
  type ResolvedDocumentHead,
} from "./hooks/useDocumentHead";
import { getAllBlogSlugs, getAllRecipeSlugs } from "./lib/content";

export interface PrerenderResult {
  html: string;
  head: ResolvedDocumentHead | null;
}

export async function renderRoute(url: string): Promise<PrerenderResult> {
  await preloadRoute(url);

  const collector: HeadCollector = { head: null };

  const html = renderToString(
    <HeadProvider collector={collector}>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </HeadProvider>,
  );

  return {
    html,
    head: collector.head,
  };
}

export function getDiscoveredDynamicRoutes(): {
  blogSlugs: string[];
  recipeSlugs: string[];
} {
  return {
    blogSlugs: getAllBlogSlugs(),
    recipeSlugs: getAllRecipeSlugs(),
  };
}
