# Detalhamento de Tarefas — Frente 2: Engenharia, RAG & Contratos MCP

> **Frente:** 2 — Tecnologia, Arquitetura & Implementação  
> **Objetivo:** Construir a PoC funcional em código (RAG Gemini) e definir os contratos de ferramentas no protocolo MCP  
> **Relevância:** 80% da nota do entregável da Semana 10 (Trilha de Tecnologia)  
> **Arquivo:** `FRENTE_02_PROTOTIPAGEM_E_CONTRATOS_MCP.md`  

---

## 🎯 1. Escopo & Entregável Esperado

Desenvolvimento de scripts funcionais (Python ou TypeScript com Google ADK) para demonstrar a viabilidade técnica de leitura de PDFs contábeis, extração de dados via RAG e execução de ferramentas sequenciais (Multi-Step) no padrão MCP (Model Context Protocol).

```mermaid
flowchart TD
    subgraph PoC ["PROTÓTIPO FUNCIONAL DE CÓDIGO"]
        InputPDF["PDF Balanço Digitalizado"] --> Parser["1. Extrator & Structurer (JSON)"]
        Parser --> RAGPrompt["2. Prompt RAG Gemini 3.6 Flash"]
        RAGPrompt --> MCPOrchestrator["3. Orquestrador MCP Multi-Step"]
        MCPOrchestrator --> ToolSerasa["Tool 1: consulta_serasa()"]
        MCPOrchestrator --> ToolSCR["Tool 2: consulta_scr_bacen()"]
        MCPOrchestrator --> ToolRating["Tool 3: calcula_rating_credit()"]
        ToolRating --> OutputReport["Pré-Parecer & Card WhatsApp"]
    end
```

---

## 📋 2. Checklist Granular de Tarefas

### 2.1 Ingestão de Documentos e RAG (Semana 5)
- [ ] **Módulo de Parsing de PDFs:** Criar script em `src/ingestion/` para extração de texto e tabelas de balanços patrimoniais.
- [ ] **Validação com Zod/Pydantic:** Garantir que os dados extraídos obedeçam a uma estrutura JSON estrita (`AtivoCirculante`, `PassivoCirculante`, `EBITDA`, `LucroLiquido`).
- [ ] **Pipeline de Embeddings e Busca Semântica:** Implementar a lógica de busca por notas explicativas nos PDFs utilizando embeddings do Gemini.

### 2.2 Arquitetura MCP & Invocação de Tools (Semana 10)
- [ ] **Definição de JSON Schemas MCP:** Escrever os esquemas das ferramentas externas acessíveis pelo agente:
  - `query_serasa_score(cnpj: string)`
  - `query_bacen_scr(cnpj: string)`
  - `calculate_financial_ratios(data: FinancialData)`
  - `issue_credit_decision(proposal_id: string, decision: string)`
- [ ] **Orquestração Multi-Step Resiliente:** Garantir tratamento de exceções (fallback/caching) quando APIs externas simularem *timeouts* ou indisponibilidade.
- [ ] **Geração do Formato Omnicanal (WhatsApp Card):** Mapear a formatação de saída para notificação com botões interativos de aprovação.

---

## 📄 3. Estrutura de Código a ser Criada em `src/`

* 📁 `src/ingestion/` — Scripts de leitura de PDF e chunking.
* 📁 `src/agent/` — Agente RAG com Google ADK / Gemini 3.6 Flash.
* 📁 `src/mcp/` — Definição das ferramentas e JSON Schemas do MCP.
* 📁 `src/samples/` — PDFs de exemplo e dados fictícios do Banco Tradição para testes da PoC.
