# Artefato de Tecnologia (Semana 5) — Arquitetura de Solução & System Design do Copiloto RAG com Canal WhatsApp

> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica  
> **Curso:** MBA em IA e Dados para Negócios (Inteli)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Prazo de Entrega:** 04/09/2026  
> **Arquivo:** `01_ARQUITETURA_COPILOTO_RAG.md`

---

## 1. Arquitetura de Solução & Visão de Produto Omnicanal

O **Copiloto RAG de Análise Contábil** foi desenhado como uma plataforma omnicanal de suporte à decisão de crédito. Ele integra o **WhatsApp como interface móvel de alta velocidade** para Gerentes de Conta e Diretores do Comitê, conectado a um motor de RAG em **TypeScript** e **Google ADK (Agent Development Kit)**.

### 📱 Por que a Interface no WhatsApp é uma Solução Transformadora?

1. **Para o Gerente de Relacionamento (Em Visita ao Cliente):**
   * Em vez de pegar os papéis do balanço, voltar para o escritório e enviar por e-mail para a fila de digitação do Backoffice (que leva D+9), o gerente tira uma foto ou envia o PDF do balanço diretamente no chat do WhatsApp com a IA.
   * Em **15 segundos**, ele recebe no celular a pré-qualificação completa de crédito do cliente, com os índices de liquidez, EBITDA e Rating estimado.

2. **Para o Comitê de Crédito (Eliminação do Gargalo das Quintas-Feiras):**
   * Operações represadas no status `AGUARDANDO_COMITE` representam **40% de todo o tempo de atraso do banco**.
   * Quando o Pré-Parecer RAG é gerado, o sistema dispara um **Card Interativo de Aprovação no WhatsApp** do Diretor do Comitê, contendo o resumo financeiro e botões de ação (`[ Aprovar Operação ]`, `[ Ver Dossiê PDF ]`).
   * O Diretor aprova a operação pelo celular em segundos, reduzindo o tempo de resposta do banco de 15 dias para poucas horas.

---

## 📐 2. Diagrama de Sequência do Pipeline Omnicanal (WhatsApp + RAG + ADK)

```mermaid
sequenceDiagram
    autonumber
    actor Gerente as 📱 Gerente de Conta / Diretor
    participant WA as 💬 WhatsApp Gateway (Webhook)
    participant App as 🖥️ Application Core (TypeScript)
    participant Ingestion as 📄 pdfExtractor & Parser
    participant VectorEngine as 🔍 VectorSearch (text-embedding-004)
    participant LLM as 🧠 Google ADK / Gemini 3.6 Flash

    Gerente->>WA: Envia PDF do Balanço / DRE via WhatsApp
    WA->>App: Dispara Webhook com mídia e metadados
    App->>Ingestion: Solicita extração e sanitização do PDF
    Ingestion-->>App: Retorna texto estruturado & tabelas contábeis
    App->>VectorEngine: Indexa embeddings contábeis

    App->>VectorEngine: Busca índices de liquidez & notas explicativas
    VectorEngine-->>App: Retorna contexto contábil relevante
    App->>LLM: Envia Contexto RAG + System Prompt Contábil (Google ADK)
    LLM-->>App: Retorna Pré-Parecer e Resumo Executivo
    App->>WA: Envia resumo formatado + Card Interativo no WhatsApp

    alt Operação > R$ 500k (Alçada do Comitê)
        WA->>Gerente: Notifica Diretor do Comitê com botões [ Aprovar ] / [ Ver Dossiê ]
        Gerente->>WA: Toca em [ Aprovar Operação ]
        WA->>App: Registra autorização fiduciária no log imutável
    end
```

---

## 🧩 3. Componentização & Módulos em TypeScript

```mermaid
flowchart TD
    subgraph ChannelLayer ["1. Camada de Borda & Canais Móveis"]
        WAClient["📱 WhatsApp Client / Meta API"] --> WAWebhook["src/channel/whatsappWebhook.ts"]
        WebCockpit["🖥️ Growth Media Studio (Web)"] --> APIRouter["src/channel/apiRouter.ts"]
    end

    subgraph IngestionLayer ["2. Camada de Ingestão & Parsing"]
        WAWebhook --> Extractor["src/ingestion/pdfExtractor.ts"]
        APIRouter --> Extractor
        Extractor --> Chunker["src/ingestion/chunker.ts"]
    end

    subgraph VectorLayer ["3. Camada Vetorial & Embeddings"]
        Chunker --> Embedder["Vector Search (text-embedding-004)"]
        Embedder --> VectorStore["src/ingestion/vectorStore.ts"]
    end

    subgraph CognitionLayer ["4. Orquestrador Cognitivo (Google ADK)"]
        VectorStore -->|Contexto Mapeado| RAGAgent["src/agent/ragAgent.ts (Google ADK)"]
        SystemPrompt["src/agent/prompts.ts"] --> RAGAgent
        RAGAgent --> CardGenerator["Geração de Pré-Parecer & Cards Interativos"]
    end

    CardGenerator -->|Notificação Ativa| WAClient
```

---

## 📄 4. Contrato do Pré-Parecer e Card Interativo no WhatsApp

### 4.1 Card de Notificação Interativa para o WhatsApp do Comitê

```text
🤖 BANCO TRADIÇÃO — NOTIFICAÇÃO DE ANÁLISE DE CRÉDITO

📋 Cliente: Construtora Horizonte S.A.
💵 Valor Solicitado: R$ 2.500.000,00 (Capital de Giro)
⭐ Rating Sugerido pela IA: AA (PD < 0,5%)

📊 RESUMO DOS INDICADORES (RAG):
• Liquidez Corrente: 1,85 (Saudável · Meta > 1,50)
• Dívida Líquida / EBITDA: 1,22x (Confortável · Meta < 2,50x)
• Margem EBITDA: 21,4% (Receita Bruta: R$ 85,0M)

⚠️ NOTAS DE ATENÇÃO:
• Nota 14: Processo cível de R$ 150k sem provisão (< 0,3% do PL).

Selecione uma ação:
[ 🟢 APROVAR OPERAÇÃO ]
[ 🟡 SOLICITAR GARANTIA COMPLEMENTAR ]
[ 📄 VER DOSSIÊ COMPLETO EM PDF ]
```
