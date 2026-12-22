import html from './panel.html';

/**
 * Verifica se o caminho é o do painel.
 * @param {string} pathname Caminho da requisição.
 * @returns {boolean} Resultado.
 */
export const isPanelPath = (pathname) => pathname === '/painel' || pathname === '/painel/';

/**
 * Entrega a página do painel. Ela não contém dados: tudo vem da API `/v1/tenants`, que confere o
 * `ADMIN_SECRET` digitado e limita as tentativas erradas.
 * @param {Request} request Requisição.
 * @returns {Response} Página.
 */
export const servePanel = (request) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const nonce = crypto.randomUUID();

  return new Response(request.method === 'HEAD' ? null : html.replaceAll('__NONCE__', nonce), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': [
        "default-src 'none'",
        `script-src 'nonce-${nonce}'`,
        `style-src 'nonce-${nonce}'`,
        "connect-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
        "frame-ancestors 'none'",
      ].join('; '),
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
