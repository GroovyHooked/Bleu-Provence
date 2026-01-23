import menuData from '../client/data/menu.json';

export const config = {
  runtime: 'edge',
};

export default function handler(request: Request) {
  return new Response(JSON.stringify(menuData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Tag': 'menu',
      'Vary': 'x-vercel-cache-tag', // Important for purging
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
    },
  });
}
