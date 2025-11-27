/// <reference types="vite/client" />

declare module '*.mdx' {
    import { JSX } from 'preact';
    export const frontmatter: any;
    export default function MDXContent(props: any): JSX.Element;
}
