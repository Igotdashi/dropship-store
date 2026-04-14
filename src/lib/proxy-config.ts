/**
 * API Proxy Configuration
 *
 * Defines allowed upstream targets and their auth headers.
 * Add your Shadow PC or other backends here once you have the URL.
 */

export interface ProxyTarget {
  /** Base URL to forward requests to */
  upstream: string;
  /** Headers injected server-side (API keys, auth tokens) — never sent to client */
  headers?: Record<string, string>;
  /** Allowed HTTP methods (defaults to all) */
  methods?: string[];
  /** Optional path prefix to strip before forwarding */
  stripPrefix?: string;
}

function buildTargets(): Record<string, ProxyTarget> {
  const targets: Record<string, ProxyTarget> = {};

  // --- Supabase proxy (hides the service-role key from the client) ---
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseServiceKey) {
    targets['supabase'] = {
      upstream: supabaseUrl,
      headers: {
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
      },
    };
  }

  // --- Shadow PC / custom backend ---
  // Set PROXY_SHADOW_PC_URL in your Vercel env vars once you have the URL.
  // e.g. https://your-shadow-pc.example.com  or an ngrok/cloudflare tunnel URL
  const shadowPcUrl = process.env.PROXY_SHADOW_PC_URL;
  if (shadowPcUrl) {
    targets['shadow'] = {
      upstream: shadowPcUrl,
      headers: process.env.PROXY_SHADOW_PC_TOKEN
        ? { Authorization: `Bearer ${process.env.PROXY_SHADOW_PC_TOKEN}` }
        : undefined,
    };
  }

  // --- Generic upstream (any extra backend you want to proxy to) ---
  const genericUrl = process.env.PROXY_GENERIC_URL;
  if (genericUrl) {
    targets['api'] = {
      upstream: genericUrl,
      headers: process.env.PROXY_GENERIC_API_KEY
        ? { 'x-api-key': process.env.PROXY_GENERIC_API_KEY }
        : undefined,
    };
  }

  return targets;
}

export const proxyTargets = buildTargets();

/** Origins allowed to call the proxy. '*' means any origin. */
export const allowedOrigins: string[] = (() => {
  const env = process.env.PROXY_ALLOWED_ORIGINS;
  if (env) return env.split(',').map((o) => o.trim());
  // Default: allow the app itself + localhost dev
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return [appUrl, 'http://localhost:3000'];
})();

/** Max body size the proxy will accept (bytes). Default 10 MB. */
export const maxBodySize = Number(process.env.PROXY_MAX_BODY_SIZE) || 10 * 1024 * 1024;
