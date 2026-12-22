// The Worker’s entry point. The service comes from the `@sveltia/cms-additions` package; this
// repository only adds the page that manages the sites, at `/painel`
import additions from '@sveltia/cms-additions/cloudflare';

import { isPanelPath, servePanel } from './panel.js';

export { AdditionsDurableObject } from '@sveltia/cms-additions/cloudflare';

export default {
  /**
   * @param {Request} request Request.
   * @param {Record<string, any>} env Bindings.
   * @param {ExecutionContext} ctx Context.
   * @returns {Response | Promise<Response>} Response.
   */
  fetch(request, env, ctx) {
    return isPanelPath(new URL(request.url).pathname)
      ? servePanel(request)
      : additions.fetch(request, env, ctx);
  },
};
