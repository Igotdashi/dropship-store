'use client';

import React, { useState, useCallback, FormEvent } from 'react';

interface RewriteRule {
  id: string;
  from: string;
  to: string;
}

export default function ProxyPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [proxiedUrl, setProxiedUrl] = useState('');
  const [rewriteRules, setRewriteRules] = useState<RewriteRule[]>([]);
  const [showRules, setShowRules] = useState(false);

  const addRule = () => {
    setRewriteRules((prev) => [
      ...prev,
      { id: crypto.randomUUID(), from: '', to: '' },
    ]);
    setShowRules(true);
  };

  const updateRule = (id: string, field: 'from' | 'to', value: string) => {
    setRewriteRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const removeRule = (id: string) => {
    setRewriteRules((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!url.trim()) return;

      let targetUrl = url.trim();
      if (!/^https?:\/\//i.test(targetUrl)) {
        targetUrl = 'https://' + targetUrl;
      }

      setLoading(true);
      setError('');
      setHtmlContent('');

      try {
        const activeRules = rewriteRules.filter((r) => r.from.trim());
        const res = await fetch('/api/proxy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: targetUrl,
            rewriteRules: activeRules.map((r) => ({
              from: r.from,
              to: r.to,
            })),
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({ error: 'Request failed' }));
          throw new Error(data.error || `HTTP ${res.status}`);
        }

        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('text/html')) {
          const html = await res.text();
          setHtmlContent(html);
          setProxiedUrl(res.headers.get('x-proxied-url') || targetUrl);
        } else {
          throw new Error('Response is not HTML. Only HTML pages can be displayed.');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load page');
      } finally {
        setLoading(false);
      }
    },
    [url, rewriteRules]
  );

  return (
    <div className="flex flex-col h-screen">
      {/* Top bar */}
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Web Proxy</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Browse the web through a proxy with URL rewriting &mdash; works on Chrome OS
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRules(!showRules)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors text-slate-700"
          >
            <RewriteIcon />
            URL Rules
            {rewriteRules.length > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                {rewriteRules.length}
              </span>
            )}
          </button>
        </div>

        {/* URL bar */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <GlobeIcon />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter a URL (e.g. example.com)"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                Loading
              </>
            ) : (
              <>
                <ArrowIcon />
                Go
              </>
            )}
          </button>
        </form>
      </div>

      {/* Rewrite rules panel */}
      {showRules && (
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">URL Rewrite Rules</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Find &amp; replace patterns in URLs and page content before loading
              </p>
            </div>
            <button
              type="button"
              onClick={addRule}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              <PlusIcon />
              Add Rule
            </button>
          </div>
          {rewriteRules.length === 0 ? (
            <div className="text-center py-6 text-sm text-slate-400">
              No rules yet. Click &quot;Add Rule&quot; to create a URL rewrite rule.
            </div>
          ) : (
            <div className="space-y-2">
              {rewriteRules.map((rule, i) => (
                <div
                  key={rule.id}
                  className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 p-2.5"
                >
                  <span className="text-xs font-mono text-slate-400 w-5 text-center">
                    {i + 1}
                  </span>
                  <input
                    type="text"
                    value={rule.from}
                    onChange={(e) => updateRule(rule.id, 'from', e.target.value)}
                    placeholder="Find (e.g. old-domain.com)"
                    className="flex-1 px-3 py-1.5 rounded border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                  />
                  <span className="text-xs text-slate-400 font-medium">&rarr;</span>
                  <input
                    type="text"
                    value={rule.to}
                    onChange={(e) => updateRule(rule.id, 'to', e.target.value)}
                    placeholder="Replace with (e.g. new-domain.com)"
                    className="flex-1 px-3 py-1.5 rounded border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                  />
                  <button
                    type="button"
                    onClick={() => removeRule(rule.id)}
                    className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                    title="Remove rule"
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Content area */}
      <div className="flex-1 overflow-hidden">
        {error && (
          <div className="m-6 p-4 rounded-lg bg-red-50 border border-red-200">
            <div className="flex items-start gap-3">
              <ErrorIcon />
              <div>
                <div className="text-sm font-medium text-red-800">Failed to load page</div>
                <div className="text-sm text-red-600 mt-0.5">{error}</div>
              </div>
            </div>
          </div>
        )}

        {loading && !htmlContent && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="spinner-lg mx-auto mb-3" />
              <p className="text-sm text-slate-500">Fetching page...</p>
            </div>
          </div>
        )}

        {!loading && !htmlContent && !error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <GlobeLargeIcon />
              </div>
              <h2 className="text-lg font-semibold text-slate-800 mb-2">
                Ready to Browse
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Enter a URL above to fetch it through the proxy. Use URL rewrite rules to
                change domains, paths, or any text in URLs and page content.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs font-semibold text-slate-700 mb-1">Change domains</div>
                  <div className="text-xs text-slate-500 font-mono">old.com &rarr; new.com</div>
                </div>
                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs font-semibold text-slate-700 mb-1">Swap paths</div>
                  <div className="text-xs text-slate-500 font-mono">/v1/ &rarr; /v2/</div>
                </div>
                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs font-semibold text-slate-700 mb-1">Remove tracking</div>
                  <div className="text-xs text-slate-500 font-mono">?utm_source=x &rarr; (empty)</div>
                </div>
                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <div className="text-xs font-semibold text-slate-700 mb-1">Redirect APIs</div>
                  <div className="text-xs text-slate-500 font-mono">api.prod &rarr; api.dev</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {htmlContent && (
          <div className="h-full flex flex-col">
            {proxiedUrl && (
              <div className="px-4 py-1.5 bg-emerald-50 border-b border-emerald-200 flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
                  PROXIED
                </span>
                <span className="text-xs font-mono text-emerald-700 truncate">
                  {proxiedUrl}
                </span>
              </div>
            )}
            <iframe
              srcDoc={htmlContent}
              className="flex-1 w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms"
              title="Proxied content"
            />
          </div>
        )}
      </div>
    </div>
  );
}

// --- Icons ---

function GlobeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );
}

function GlobeLargeIcon() {
  return (
    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

function RewriteIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
