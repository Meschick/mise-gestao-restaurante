# Modelo ER — MVP (Release 1)

Modelo de dados do MVP: 5 tabelas + ASP.NET Identity. A modelagem-alvo completa (17 tabelas) foi revisada na SCRUM-28.

**Regra:** mudou o banco (migration)? Atualize este arquivo no mesmo PR.

```mermaid
erDiagram
    CATEGORIA ||--o{ INSUMO : "classifica"
    UNIDADE_MEDIDA ||--o{ INSUMO : "unidade base"
    INSUMO ||--o{ LOTE : "possui"
    INSUMO ||--o{ MOVIMENTACAO : "movimenta"
    LOTE ||--o{ MOVIMENTACAO : "afeta saldo"
    ASPNETUSERS ||--o{ MOVIMENTACAO : "registra"
    ASPNETUSERS ||--o{ INSUMO : "audita (CriadoPor/AtualizadoPor)"
    MOVIMENTACAO |o--o| MOVIMENTACAO : "estorna (0..1)"

    UNIDADE_MEDIDA {
        smallint Id PK "IDENTITY"
        varchar_10 Sigla UK
        nvarchar_50 Descricao
        tinyint Grandeza "CK: 1 Massa, 2 Volume, 3 Unidade"
        decimal_18_4 FatorParaBase "CK: > 0 (kg=1000, l=1000)"
    }

    CATEGORIA {
        int Id PK "IDENTITY"
        nvarchar_80 Nome UK
        bit Ativo "DF: 1"
    }

    INSUMO {
        int Id PK "IDENTITY"
        varchar_20 Codigo UK
        nvarchar_120 Nome
        int CategoriaId FK
        smallint UnidadeBaseId FK
        decimal_18_4 EstoqueMinimo "CK: >= 0"
        bit ControlaValidade "DF: 1"
        bit Ativo "DF: 1"
        datetime2 CriadoEm "UTC"
        nvarchar_450 CriadoPor FK
        datetime2 AtualizadoEm "NULL"
        nvarchar_450 AtualizadoPor FK "NULL"
    }

    LOTE {
        int Id PK "IDENTITY · UQ (Id, InsumoId)"
        int InsumoId FK
        date DataValidade "NULL se nao controla validade"
        datetime2 DataEntrada "UTC"
        decimal_18_4 QuantidadeInicial "CK: > 0"
        decimal_18_4 QuantidadeAtual "CK: 0 ate Inicial"
        decimal_18_6 CustoUnitario "CK: >= 0"
        rowversion RowVersion "concorrencia otimista"
    }

    MOVIMENTACAO {
        bigint Id PK "IDENTITY · somente INSERT"
        int InsumoId FK "FK composta (LoteId, InsumoId)"
        int LoteId FK "FK composta (LoteId, InsumoId)"
        tinyint Tipo "1 Entrada 2 Saida 3 Perda 4 Ajuste+ 5 Ajuste- 6 Estorno"
        tinyint Motivo "NULL · obrigatorio se Tipo = Perda"
        decimal_18_4 Quantidade "CK: > 0 · Tipo define o sentido"
        datetime2_3 DataHora "UTC"
        nvarchar_450 UsuarioId FK
        bigint MovimentacaoEstornadaId FK "NULL · UQ filtrado · obrigatorio se Estorno"
        nvarchar_500 Observacao "NULL"
    }

    ASPNETUSERS {
        nvarchar_450 Id PK "ASP.NET Identity"
        nvarchar Email "perfis: Admin, Gerente, Estoquista"
    }
```