
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const u = url.searchParams.get('u');
    if (!u) {
      return new Response(JSON.stringify({ error: 'Missing url (u) query parameter' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    let parsed: URL;
    try {
      parsed = new URL(u);
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid URL' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return new Response(JSON.stringify({ error: 'Unsupported protocol' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const upstream = await fetch(u, { method: 'GET' });
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: 'Upstream fetch failed', status: upstream.status }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    }

    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    const buffer = await upstream.arrayBuffer();

    const headers = new Headers();
    headers.set('Content-Type', contentType);
    headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=86400');
    headers.set('Access-Control-Allow-Origin', '*');

    return new Response(Buffer.from(buffer), { status: 200, headers });
  } catch (error: unknown) {
    return new Response(JSON.stringify({ error: 'Image proxy error', detail: String(error) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
