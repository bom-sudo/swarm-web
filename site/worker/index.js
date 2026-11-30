const ALLOWED_METHODS = new Set(['GET', 'HEAD']);

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  // SHA-256 hash matches the static Shadow DOM <style> inside dist/swarm-web.js
  "style-src 'self' 'sha256-8XJ+zhsOslmYC8ib3hrBp0LtJfx/Ka8t/mKybJGSJG4='",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

function applySecurityHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  headers.set('Content-Security-Policy', CSP_POLICY);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');

  if (pathname.startsWith('/fonts/')) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (pathname.endsWith('.js') || pathname.endsWith('.css')) {
    headers.set('Cache-Control', 'public, max-age=300');
  } else {
    headers.set('Cache-Control', 'public, max-age=60');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    if (!ALLOWED_METHODS.has(request.method)) {
      return applySecurityHeaders(
        new Response('Method Not Allowed', {
          status: 405,
          headers: { Allow: 'GET, HEAD' },
        }),
        '/'
      );
    }

    try {
      const url = new URL(request.url);
      if (!env.ASSETS) {
        return applySecurityHeaders(
          new Response('Service Unavailable', { status: 503 }),
          url.pathname
        );
      }

      const assetRes = await env.ASSETS.fetch(request);
      return applySecurityHeaders(assetRes, url.pathname);
    } catch (err) {
      console.error(JSON.stringify({ event: 'asset_fetch_error', error: String(err) }));
      return applySecurityHeaders(
        new Response('Internal Server Error', { status: 500 }),
        '/'
      );
    }
  },
};
