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

Você precisa do [Node.js](https://nodejs.org/) 22 e do [pnpm](https://pnpm.io/installation) 10 ou superior.

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/eventosPainelAdminAngular.git
cd eventosPainelAdminAngular
pnpm install
pnpm start
```

Abra http://localhost:4200. Não há variáveis de ambiente: os endereços ficam em `src/environments`.

> **Atenção:** o ambiente local usa a API de produção. O que você criar, editar ou excluir com uma conta real muda o site público. Para testar, use uma conta e eventos de teste, ou rode com o backend local.

Para usar o [backend](https://github.com/Comunidade-Cafe-Bugado/eventosBackend) rodando em http://localhost:8000, inicie com `pnpm start:local`.

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm start` | Inicia o servidor de desenvolvimento |
| `pnpm start:local` | Inicia usando o backend local |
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
