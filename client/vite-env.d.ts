/// <reference types="vite/client" />

declare const __BUILD_TIMESTAMP__: string;

declare module '*.mdx' {
    import { JSX } from 'preact';
    export const frontmatter: any;
    export default function MDXContent(props: any): JSX.Element;
}

interface Window {
  __MANIFEST?: {
    name?: string;
    short_name?: string;
    description?: string;
    theme_color?: string;
    background_color?: string;
    display?: string;
    start_url?: string;
    scope?: string;
    icons?: Array<{
      src: string;
      sizes: string;
      type: string;
      purpose: string;
    }>;
  };
  __MANIFEST_LOADED?: boolean;
}

interface Navigator {
  standalone?: boolean;
}