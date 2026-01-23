

export const config = {
  runtime: 'edge',
};

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { tag } = await req.json();

    if (!tag) {
      return new Response(JSON.stringify({ error: 'Missing tag' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const projectId = process.env.VERCEL_PROJECT_ID;
    const teamId = process.env.VERCEL_TEAM_ID;
    const token = process.env.VERCEL_TOKEN;

    if (!projectId || !token) {
        // Log error but don't expose env var status to public
        console.error("Missing Vercel environment variables");
        return new Response(JSON.stringify({ error: 'Server configuration error' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    const queryParams = new URLSearchParams();
    if (teamId) queryParams.set('teamId', teamId);

    const response = await fetch(
      `https://api.vercel.com/v1/edge-config/projects/${projectId}/cache/purge-tags?${queryParams.toString()}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tags: [tag] }),
      }
    );

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Vercel Purge API Error:", errorText);
        return new Response(JSON.stringify({ error: 'Failed to purge cache', details: errorText }), {
            status: response.status,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify({ success: true, purged: [tag] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
      },
    });

  } catch (error) {
    console.error("Revalidate Error:", error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
