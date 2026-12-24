const WINDOW_SECONDS = 60;
const MAX_REQUESTS_PER_WINDOW = 15;
const CONTRIB_TTL_SECONDS = 21600;

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Expose-Headers': 'X-RateLimit-Remaining',
  };
}

async function handleContributions(env, headers) {
  const cache = caches.default;
  const cacheKey = new Request('https://contributions-cache.internal/m-ahmad-butt');
  const cached = await cache.match(cacheKey);
  if (cached) {
    const body = await cached.text();
    return new Response(body, {
      status: 200,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${CONTRIB_TTL_SECONDS}`,
        'X-Cache': 'HIT',
      },
    });
  }

  if (!env.GITHUB_TOKEN) {
    return new Response(JSON.stringify({ detail: 'GITHUB_TOKEN not configured' }), {
      status: 503,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }

  const ghResp = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'ahmad-portfolio-worker',
    },
    body: JSON.stringify({
      query:
        '{ user(login: "m-ahmad-butt") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount date contributionLevel } } } } } }',
    }),
  });

  if (!ghResp.ok) {
    return new Response(JSON.stringify({ detail: 'GitHub API error' }), {
      status: ghResp.status,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }

  const data = await ghResp.json();
  const calendar = data?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) {
    return new Response(JSON.stringify({ detail: 'Invalid GitHub response' }), {
      status: 502,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }

  const payload = JSON.stringify(calendar);
  await cache.put(
    cacheKey,
    new Response(payload, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${CONTRIB_TTL_SECONDS}`,
      },
    })
  );

  return new Response(payload, {
    status: 200,
    headers: {
      ...headers,
      'Content-Type': 'application/json',
      'Cache-Control': `public, max-age=${CONTRIB_TTL_SECONDS}`,
      'X-Cache': 'MISS',
    },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '*';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (url.pathname === '/contributions' && request.method === 'GET') {
      return handleContributions(env, headers);
    }

    if (url.pathname !== '/chat' || request.method !== 'POST') {
      return new Response(JSON.stringify({ detail: 'Not found' }), {
        status: 404,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    const cache = caches.default;
    const rateKey = new Request(`https://rate-limit.internal/${clientIp}`);
    const cached = await cache.match(rateKey);
    let count = 0;

    if (cached) {
      const data = await cached.json();
      count = data.count || 0;
    }

    if (count >= MAX_REQUESTS_PER_WINDOW) {
      return new Response(
        JSON.stringify({ detail: 'Rate limit exceeded. Please wait 60 seconds.' }),
        {
          status: 429,
          headers: {
            ...headers,
            'Content-Type': 'application/json',
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    const nextCount = count + 1;
    await cache.put(
      rateKey,
      new Response(JSON.stringify({ count: nextCount }), {
        headers: { 'Cache-Control': `max-age=${WINDOW_SECONDS}` },
      })
    );

    const body = await request.text();
    if (body.length > 8192) {
      return new Response(JSON.stringify({ detail: 'Payload too large.' }), {
        status: 413,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const upstream = await fetch(`${env.MODAL_AGENT_URL.replace(/\/$/, '')}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Worker-Secret': env.WORKER_PROXY_SECRET || '',
      },
      body,
    });

    const upstreamBody = await upstream.text();
    return new Response(upstreamBody, {
      status: upstream.status,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
        'X-RateLimit-Remaining': String(Math.max(0, MAX_REQUESTS_PER_WINDOW - nextCount)),
      },
    });
  },
};
