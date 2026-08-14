# Guia de Notação BPMN & Diagramação de Processos — Banco Tradição

> **Projeto:** MBA em IA e Dados para Negócios — Módulo 1 (Inteli)  
> **Tema:** Notação Padrão de Processos de Negócio (BPMN — Business Process Model and Notation)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `09_GUIA_BPMN_PROCESSO_CREDITO.md`  

---

## 🧭 1. O que é BPMN e Por Que Ele É Fundamental no MBA?

**BPMN (Business Process Model and Notation)** é o padrão internacional ISO/IEC 19510 adotado no mundo corporativo para modelar, desenhar e automatizar processos de negócios de ponta a ponta.

Enquanto um fluxograma comum apenas mostra caixas de texto com setas, o **BPMN introduz semântica estrita de governança**, separando claramente **quem executa** cada tarefa (por raias/departamentos), **quais eventos disparam o fluxo** e **onde acontecem as decisões lógicas**.

---

## 🧩 2. Os 4 Elementos Fundamentais da Notação BPMN

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                          ELEMENTOS BÁSICOS DO BPMN                        │
└─────────────────────────────────────┬─────────────────────────────────────┘
                                      │
       ┌──────────────────────────────┼──────────────────────────────┐
       ▼                              ▼                              ▼
[SWIMLANES / RAIAS]          [EVENTOS (CIRCULARES)]         [TAREFAS (RETANGULARES)]
Divisão por papéis:          • ⚪ Início (Start Event)      • 👤 User Task (Humano)
• Cliente                    • ⏱️ Timer (Atraso/SLA)        • ⚙️ Service Task (Sistema/API)
• Gerente de Conta PJ        • 🏁 Fim (End Event)          • 🧠 Script Task (Motor IA)
• Copiloto RAG de IA                                         
• Analista Sênior / Comitê   [GATEWAYS (LOSANGOS)]
                             • 🔀 Exclusive Gateway (XOR): Decisão lógica sim/não
```

### Glossário BPMN Rápido:
1. **Pool / Raias (Swimlanes):** Organiza o processo em raias horizontais ou verticais para identificar visualmente a **responsabilidade fiduciária e operacional** de cada departamento.
2. **Start Event (⚪ Início):** Representado por círculo de linha fina. Marca o gatilho inicial (ex: cliente envia o PDF).
3. **End Event (🏁 Fim):** Representado por círculo de linha grossa. Marca a conclusão (ex: crédito liberado ou cancelado).
4. **User Task (👤 Tarefa do Usuário):** Ação manual executada por uma pessoa (ex: analista digita no Excel).
5. **Service / AI Task (⚙️/🧠 Tarefa do Sistema/IA):** Ação automatizada executada por código ou LLM (ex: RAG extrai balanço).
6. **Exclusive Gateway (🔀 Decisão XOR):** Losango com interrogação onde o fluxo toma um único caminho exclusivo (ex: Balanço consistente? SIM ➔ Segue / NÃO ➔ Alerta).

---

## 📐 3. Diagrama BPMN 2.0 em Markdown (Processo "As-Is" vs. "To-Be")

O Markdown suporta perfeitamente a notação BPMN utilizando **Mermaid.js com Raias (`subgraph`) e Nomes de Nós Semânticos**.

### 🔴 3.1 Diagrama BPMN do Processo Legado "As-Is" (SLA: 15 Dias Úteis)

```mermaid
flowchart TD
    subgraph Pool_AsIs ["PISCINA: ESTEIRA LEGADA BANCO TRADIÇÃO (SLA: 15 DIAS ÚTEIS)"]
        direction TB

        subgraph Lane_Cliente ["Raia 1: Cliente PJ (Construtora)"]
            Start_AsIs["⚪ Start: Necessidade de Capital de Giro"] --> Task_EnvioEmail["👤 Task: Envia PDF escaneado por e-mail"]
        end

        subgraph Lane_Backoffice ["Raia 2: Backoffice & Analista Júnior"]
            Task_EnvioEmail --> Task_DigitarExcel["👤 User Task: Transcrição manual de 140 campos no Excel (4h 15min)"]
            Task_DigitarExcel --> Gateway_FatFinger{"🔀 Gateway: Erro de Digitação (3.5%)?"}
            Gateway_FatFinger -- SIM --> Task_Rollback["👤 User Task: Refazer digitação (20% retrabalho)"]
            Task_Rollback --> Task_DigitarExcel
            Gateway_FatFinger -- NÃO --> Task_ReviewCadastro["👤 User Task: CADASTRAL_REVIEW (Média 5.7 dias úteis)"]
        end

        subgraph Lane_Senior ["Raia 3: Analista Sênior"]
            Task_ReviewCadastro --> Task_SwivelChair["👤 User Task: Validação 'Cadeira Giratória' em Bureaus (1h)"]
            Task_SwivelChair --> Task_ParecerManual["👤 User Task: Redige Parecer de Crédito do zero (3h)"]
        end

        subgraph Lane_Comite ["Raia 4: Comitê de Crédito (Diretoria)"]
            Task_ParecerManual --> Timer_Quinta["⏱️ Intermediate Event: Aguarda reunião presencial de Quinta-Feira (Até 6d)"]
            Timer_Quinta --> Task_ComiteReuniao["👤 User Task: Deliberação presencial do Comitê Nível 2"]
            Task_ComiteReuniao --> Gateway_DecisaoAsIs{"🔀 Gateway: Crédito Aprovado?"}
            Gateway_DecisaoAsIs -- NÃO --> End_Cancelado["🏁 End: Proposta Cancelada / Desistência (Incidente 9021)"]
            Gateway_DecisaoAsIs -- SIM --> End_Aprovado["🏁 End: CCB Emitida após 15 Dias Úteis"]
        end
    end
```

---

### 🟢 3.2 Diagrama BPMN do Processo "To-Be" (Semana 5 — SLA: 4 Dias Úteis)

```mermaid
flowchart TD
    subgraph Pool_ToBe ["PISCINA: ESTEIRA INTELIGENTE COM COPILOTO RAG (SLA: 4 DIAS ÚTEIS)"]
        direction TB

        subgraph Lane_Gerente ["Raia 1: Gerente PJ / Cliente"]
            Start_ToBe["⚪ Start: Solicitação de Crédito"] --> Task_WAEnvio["📱 User Task: Tira foto / Envia PDF do Balanço pelo WhatsApp"]
        end

        subgraph Lane_AI ["Raia 2: Copiloto Cognitivo RAG (Gemini + ADK)"]
            Task_WAEnvio --> Task_OCR["⚙️ Service Task: OCR Extrator de Texto/Tabelas (R$ 0.042/pág)"]
            Task_OCR --> Task_RAGInfer["🧠 AI Script Task: RAG Gemini calcula liquidez, EBITDA e nota explicativa (15s)"]
            Task_RAGInfer --> Gateway_MathCheck{"🔀 Gateway: Inconsistência Contábil ou Kill-Switch?"}
            Gateway_MathCheck -- SIM --> Task_FlagAlert["⚠️ Service Task: Emite Alerta de Transbordo Humano"]
            Gateway_MathCheck -- NÃO --> Task_GenPreParecer["🧠 AI Script Task: Gera Pré-Parecer e Dossiê Estruturado"]
        end

        subgraph Lane_SeniorToBe ["Raia 3: Analista Sênior (Human-in-the-Loop)"]
            Task_FlagAlert --> Task_HumanReview["👤 User Task: Revisão Humana de Exceção no Cockpit Web"]
            Task_GenPreParecer --> Task_HumanReview
            Task_HumanReview --> Task_SignParecer["👤 User Task: Assinatura Digital do Parecer pelo CPF do Sênior (15 min)"]
        end

        subgraph Lane_ComiteToBe ["Raia 4: Diretor do Comitê de Crédito"]
            Task_SignParecer --> Task_PushWA["📱 Service Task: Dispara Card Interativo no WhatsApp do Diretor"]
            Task_PushWA --> Task_ClickApprove["📱 User Task: Aprovação em 1 clique pelo celular (Minutos)"]
            Task_ClickApprove --> End_SuccessToBe["🏁 End: Crédito Aprovado em 4 Dias Úteis (Risco Bacen Zero)"]
        end
    end
```

---

