import html from './admin.html';
import { LOGO_BASE64 } from './logo.js';

const LOGO_PATH = '/admin/logo.png';

/**
 * Verifica se o caminho é o do CMS central ou o da logo dele.
 * @param {string} pathname Caminho da requisição.
 * @returns {boolean} Resultado.
 */
export const isAdminPath = (pathname) =>
  ['/admin', '/admin/', LOGO_PATH].includes(pathname);

/**
 * Entrega a página do CMS central, que usa o site padrão do Additions, na raiz deste Worker.
 * @param {Request} request Requisição.
 * @returns {Response} Página.
 */
export const serveAdmin = (request) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const url = new URL(request.url);

  if (url.pathname === LOGO_PATH) {
    return new Response(
      request.method === 'HEAD' ? null : Uint8Array.from(atob(LOGO_BASE64), (c) => c.charCodeAt(0)),
      { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } },
    );
  }

  // Um endereço só: o login volta para a página em que o admin salvou as configurações
  if (url.pathname === '/admin') {
    url.pathname = '/admin/';

    return Response.redirect(url.toString(), 301);
  }

  const nonce = crypto.randomUUID();
  const socket = `${url.protocol === 'https:' ? 'wss' : 'ws'}://${url.host}`;

  return new Response(request.method === 'HEAD' ? null : html.replaceAll('__NONCE__', nonce), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': [
        "default-src 'none'",
        `script-src 'nonce-${nonce}' https://unpkg.com`,
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
        "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net",
        "img-src 'self' data: blob: https://avatars.githubusercontent.com",
        `connect-src 'self' ${socket} data: blob: https://unpkg.com https://api.github.com https://raw.githubusercontent.com https://www.githubstatus.com`,
        'manifest-src blob:',
        "base-uri 'none'",
        // O assistente cria o GitHub App enviando um formulário ao GitHub
        "form-action 'self' https://github.com",
        "frame-ancestors 'none'",
      ].join('; '),
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
