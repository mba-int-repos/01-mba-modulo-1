# Mapa Geral das Frentes Estratégicas de Atuação — Inteli MBA (Módulo 1)

> **Projeto:** Transformação Digital da Esteira de Crédito — Banco Tradição  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `00_MAPA_GERAL_FRENTES_DE_ATUACAO.md`  

---

## 🧭 1. Visão Holística dos Blocos de Atuação

Para garantir a excelência na entrega dos artefatos da **Semana 5 (04/09/2026)** e da **Semana 10 (09/10/2026)**, o plano de execução foi estruturado em **4 Grandes Frentes de Trabalho Interdisciplinares**, combinando com o perfil de cada integrante da equipe:

```mermaid
flowchart TD
    subgraph CoreGoal ["OBJETIVO ESTRATÉGICO: TRANSFORMAÇÃO DA ESTEIRA DE CRÉDITO DO BANCO TRADIÇÃO"]
        direction TB
        
        subgraph F1 ["FRENTE 1: MODELAGEM FINANCEIRA & ROI (Membro Finanças)"]
            F1_1["• DRE do Projeto & Capex R$ 377k"]
            F1_2["• Opex Avoidance R$ 755k/ano & VPL R$ 1,05M/ano"]
            F1_3["• Tokenomics de R$ 0,34 por dossiê & ROI +378%"]
        end

        subgraph F2 ["FRENTE 2: ENGENHARIA, RAG & MCP (Membro Tech - Leonardo)"]
            F2_1["• Protótipo em Código TypeScript (src/)"]
            F2_2["• Ingestão OCR & VectorStore (text-embedding-004)"]
            F2_3["• Contratos e Schemas MCP (Serasa, SCR, CCB)"]
        end

        subgraph F3 ["FRENTE 3: GOVERNANCA, BACEN 4.966 & RISCO (Membro Compliance)"]
            F3_1["• Resolução Bacen 4.966 & Matriz de Alçadas"]
            F3_2["• System Prompts Anti-Jailbreak & Anti-Prompt Injection"]
            F3_3["• Kill-Switches Determinísticos & Audit Log Imutável"]
        end

        subgraph F4 ["FRENTE 4: GESTÃO DE PRODUTO, BPMN 2.0 & UX (Membro Produto/Processos)"]
            F4_1["• Mapeamento BPMN 2.0 com Raias (As-Is vs To-Be)"]
            F4_2["• Conversational UX & Cards Interativos no WhatsApp"]
            F4_3["• Métricas de SLA (15d ➔ 4d ➔ 4min) & NPS do Cliente PJ"]
        end
    end

    F1 --> Synergies["Sinergia Ambidestra do Grupo (Negócios + Produto + Risco + Tech)"]
    F2 --> Synergies
    F3 --> Synergies
    F4 --> Synergies
```

---

## 📊 2. Matriz Consolidada das Frentes, Objetivos e Artefatos

| Frente de Atuação | Área de Domínio | Perfil Recomendado | Principais Entregáveis Tangíveis | Módulo do MBA |
| :--- | :--- | :--- | :--- | :--- |
| **Frente 1** | Modelagem Financeira & ROI | Mercado Financeiro / Finanças | Planilha DRE, VPL, ROI de IA, Tokenomics e Payback (5,2m) | Negócios (Semana 10) |
| **Frente 2** | Engenharia, RAG & MCP | Tecnologia / Dev (Leonardo) | Protótipo em TypeScript (`src/`), System Design C4 e Schemas MCP | Tecnologia (Semana 5 e 10) |
| **Frente 3** | Governança & Bacen 4.966 | Risco / Compliance / Regulação | Framework de Risco, Bacen 4.966, Kill-Switches e Audit Log | Negócios & Risco |
| **Frente 4** | Gestão de Produto & BPMN 2.0 | Produto (PM/PO) / Processos | Fluxos BPMN 2.0 em raias, UX de Cards WhatsApp e Métricas de SLA | Produto & Processos |

---

## 📂 3. Organização dos Arquivos de Detalhamento

Esta estrutura de tarefas está mantida diretamente nesta pasta para cada membro do grupo:

* 📄 [**`00_MAPA_GERAL_FRENTES_DE_ATUACAO.md`**](./00_MAPA_GERAL_FRENTES_DE_ATUACAO.md) — Este índice e visão macro de frentes.
* 📄 [**`FRENTE_01_MODELAGEM_FINANCEIRA_E_ROI.md`**](./FRENTE_01_MODELAGEM_FINANCEIRA_E_ROI.md) — Detalhamento de DRE, custos de tokens Gemini, VPL e ROI +378%.
* 📄 [**`FRENTE_02_PROTOTIPAGEM_E_CONTRATOS_MCP.md`**](./FRENTE_02_PROTOTIPAGEM_E_CONTRATOS_MCP.md) — Detalhamento do protótipo TypeScript, RAG e ferramentas MCP.
* 📄 [**`FRENTE_03_GOVERNANCA_GUARDRAILS_E_BACEN4966.md`**](./FRENTE_03_GOVERNANCA_GUARDRAILS_E_BACEN4966.md) — Framework Bacen 4.966, Guardrails e Kill-Switches.
* 📄 [**`FRENTE_04_GESTAO_DE_PRODUTO_BPMN_E_UX.md`**](./FRENTE_04_GESTAO_DE_PRODUTO_BPMN_E_UX.md) — Mapeamento BPMN 2.0 com raias, UX do WhatsApp e SLA.
* 📄 [**`MATRIZ_DE_TAREFAS_E_ESPECIFICACOES.md`**](./MATRIZ_DE_TAREFAS_E_ESPECIFICACOES.md) — 10 Tarefas Principais e 50 Especificações de execução.
