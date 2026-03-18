# Worker CodeceptJS Features (Gherkin)

[![E2E Features Pipeline](https://github.com/ZyamHunter/worker-codeceptjs-features/actions/workflows/e2e-features-pipeline.yml/badge.svg)](https://github.com/ZyamHunter/worker-codeceptjs-features/actions/workflows/e2e-features-pipeline.yml)

Projeto irmao do `worker-codeceptjs`, com os mesmos 30 cenarios para o site:

https://demoqa.com/

Agora usando **Gherkin (.feature)** para executar com CodeceptJS + Playwright.

## Instalar

```bash
npm install
npm run pw:install
```

## Rodar serial (features)

```bash
npm run test:serial
```

## Rodar com workers + distribuicao dinamica (pool)

```bash
npm run test:workers
```

## Rodar com perfis diferentes + distribuicao dinamica (pool)

```bash
npm run test:workers:profiles
```

Esse comando usa `multiple.profiles` com 3 perfis:
- profile 1: `en-US`, `1280x720`, `userAgent=worker-codeceptjs-features/profile-1`
- profile 2: `pt-BR`, `1366x768`, `userAgent=worker-codeceptjs-features/profile-2`
- profile 3: `es-ES`, `1920x1080`, `userAgent=worker-codeceptjs-features/profile-3`

Ou com 6 workers:

```bash
npm run test:workers:6
```

## Estrutura

- `features/*.feature`: 30 cenarios (1 por arquivo)
- `step_definitions/steps.js`: passos reutilizaveis
- `codecept.conf.js`: config do CodeceptJS

## CI (GitHub Actions)

Workflow:

`.github/workflows/e2e-features-pipeline.yml`

Inclui:
- execucao automatica em `push` e `pull_request`
- execucao manual com benchmark serial opcional
- cache de `npm` e browsers do Playwright
- upload de artifacts da pasta `output`
