import type { Config, Context } from "@netlify/edge-functions";

const ALLOWED_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

const BLOCKED_PATH_PATTERNS = [
  /^\/(\.env|\.git|\.htaccess|\.htpasswd|\.ds_store|\.vscode|\.netlify|\.npmrc)/i,
  /\.map$/i,
  /^\/(readme\.md|verificacion\.md|netlify\.toml|package\.json|package-lock\.json|tsconfig\.json)$/i,
  /^\/netlify\//i,
  /^\/assets\/art\/hero-prompt\.txt$/i,
  /\.(md|ts|tsx|py|sh|sql|bak|old|orig|log|ini|conf|yml|yaml|php|asp|aspx|jsp)$/i,
  /^\/(wp-admin|wp-login|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|pma|cgi-bin|administrator|vendor|\.well-known\/env)/i,
];

const BAD_REQUEST_PATTERNS = [
  /\.\.[/\\]/,
  /%2e%2e/i,
  /%00/,
  /<script/i,
  /javascript:/i,
  /union\s+select/i,
];

const BLOCKED_UA_PATTERNS = [
  /httrack/i,
  /webcopier/i,
  /sitesucker/i,
  /teleport/i,
  /offline\s+explorer/i,
  /scrapy/i,
  /bytespider/i,
  /gptbot/i,
  /ccbot/i,
  /\bcurl\//i,
  /\bwget\//i,
  /python-requests/i,
  /python-urllib/i,
  /aiohttp/i,
  /go-http-client/i,
  /\baxios\//i,
  /node-fetch/i,
  /httpie/i,
  /libwww-perl/i,
  /ahrefsbot/i,
  /semrushbot/i,
  /mj12bot/i,
  /dotbot/i,
  /petalbot/i,
];

const DIRECT_CODE_ASSET_RE = /^\/assets\/.*\.(js|mjs|css|glb|json|wasm)$/i;

const ALLOWED_REFERER_HOSTS = new Set([
  "technologicalimperius.com",
  "www.technologicalimperius.com",
  "catalogo.technologicalimperius.com",
  "demos.technologicalimperius.com",
  "technological-imperius.netlify.app",
  "splendid-kashata-4e0408.netlify.app",
  "catalgo-techimperius.netlify.app",
  "localhost",
  "127.0.0.1",
]);

const SOCIAL_PREVIEW_BOTS = /whatsapp|facebookexternalhit|facebot|twitterbot|telegrambot|linkedinbot|slackbot|discordbot/i;

function securityHeaders(extra?: Record<string, string>): Headers {
  return new Headers({
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "no-store",
    ...extra,
  });
}

async function serveErrorPage(
  request: Request,
  status: number,
  pagePath: string,
  extraHeaders?: Record<string, string>,
): Promise<Response> {
  const url = new URL(pagePath, request.url);
  const headers = securityHeaders({
    "Content-Type": "text/html; charset=utf-8",
    ...extraHeaders,
  });

  if (request.method === "HEAD") {
    return new Response(null, { status, headers });
  }

  try {
    const page = await fetch(url.toString(), { method: "GET" });
    if (page.ok) {
      return new Response(await page.text(), { status, headers });
    }
  } catch {
    // Fallback below
  }

  return new Response(
    `<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Error ${status} · Technological Imperius</title></head><body style="background:#080f20;color:#edf5ff;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center"><div><h1>Error ${status}</h1><p>No fue posible completar la solicitud.</p><a href="/" style="color:#88dcff">Regresar a Imperius</a></div></body></html>`,
    { status, headers },
  );
}

export default async function handler(request: Request, _context: Context) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const rawUrl = request.url;
  const rawTarget = `${url.pathname}${url.search}`;
  const ua = request.headers.get("user-agent") || "";

  // 1. Enforce read-only HTTP methods -> real HTTP 405 Method Not Allowed
  if (!ALLOWED_METHODS.has(request.method)) {
    return serveErrorPage(request, 405, "/405.html", {
      Allow: "GET, HEAD, OPTIONS",
    });
  }

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: securityHeaders({ Allow: "GET, HEAD, OPTIONS" }),
    });
  }

  // 2. Reject malformed URLs, path traversal & injection probes -> HTTP 400
  let decodedPath = pathname;
  let decodedSearch = url.search;
  try {
    decodedPath = decodeURIComponent(pathname);
    decodedSearch = decodeURIComponent(url.search);
  } catch {
    return serveErrorPage(request, 400, "/400.html");
  }

  if (
    BAD_REQUEST_PATTERNS.some(
      pattern =>
        pattern.test(rawUrl) ||
        pattern.test(rawTarget) ||
        pattern.test(decodedPath) ||
        pattern.test(decodedSearch),
    )
  ) {
    return serveErrorPage(request, 400, "/400.html");
  }

  // 3. Block aggressive scrapers & restricted paths -> HTTP 403
  if (BLOCKED_UA_PATTERNS.some(pattern => pattern.test(ua))) {
    return serveErrorPage(request, 403, "/403.html");
  }

  if (BLOCKED_PATH_PATTERNS.some(pattern => pattern.test(decodedPath))) {
    return serveErrorPage(request, 403, "/403.html");
  }

  // 4. Block direct browser navigation/download of source bundles & 3D models -> HTTP 403
  const fetchDest = (request.headers.get("sec-fetch-dest") || "").toLowerCase();
  const fetchMode = (request.headers.get("sec-fetch-mode") || "").toLowerCase();
  const fetchSite = (request.headers.get("sec-fetch-site") || "").toLowerCase();

  if (
    DIRECT_CODE_ASSET_RE.test(decodedPath) &&
    (fetchDest === "document" || fetchMode === "navigate" || fetchSite === "cross-site")
  ) {
    return serveErrorPage(request, 403, "/403.html");
  }

  // 5. Anti-hotlinking protection for media & 3D assets (allowing own domains & OG bots)
  if (
    pathname.startsWith("/assets/") &&
    !pathname.startsWith("/assets/icons/") &&
    pathname !== "/assets/brand/marca-portada.webp" &&
    !SOCIAL_PREVIEW_BOTS.test(ua)
  ) {
    if (fetchSite === "cross-site") {
      return serveErrorPage(request, 403, "/403.html");
    }
    const referer = request.headers.get("referer");
    if (referer) {
      try {
        const refHost = new URL(referer).hostname.toLowerCase();
        if (
          !ALLOWED_REFERER_HOSTS.has(refHost) &&
          !refHost.endsWith(".technologicalimperius.com") &&
          !refHost.endsWith(".netlify.app")
        ) {
          return serveErrorPage(request, 403, "/403.html");
        }
      } catch {
        return serveErrorPage(request, 403, "/403.html");
      }
    }
  }

  // 5. Legitimate request: return undefined so Netlify CDN serves directly with full _headers & 304 caching
  return;
}

export const config: Config = {
  path: "/*",
  excludedPath: [
    "/400.html",
    "/403.html",
    "/404.html",
    "/405.html",
    "/500.html",
    "/favicon.ico",
    "/google41338b300bc517a1.html",
    "/BingSiteAuth.xml",
  ],
};
