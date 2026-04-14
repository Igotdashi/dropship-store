import { NextRequest, NextResponse } from 'next/server';
import { proxyTargets, allowedOrigins, maxBodySize } from '@/lib/proxy-config';

// ────────────────────────────────────────────────────────────
// API Proxy  –  /api/proxy/<target>/<upstream-path>
//
// Examples:
//   POST /api/proxy/shadow/v1/generate   →  PROXY_SHADOW_PC_URL/v1/generate
//   GET  /api/proxy/supabase/rest/v1/users → SUPABASE_URL/rest/v1/users
//   GET  /api/proxy/api/data              →  PROXY_GENERIC_URL/data
// ────────────────────────────────────────────────────────────

/** Headers that must not be forwarded upstream */
const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'host',
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed =
    allowedOrigins.includes('*') || (origin && allowedOrigins.includes(origin));

  return {
    'Access-Control-Allow-Origin': allowed && origin ? origin : allowedOrigins[0],
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Max-Age': '86400',
  };
}

// ── Preflight ──────────────────────────────────────────────
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request.headers.get('origin')),
  });
}

// ── Handler for every method ──────────────────────────────
async function handler(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const origin = request.headers.get('origin');
  const cors = corsHeaders(origin);

  // 1. Parse target + remaining path
  const segments = params.path;
  if (!segments || segments.length === 0) {
    return NextResponse.json(
      {
        error: 'Missing proxy target',
        usage: '/api/proxy/<target>/[...path]',
        available_targets: Object.keys(proxyTargets),
      },
      { status: 400, headers: cors }
    );
  }

  const targetName = segments[0];
  const target = proxyTargets[targetName];

  if (!target) {
    return NextResponse.json(
      {
        error: `Unknown proxy target: "${targetName}"`,
        available_targets: Object.keys(proxyTargets),
        hint: 'Configure targets via environment variables. See .env.example.',
      },
      { status: 404, headers: cors }
    );
  }

  // 2. Check allowed methods
  if (target.methods && !target.methods.includes(request.method)) {
    return NextResponse.json(
      { error: `Method ${request.method} not allowed for target "${targetName}"` },
      { status: 405, headers: cors }
    );
  }

  // 3. Build upstream URL
  const upstreamPath = segments.slice(1).join('/');
  const upstreamUrl = new URL(upstreamPath, target.upstream.replace(/\/$/, '') + '/');

  // Forward query params
  request.nextUrl.searchParams.forEach((value, key) => {
    upstreamUrl.searchParams.append(key, value);
  });

  // 4. Build headers to forward
  const forwardHeaders = new Headers();
  request.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) {
      forwardHeaders.set(key, value);
    }
  });

  // Inject server-side auth headers (overrides anything the client sent)
  if (target.headers) {
    for (const [key, value] of Object.entries(target.headers)) {
      forwardHeaders.set(key, value);
    }
  }

  // 5. Read body (for non-GET/HEAD)
  let body: ArrayBuffer | null = null;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    body = await request.arrayBuffer();
    if (body.byteLength > maxBodySize) {
      return NextResponse.json(
        { error: `Request body too large (max ${maxBodySize} bytes)` },
        { status: 413, headers: cors }
      );
    }
  }

  // 6. Forward to upstream
  try {
    const upstreamResponse = await fetch(upstreamUrl.toString(), {
      method: request.method,
      headers: forwardHeaders,
      body,
      cache: 'no-store',
    });

    // 7. Build response, stripping hop-by-hop headers
    const responseHeaders = new Headers();
    upstreamResponse.headers.forEach((value, key) => {
      if (!HOP_BY_HOP.has(key.toLowerCase())) {
        responseHeaders.set(key, value);
      }
    });

    // Add CORS headers
    for (const [key, value] of Object.entries(cors)) {
      responseHeaders.set(key, value);
    }

    return new NextResponse(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error(`[proxy] Error forwarding to ${targetName}:`, error);
    return NextResponse.json(
      {
        error: 'Upstream request failed',
        target: targetName,
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 502, headers: cors }
    );
  }
}

// Export all HTTP methods
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;

// Ensure this runs on the edge-compatible Node runtime on Vercel
export const runtime = 'nodejs';
// No caching for proxy responses
export const dynamic = 'force-dynamic';
