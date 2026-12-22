// The Worker’s entry point. The service comes from the `@sveltia/cms-additions` package; this
// repository only adds the agency’s own CMS, at `/admin/`
import additions from '@sveltia/cms-additions/cloudflare';

import { isAdminPath, serveAdmin } from './admin.js';

export { AdditionsDurableObject } from '@sveltia/cms-additions/cloudflare';

export default {
  /**
   * @param {Request} request Request.
   * @param {Record<string, any>} env Bindings.
   * @param {ExecutionContext} ctx Context.
   * @returns {Response | Promise<Response>} Response.
   */
  fetch(request, env, ctx) {
    return isAdminPath(new URL(request.url).pathname)
      ? serveAdmin(request)
      : additions.fetch(request, env, ctx);
  },
};
