import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  runtime: 'nodejs',
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { slug } = req.query;

  if (!slug || Array.isArray(slug)) {
    return res.status(400).json({ error: 'Missing or invalid slug' });
  }

  // Define paths
  const articlesDir = path.join(process.cwd(), 'client/content/articles');
  const eventsDir = path.join(process.cwd(), 'client/content/events');

  let filePath = path.join(articlesDir, `${slug}.mdx`);
  let type = 'article';

  if (!fs.existsSync(filePath)) {
    filePath = path.join(eventsDir, `${slug}.mdx`);
    type = 'event';
  }

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Post not found' });
  }

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data: frontmatter, content } = matter(fileContent);

    // Remove imports from content to avoid runtime errors on client
    // Simple regex to remove lines starting with import
    const cleanContent = content.replace(/^import\s+.*$/gm, '');

    const { serialize } = await import('next-mdx-remote/serialize'); 
    const mdxSource = await serialize(cleanContent);

    const cacheTag = `blog-${slug}`;
    const finalTag = type === 'article' ? `blog-${slug}` : `events-${slug}`;

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Tag', finalTag);
    res.setHeader('Vary', 'x-vercel-cache-tag');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=600');

    return res.status(200).json({
      slug,
      type,
      frontmatter,
      content: cleanContent,
      mdxSource
    });
  } catch (error) {
    console.error('Error reading post:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
