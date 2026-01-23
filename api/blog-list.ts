import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  runtime: 'nodejs',
};

export default function handler(req: VercelRequest, res: VercelResponse) {
  const articlesDir = path.join(process.cwd(), 'client/content/articles');
  const eventsDir = path.join(process.cwd(), 'client/content/events');

  try {
    const articles = getPosts(articlesDir, 'article');
    const events = getPosts(eventsDir, 'event');

    const allPosts = [...articles, ...events];

    // Sort by date inside the client usually, but we can do it here too.
    // Client sorts: articles by date, events by endDate.
    // We just return the list.

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Tag', 'blog-all, events-all');
    res.setHeader('Vary', 'x-vercel-cache-tag');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=600');

    return res.status(200).json(allPosts);
  } catch (error) {
    console.error('Error fetching blog list:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

function getPosts(dir: string, type: string) {
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir);
  return files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const filePath = path.join(dir, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data: frontmatter } = matter(fileContent);
      const slug = file.replace('.mdx', '');
      return {
        slug,
        id: slug, // Client uses id
        type,
        ...frontmatter,
      };
    });
}
