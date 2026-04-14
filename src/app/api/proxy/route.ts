import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, rewriteRules } = body as {
      url: string;
      rewriteRules?: { from: string; to: string }[];
    };

    if (!url) {
      return NextResponse.json({ error: 'Missing URL' }, { status: 400 });
    }

    // Apply rewrite rules to the target URL before fetching
    let targetUrl = url;
    if (rewriteRules && rewriteRules.length > 0) {
      for (const rule of rewriteRules) {
        if (rule.from && rule.to !== undefined) {
          targetUrl = targetUrl.replaceAll(rule.from, rule.to);
        }
      }
    }

    // Validate the URL
    let parsed: URL;
    try {
      parsed = new URL(targetUrl);
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    // Only allow http/https
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Only HTTP/HTTPS URLs are supported' }, { status: 400 });
    }

    // Fetch the target page
    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    });

    const contentType = response.headers.get('content-type') || '';

    // For HTML content, rewrite internal links to go through our proxy
    if (contentType.includes('text/html')) {
      let html = await response.text();

      // Rewrite relative URLs to absolute so resources load
      const baseUrl = `${parsed.protocol}//${parsed.host}`;
      const basePath = parsed.pathname.substring(0, parsed.pathname.lastIndexOf('/') + 1);

      // Rewrite src and href attributes for common tags
      html = html.replace(/(src|href|action)=(["'])\/(?!\/)/g, `$1=$2${baseUrl}/`);
      html = html.replace(/(src|href|action)=(["'])(?!https?:\/\/|\/\/|#|data:|javascript:|mailto:)([^"']+)/g, `$1=$2${baseUrl}${basePath}$3`);

      // Apply user rewrite rules to the HTML content
      if (rewriteRules && rewriteRules.length > 0) {
        for (const rule of rewriteRules) {
          if (rule.from && rule.to !== undefined) {
            html = html.replaceAll(rule.from, rule.to);
          }
        }
      }

      return new NextResponse(html, {
        status: response.status,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Proxied-URL': targetUrl,
          'X-Original-URL': url,
        },
      });
    }

    // For non-HTML (images, CSS, JS, etc.), stream the raw response
    const arrayBuffer = await response.arrayBuffer();
    return new NextResponse(arrayBuffer, {
      status: response.status,
      headers: {
        'Content-Type': contentType,
        'X-Proxied-URL': targetUrl,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    if (message.includes('timeout') || message.includes('abort')) {
      return NextResponse.json({ error: 'Request timed out (15s limit)' }, { status: 504 });
    }
    console.error('Proxy error:', error);
    return NextResponse.json({ error: `Failed to fetch: ${message}` }, { status: 502 });
  }
}
