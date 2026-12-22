# Sveltia CMS Additions on Cloudflare Workers

This repository deploys [Sveltia CMS Additions](https://github.com/sveltia/sveltia-cms-additions) to Cloudflare Workers. It only contains configuration: the code comes from the `@sveltia/cms-additions` npm package.

See the [setup guide](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md) for connecting the CMS and the first-run wizard.

## Updating

Dependabot opens a pull request when a new version is released. Merge it, and Workers Builds deploys the update. You can also change the version of `@sveltia/cms-additions` in `package.json` yourself.

Don’t change `wrangler.jsonc` unless the release notes ask you to. There are two exceptions. One is `name`, before the first deploy, when you deploy more than one copy to the same Cloudflare account: two Workers with the same name are one Worker. The other is the `send_email` binding for [signing in with a link sent by email](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md#signing-in-with-a-link-sent-by-email). To serve several sites, you can also use [tenants](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md#several-sites-on-one-worker) in a single Worker.

## CMS central

Este repositório acrescenta ao pacote oficial um Sveltia CMS próprio em `/admin/`. Ele usa o site padrão do Additions, na raiz do Worker, e salva o conteúdo na pasta `cms/` de `criativiarte/.github-private`.

- Para adicionar ou excluir os sites atendidos pelo Worker, saia da conta e use **Usar Segredo de Administrador > Gerenciar Outros Sites**.
- Para vincular um site novo, do cadastro ao primeiro acesso, siga o [passo a passo](AUTH.md).
- O CMS tem só o item **Anotações**, um campo de texto livre, porque o Sveltia exige ao menos um conteúdo configurado.
- Usuários, domínios e GitHub App de cada site são configurados no `/admin` do próprio site.

O código está em `src/admin.js` e `src/admin.html`, que também contém a configuração do CMS.
