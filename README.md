# Painel de Eventos

[![CI](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)

Painel administrativo da agenda de eventos da Comunidade Café Bugado. É aqui que os eventos são cadastrados, revisados e publicados no [site de eventos](https://eventos.cafebugado.com.br).

**Acesse: [paineladmin.eventos.cafebugado.com.br](https://paineladmin.eventos.cafebugado.com.br/admin)**

![Tela de login do painel de eventos da Café Bugado](docs/images/login.png)

## Funcionalidades

- Cadastro de eventos, com revisão antes da publicação
- Métricas e resumo da agenda
- Tags, comunidades, contribuidores e galeria de fotos
- Quatro papéis de acesso: super admin, admin, moderador e participante
- Histórico de alterações
- Login por e-mail, GitHub e Google

## Tecnologias

Angular 22, Angular Material, TypeScript, RxJS, Chart.js, Vitest e Sentry.

Os dados vêm da [API de eventos](https://github.com/Comunidade-Cafe-Bugado/eventosBackend).

## Como rodar

Você precisa do [Node.js](https://nodejs.org/) 22, do [pnpm](https://pnpm.io/installation) 10 ou superior e do [Docker](https://docs.docker.com/get-started/get-docker/).

**1. Ligue o backend**, em um terminal:

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/eventosBackend.git
cd eventosBackend
docker compose up
```

**2. Ligue o painel**, em outro terminal:

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular.git
cd eventosPainelAdminAngular
pnpm install
pnpm start
```

**3. Abra http://localhost:4200** e entre com `admin@example.com` e a senha `cafebugado`. As outras contas de teste estão no [README do backend](https://github.com/Comunidade-Cafe-Bugado/eventosBackend#readme).

Os dados são fictícios e ficam no seu computador: pode criar, editar e excluir à vontade. Não há variáveis de ambiente, e os endereços ficam em `src/environments`. O login com GitHub e Google não funciona no ambiente local.

Os links de preview dos pull requests também usam dados fictícios, em uma API de desenvolvimento compartilhada. A senha das contas de teste de lá é outra: peça a um dos líderes.

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm start` | Inicia o servidor de desenvolvimento, com o backend local |
| `pnpm build` | Gera a versão de produção |
| `pnpm lint` | Verifica o código com o ESLint |
| `pnpm test` | Roda os testes a cada mudança |
| `pnpm test --watch=false` | Roda os testes uma vez |

## Documentação

A [wiki](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/wiki) explica a arquitetura, as permissões e cada tela do painel.

## Commits e versões

Commits e títulos de PR seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/), em português e sem `Co-Authored-By`: `tipo(escopo): descrição`. O `pnpm install` ativa um hook que recusa mensagens fora do padrão, e o PR confere de novo.

As versões saem sozinhas quando o CI passa na `main`. Não crie tags à mão.

| Commits desde a última versão | Nova versão |
|---|---|
| Algum com `!` ou `BREAKING CHANGE` | 1.0.0 → 2.0.0 |
| Algum `feat` | 1.0.0 → 1.1.0 |
| Algum `fix`, `perf` ou `refactor` | 1.0.0 → 1.0.1 |
| Só `docs`, `style`, `test`, `build`, `ci`, `chore` ou `revert` | nenhuma |

Na `develop`, o que conta é o título do PR, que vira a mensagem do commit no squash. PRs para a `main` usam merge commit.

## Contribuição

Para participar, chame um dos [líderes do projeto](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md#líderes). Depois, crie sua branch a partir da `develop` e abra o pull request para ela. O passo a passo está no [guia de contribuição](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md).

Encontrou um problema? Quem é do time pode abrir uma [issue](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/issues). Para falhas de segurança, use o [relato privado](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/security/advisories/new).

## Autores

- Dario Reis ([@darioreisjr](https://github.com/darioreisjr))

Veja também [todas as pessoas que contribuíram](https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular/graphs/contributors).

## Licença

Distribuído sob a licença [MIT](LICENSE). Feito pela [Comunidade Café Bugado](https://cafebugado.com.br).
