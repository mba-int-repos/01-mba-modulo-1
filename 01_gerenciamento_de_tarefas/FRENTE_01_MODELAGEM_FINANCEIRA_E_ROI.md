# Detalhamento de Tarefas — Frente 1: Modelagem Financeira & ROI

> **Frente:** 1 — Negócios & Finanças da Inteligência Artificial  
> **Objetivo:** Construir o racional financeiro rigoroso do projeto (Custo de IA vs. Economia Opex, VPL e Retenção de Clientes)  
> **Relevância:** 40% da nota do entregável da Semana 10 (Trilha de Negócios)  
> **Arquivo:** `FRENTE_01_MODELAGEM_FINANCEIRA_E_ROI.md`  

---

## 🎯 1. Escopo & Entregável Esperado

Construção do modelo de viabilidade financeira em Markdown e planilha para comprovar o retorno sobre investimento da esteira de crédito automatizada no Banco Tradição.

```mermaid
flowchart LR
    A["Custos de Infraestrutura & Tokens"] --> B("Modelo Financeiro Dinâmico")
    C["Horas-Homem Economizadas (Opex)"] --> B
    D["VPL da Margem Retida (Churn Evitado)"] --> B
    B --> E["ROI % e Payback em Meses"]
```

---

## 📋 2. Checklist Granular de Tarefas

### 2.1 Mapeamento de Custos Computacionais de IA (Capex & Opex da IA)
- [ ] **Precificação de Ingestão RAG:** Quantificar o volume de tokens de entrada e saída para processamento de um balanço padrão de 50 páginas.
  - *Premissa:* ~30.000 tokens de entrada + ~2.000 tokens de saída no Gemini 3.6 Flash por proposta.
  - *Custo estimado:* US$ 0,05 a US$ 0,15 por proposta processada.
- [ ] **Custos de Infraestrutura Vetorial:** Estimar custos de armazenamento de embeddings (`text-embedding-004`) e banco de dados vetorial (Pinecone, PGVector ou Firebase Vector Search).
- [ ] **Licenciamento & WhatsApp Gateway:** Estimar custo por conversa ativa na Meta API (WhatsApp Business Platform).

### 2.2 Mapeamento do Ganho Operacional de Produtividade (Redução de Opex)
- [ ] **Custo-Hora do Analyst Corps:** Mapear custo do analista júnior (digitação) e analista sênior (conferência/parecer).
- [ ] **Redução de Retrabalho (Fat-Finger):** Calcular a economia líquida obtida pela eliminação dos 3,5% de erro de digitação e dos 20% de tempo gasto em *rollbacks*.
- [ ] **Ganho de Capacidade (Scale without Headcount):** Demonstrar como o banco pode processar até 10x mais propostas de crédito mantendo a mesma folha de pagamento.

### 2.3 Mapeamento de Valor Estratégico (Receita Retida & VPL)
- [ ] **Modelo de Atribuição de Churn:** Quantificar o impacto econômico de evitar perdas como a da Construtora Horizonte (VPL de R$ 350k).
- [ ] **Cálculo de Payback e VPL do Projeto:** Demonstrar o prazo de retorno do investimento inicial da solução em meses.

---

## 📄 3. Estrutura do Documento Final a ser Gerado

O documento de saída desta frente será criado em `docs/01_business_analysis/MODELO_FINANCEIRO_E_ROI_DETALHADO.md` contendo:
1. Tabela comparativa de custos "As-Is" vs. "To-Be".
2. Sensibilidade de custos de tokens conforme variação do volume de propostas (10, 50, 200 propostas/mês).
3. Racional de cálculo do Payback do projeto.
