export const config = {
  runtime: 'edge',
};

export default function handler(req: Request) {
  return new Response(JSON.stringify({
    heroTitle: "Authentic French Bistro in Naples Florida",
    heroSubtitle: "Cariot Family · Since 1999"
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Tag': 'home',
      'Vary': 'x-vercel-cache-tag',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
    },
  });
}
