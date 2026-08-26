# Schemas Contábeis, Estruturas de Dados e Regras de Validação

> **Módulo:** Protótipo WhatsApp / Copiloto de Crédito Middle Market  
> **Projeto:** MBA Inteli — Módulo 1 (Banco Tradição S.A.)  
> **Arquivo:** `SCHEMAS_CONTABEIS_E_REGRAS.md`  

---

## 📐 1. Schema JSON de Entrada Contábil

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "DemonstrativoFinanceiroProposta",
  "type": "object",
  "required": [
    "propostaId",
    "empresa",
    "operacao",
    "demonstrativoContabil"
  ],
  "properties": {
    "propostaId": { "type": "string", "pattern": "^PROP-[0-9]{4,6}$" },
    "empresa": {
      "type": "object",
      "required": ["cnpj", "razaoSocial", "setor", "ratingAtual"],
      "properties": {
        "cnpj": { "type": "string" },
        "razaoSocial": { "type": "string" },
        "setor": { "type": "string" },
        "tempoRelacionamentoAnos": { "type": "number" },
        "ratingAtual": { "type": "string", "enum": ["AAA", "AA", "A", "BBB", "BB", "B", "CCC", "CC", "C", "D"] },
        "scoreInterno": { "type": "number" },
        "watchListStatus": { "type": "boolean" }
      }
    },
    "operacao": {
      "type": "object",
      "required": ["modalidade", "valorSolicitado", "prazoMeses"],
      "properties": {
        "modalidade": { "type": "string" },
        "valorSolicitado": { "type": "number" },
        "prazoMeses": { "type": "integer" },
        "taxaAnual": { "type": "number" }
      }
    },
    "demonstrativoContabil": {
      "type": "object",
      "required": ["ativoCirculante", "passivoCirculante", "receitaBruta", "ebitda", "dividaLiquida", "patrimonioLiquido"],
      "properties": {
        "ativoCirculante": { "type": "number" },
        "passivoCirculante": { "type": "number" },
        "receitaBruta": { "type": "number" },
        "ebitda": { "type": "number" },
        "dividaLiquida": { "type": "number" },
        "patrimonioLiquido": { "type": "number" }
      }
    },
    "notasExplicativas": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "numero": { "type": "integer" },
          "titulo": { "type": "string" },
          "texto": { "type": "string" }
        }
      }
    }
  }
}
```

---

## 🎯 2. Tabela de Enquadramento de Ratings

| Rating | Score Interno | Probabilidade de Default (PD 12m) | Liquidez Corrente Mínima | Alavancagem Máxima (Dív. Líq/EBITDA) |
|---|---|---|---|---|
| **AAA** | $\ge 900$ | $< 0,1\%$ | $\ge 2,00$ | $\le 1,00x$ |
| **AA** | $800 - 899$ | $0,2\% - 0,5\%$ | $\ge 1,50$ | $\le 2,00x$ |
| **A** | $700 - 799$ | $0,6\% - 1,2\%$ | $\ge 1,30$ | $\le 2,50x$ |
| **BBB** | $600 - 699$ | $1,3\% - 2,5\%$ | $\ge 1,15$ | $\le 3,20x$ |
| **BB** | $500 - 599$ | $2,6\% - 5,0\%$ | $\ge 1,00$ | $\le 4,00x$ |
| **B ou inferior** | $< 500$ | $> 5,0\%$ | $< 1,00$ | $> 4,00x$ |
