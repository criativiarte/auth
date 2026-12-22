# Sveltia CMS Additions on Cloudflare Workers

This repository deploys [Sveltia CMS Additions](https://github.com/sveltia/sveltia-cms-additions) to Cloudflare Workers. It only contains configuration: the code comes from the `@sveltia/cms-additions` npm package.

See the [setup guide](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md) for connecting the CMS and the first-run wizard.

## Updating

Dependabot opens a pull request when a new version is released. Merge it, and Workers Builds deploys the update. You can also change the version of `@sveltia/cms-additions` in `package.json` yourself.

Don’t change `wrangler.jsonc` unless the release notes ask you to. There are two exceptions. One is `name`, before the first deploy, when you deploy more than one copy to the same Cloudflare account: two Workers with the same name are one Worker. The other is the `send_email` binding for [signing in with a link sent by email](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md#signing-in-with-a-link-sent-by-email). To serve several sites, you can also use [tenants](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md#several-sites-on-one-worker) in a single Worker.

## Painel de sites

Este repositório acrescenta ao pacote oficial uma página em `/painel`, que lista, adiciona e exclui os sites atendidos pelo Worker. Entre com o `ADMIN_SECRET`. Ele fica só na memória da página e não é salvo no navegador.

O primeiro admin, o GitHub App, os usuários e os domínios continuam sendo configurados no `/admin` de cada site.

O código está em `src/panel.js` e `src/panel.html`, e usa a API `/v1/tenants` do pacote. Ao atualizar o `@sveltia/cms-additions`, confira se o painel ainda lista os sites.
