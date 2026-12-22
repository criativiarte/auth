# Vincular um novo site ao Worker de login

## Antes de começar

- O site está publicado no link oficial, e `/admin/` abre nele.
- O CMS e as coleções já foram testados com o repositório local.
- No `public/admin/config.yml`, `repo` e `branch` apontam para o repositório real.
- Você tem o `ADMIN_SECRET` e permissão para instalar GitHub Apps na conta dona do repositório.

## 1. Cadastre o site no Worker

1. Abra [https://auth.criativiarte.workers.dev/admin/](https://auth.criativiarte.workers.dev/admin/). Se estiver com a sessão aberta, saia da conta.
2. Clique em **Usar Segredo de Administrador** e informe o `ADMIN_SECRET`.
3. Abra **Gerenciar Outros Sites**.
4. Preencha o nome e o **ID do Site** e clique em **Adicionar Site**.
5. Copie a URL gerada, como `https://auth.criativiarte.workers.dev/t/id-do-site`.

O ID aceita de 1 a 32 letras minúsculas, números e hifens, e não pode ser alterado depois.

## 2. Adicione o ID ao projeto

No `public/admin/config.yml`, use a URL copiada em `base_url`:

```yaml
backend:
  name: github
  repo: "organizacao/repositorio"
  branch: "main"
  auth_type: additions
  base_url: "https://auth.criativiarte.workers.dev/t/id-do-site"
```

Publique a alteração e aguarde o deploy terminar.

## 3. Configure o site

1. Abra `/admin/` **no link oficial do site**. O domínio usado aqui entra na lista de domínios permitidos.
2. Clique em **Usar Segredo de Administrador** e informe o `ADMIN_SECRET`.
3. Em **Conta de Administrador**, crie a primeira conta.
4. Em **GitHub**, clique em **Conectar ao GitHub** e confirme a criação do GitHub App.
5. Instale o app na conta dona do repositório, com **Only select repositories** e apenas o repositório do site.

## 4. Libere o acesso

1. Entre no painel com a conta de administrador.
2. Em **Administração > Domínios**, confira se aparecem só os domínios do site. Se ele abrir com e sem `www`, inclua os dois.
3. Em **Administração > GitHub**, confira a conexão e os avisos. O painel recomenda uma regra no repositório que bloqueie force push e exclusão da branch principal.
4. Na lista de usuários, use **Adicionar Usuário**, escolha a função e envie ao cliente o nome de usuário e a senha temporária. A senha aparece uma única vez, e a pessoa cria a própria no primeiro acesso.

## 5. Confirme

- [ ] O usuário criado consegue entrar em `/admin/`.
- [ ] Uma edição de teste gera um commit no repositório.
- [ ] O commit dispara o deploy, e a mudança aparece no site.

## Se algo der errado

| Problema                       | O que fazer                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| "There is no such site"        | Compare o ID do `base_url` com o cadastrado e confirme que o deploy terminou.       |
| Domínio não permitido          | Inclua o domínio em **Administração > Domínios**.                                   |
| App sem acesso ao repositório  | No GitHub, dê ao app acesso ao repositório e tente de novo.                         |
| App instalado na conta errada  | Instale-o na conta dona do repositório.                                             |
| Senha de administrador perdida | Em **Usar Segredo de Administrador**, escolha **Redefinir Senha do Administrador**. |

> Não compartilhe o `ADMIN_SECRET` nem o salve no repositório: ele dá acesso à configuração de todos os sites do Worker.
