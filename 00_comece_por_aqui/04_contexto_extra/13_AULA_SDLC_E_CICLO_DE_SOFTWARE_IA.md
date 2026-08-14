# Aula de Tecnologia: O Ciclo de Desenvolvimento de Software (SDLC) Aplicado a Sistemas de IA

> **Projeto:** MBA em IA e Dados para Negócios — Módulo 1 (Inteli)  
> **Tema:** Ciclo de Vida de Desenvolvimento de Software (SDLC — Software Development Life Cycle) Aplicado a Agentes de IA  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `13_AULA_SDLC_E_CICLO_DE_SOFTWARE_IA.md`  

---

## 🧭 1. O SDLC Aplicado a Sistemas com Inteligência Artificial

Em sistemas tradicionais, o **SDLC (Software Development Life Cycle)** segue um ciclo determinístico de 6 etapas. Quando aplicamos esse ciclo a **Sistemas de Agentes de IA Generativa e RAG** (como a esteira do Banco Tradição), cada etapa ganha uma camada adicional de **Governança, Avaliação de Incerteza e Verificabilidade**.

```mermaid
flowchart TD
    subgraph SDLC ["CICLO SDLC APLICADO A AGENTES DE IA (BANCO TRADIÇÃO)"]
        direction TB

        E1["1. PLANEJAMENTO & REQUISITOS<br/>• Requisitos Contábeis & Bacen 4.966<br/>• Definição do Escopo (Semana 5 vs 10)"] --> E2["2. DESIGN & ARQUITETURA<br/>• Processos BPMN 2.0 em Raias<br/>• System Design RAG + Schemas MCP"]
        
        E2 --> E3["3. DESENVOLVIMENTO / CODIFICAÇÃO<br/>• TypeScript + Google ADK<br/>• System Prompts Hardened & Zod Schemas"]
        
        E3 --> E4["4. TESTES & QA DE IA<br/>• Red Teaming Anti-Prompt Injection<br/>• Trava Determinística Matemática (MathCheck)"]
        
        E4 --> E5["5. IMPLANTAÇÃO / DEPLOYMENT<br/>• Serverless Cloud Run + WhatsApp Gateway<br/>• Pipeline CI/CD com Fallback Assíncrono"]
        
        E5 --> E6["6. MANUTENÇÃO & OPERAÇÕES<br/>• Audit Log Imutável (Bacen 4.966)<br/>• Shadow Mode & Concordance Rate"]
        
        E6 -.->|Refinamento Contínuo| E1
    end
```

---

## 📊 2. Mapeamento do Nosso Repositório (`01-inteli-mba`) nas 6 Etapas do SDLC

Abaixo está o de-para de como o nosso repositório cobriu **100% das 6 etapas do ciclo de vida de desenvolvimento**:

| Etapa do SDLC | Atividade no Projeto do Banco Tradição | Arquivo de Origem no Repositório |
| :--- | :--- | :--- |
| **1. Planejamento & Requisitos** | Mapeamento do Incidente 9021, justificativa de Capex (R$ 377k) e metas de SLA (15d ➔ 4h). | `docs/00_context/01_BUSINESS_CASE_BANCO_TRADICAO.md` & `docs/01_business_analysis/DIAGNOSTICO_ESTRATEGICO_SEMANA5.md` |
| **2. Design & Arquitetura** | Modelagem BPMN 2.0 em raias, System Design do WhatsApp e contratos de ferramentas MCP. | `docs/00_context/09_GUIA_BPMN_PROCESSO_CREDITO.md` & `docs/02_solution_design/ARQUITETURA_SOLUCAO_SEMANA5.md` |
| **3. Desenvolvimento (Codificação)** | Implementação do avaliador contábil, schemas MCP e prompts em TypeScript. | `src/mcp/schemas.ts`, `src/agent/systemPrompts.ts` & `src/ingestion/financialEvaluator.ts` |
| **4. Testes & QA de IA** | Validação de soma lógica contábil (`Ativo == Passivo + PL`) e bateria de testes anti-jailbreak. | `docs/00_context/FRAMEWORK_GOVERNANCA_E_GUARDRAILS.md` |
| **5. Implantação (Deployment)** | Arquitetura serverless de borda para recebimento móvel no WhatsApp e filas de resiliência. | `docs/00_context/06_INSIGHTS_E_ENGENHARIA_DE_CONTEXTO.md` |
| **6. Manutenção & Operações** | Rastreabilidade com Audit Log imutável (Bacen 4.966) e monitoramento de concordância em *Shadow Mode*. | `docs/00_context/03_GOVERNANCA_E_BACEN_4966.md` |

---
