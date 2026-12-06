# Mise — Gestão de Restaurante

Sistema de gestão de estoque para restaurantes, com foco em controle de validade e
redução de desperdício. O MVP (Release 1) é só o módulo de **Estoque**; compras, ficha
técnica, vendas e financeiro vêm depois.

## Stack

- Back-end: ASP.NET Core (.NET 10, controllers), EF Core, SQL Server
- Front-end: Angular (pasta `web/`)
- Testes: xUnit
- CI: GitHub Actions (`.github/workflows/ci.yml`)
- Gestão: Jira (projeto `SCRUM`), Scrum com sprints de 2 semanas

## Arquitetura (Clean Architecture + monólito modular)

```
src/Mise.Domain          → entidades, enums e regras de negócio. NÃO depende de ninguém
src/Mise.Application     → casos de uso, DTOs e interfaces (ex.: IInsumoRepository). Depende do Domain
src/Mise.Infrastructure  → EF Core: DbContext, configurações, migrations, repositórios. Depende da Application
src/Mise.Api             → controllers e Program.cs (raiz de composição)
tests/Mise.UnitTests     → testes de Domain e Application
```

Regras:
- A dependência aponta sempre para dentro. Nunca referencie Infrastructure a partir de Domain/Application.
- **Persistence ignorance:** entidades do Domain não têm atributos de EF (`[Key]`, `[MaxLength]`...).
  O mapeamento fica em classes `IEntityTypeConfiguration<T>` na Infrastructure (Fluent API).
- Entidades protegem as próprias regras (construtores/métodos validam; setters privados).
- Dentro de cada camada, organize por módulo de negócio: `Estoque/`, depois `Compras/` etc.
- Registro de DI da infraestrutura via `AddInfrastructure()` (em `DependencyInjection.cs`).

## Modelo de dados

O modelo ER do MVP está em @docs/modelo-er.md (5 tabelas + ASP.NET Identity).
- Quantidades sempre na **unidade base** (g, ml, un), em `decimal` (nunca `float`/`double`).
- Datas em **UTC**.
- `Movimentacao` é um livro-razão: só INSERT. Erros são corrigidos com movimentação de estorno.
- Saldo vivo em `Lote.QuantidadeAtual`; lote e movimentação são alterados na **mesma transação**.

## Linguagem

- Termos de negócio em **português**: `Insumo` (matéria-prima), `Lote`, `Movimentacao`, `UnidadeMedida`, `Categoria`.
  "Produto" significa prato vendido e está fora do MVP.
- Termos técnicos em **inglês**: `Repository`, `Service`, `Controller`, `Dto`.

## Comandos

```bash
dotnet build
dotnet test
dotnet ef migrations add <Nome> -p src/Mise.Infrastructure -s src/Mise.Api
dotnet ef database update      -p src/Mise.Infrastructure -s src/Mise.Api
```

Connection string fica em **User Secrets** do projeto `Mise.Api`. Nunca coloque segredos no `appsettings.json`.

## Git e fluxo de trabalho

- Nunca commitar direto na `main`: branch + Pull Request (o CI precisa passar).
- Branches: `feature/SCRUM-<id>-descricao`, `fix/...`, `chore/...`
- Commits (Conventional Commits): `tipo: descrição no imperativo em minúsculas SCRUM-<id>`
  - tipos: `feat`, `fix`, `docs`, `chore`, `test`, `refactor`, `ci`
- Merge com **Squash and merge**; apagar a branch depois.

## Definition of Done

- PR revisado e CI verde
- Testes unitários cobrindo as regras de negócio (RN) da história
- Critérios de aceite validados manualmente
- Requisições atualizadas em `src/Mise.Api/Mise.Api.http`
- Se houve migration, `docs/modelo-er.md` atualizado no mesmo PR