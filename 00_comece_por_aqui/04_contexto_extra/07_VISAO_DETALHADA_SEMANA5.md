# Detalhamento Executivo da Semana 5 — Copiloto RAG & Canal WhatsApp

> **Projeto:** Transformação da Esteira de Crédito — Banco Tradição  
> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica (Inteli MBA)  
> **Marco de Entrega:** Semana 5 — **04/09/2026** (Avaliação Formativa)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `07_VISAO_DETALHADA_SEMANA5.md`  

---

## 🧭 1. Resumo Executivo do Escopo da Semana 5

Na **Semana 5**, o foco está em **resolver o maior gargalo operacional sem assumir risco regulatório**. 

Atacamos a ferida exposta no *Incidente 9021* (perda da Construtora Horizonte após 9 dias de trâmite cadastral e digitação), implementando o **Copiloto RAG de Ingestão Contábil com Canal Móvel no WhatsApp**.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                       SÍNTESE DA ENTREGA DA SEMANA 5                    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
[O QUE SERÁ ENTREGUE EM NEGÓCIOS]                    [O QUE SERÁ ENTREGUE EM TECNOLOGIA]
• Diagnóstico Estratégico                          • Protótipo RAG de Ingestão de PDFs
• Mapeamento As-Is vs. To-Be (SLA 15d ➔ 4d)         • Extrator OCR & Parser Contábil Zod
• Matriz Esforço vs. Impacto (Quick Win)            • Gerador de Pré-Parecer & WhatsApp Card
• ROI Inicial (Economia Opex R$ 755k/ano)           • Guardrail Human-in-the-Loop (Risco Zero)
```

---

## 📐 2. Fluxograma Detalhado da Solução To-Be (Semana 5)

```mermaid
flowchart TD
    subgraph S1 ["1. ENTRADA DE DADOS & INGESTÃO MÓVEL"]
        A1["📱 Gerente de Relacionamento recebe PDF do Balanço em visita"] --> A2["Envia o PDF via WhatsApp / Portal Web do Banco"]
    end

    subgraph S2 ["2. PROCESSAMENTO COGNITIVO & RAG (15 SEGUNDOS)"]
        A2 --> B1["OCR & Parser Extrator (R$ 0,042/página)"]
        B1 --> B2["Motor RAG Gemini 3.6 Flash consulta DRE / Balanço / Notas"]
        B2 --> B3["Cálculo dos Índices: Liquidez (1,85), Alavancagem (1,22x), EBITDA"]
        B3 --> B4["Checagem de Guardrails de Inconsistência Matemática"]
    end

    subgraph S3 ["3. PRÉ-PARECER & REVISÃO HUMANA (15 MINUTOS)"]
        B4 --> C1["Geração do Pré-Parecer Contábil e Dossiê Estruturado"]
        C1 --> C2["Analista Sênior revisa os dados extraídos no Cockpit Web"]
        C2 --> C3["Analista assina digitalmente o Pré-Parecer (Human-in-the-Loop)"]
    end

    subgraph S4 ["4. APROVAÇÃO MÓVEL EM COMITÊ (MINUTOS)"]
        C3 --> D1["Sistema dispara Card Interativo no WhatsApp dos Diretores do Comitê"]
        D1 --> D2["Diretor visualiza resumo dos índices no celular"]
        D2 --> D3["Aprovação via WhatsApp com 1 toque no botão [ 🟢 APROVAR ]"]
        D3 --> D4["SLA Reduzido de 15 Dias Úteis para 4 Dias Úteis (Ganho de 73%)"]
    end
```

---

## 💎 3. Proposta de Valor Tangível (O que REALMENTE Agrega no Negócio)

### 3.1 Ganhos Operacionais & Decomposição do SLA

| Dimensão | Processo Legado As-Is | Solução Semana 5 (To-Be Copiloto) | Impacto Real para o Banco |
| :--- | :--- | :--- | :--- |
| **Tempo de Ingestão de Dados** | 4h 15min por proposta | **15 segundos** (Extração RAG/OCR) | **Redução de 99,9% no tempo de digitação** |
| **Taxa de Erro de Digitação** | 3,5% das propostas (*fat-finger*) | **0%** (Parsing estruturado com Zod) | **Elimina 20% do tempo gasto em retrabalho** |
| **Tempo de Elaboração de Parecer**| 3h 00min por proposta | **15 minutos** (Conferência do Pré-Parecer) | **Aumento de 12x na capacidade do analista** |
| **Espera de Comitê de Crédito** | Até 6 dias corridos (Sessão quinta) | **Poucos minutos** (Card no WhatsApp) | **Elimina o represamento presencial da alçada** |
| **SLA TOTAL DE APROVAÇÃO** | **15 dias úteis (D+15)** | **4 dias úteis (D+4)** | **Impede a perda de clientes para Fintechs em D+1** |
| **Custo de Tecnologia por Dossiê**| R$ 0,00 (100% manual) | **R$ 0,34 por dossiê** (RAG/OCR) | **Custo irrelevante frente ao ganho Opex** |

---

### 3.2 O Triplo Valor de Negócios para Stakeholders

1. **Para o Gerente de Relacionamento (Fábio Correia / BT-0998):**  
   Consegue responder ao cliente (ex: Construtora Horizonte) sobre a pré-qualificação em minutos durante a visita comercial, eliminando a vergonha de solicitar atualização cadastral após 9 dias.
2. **Para a Diretoria de Risco (Silvia Pontes / CRO):**  
   **Risco Regulatório ZERO perante a Resolução Bacen 4.966**. A decisão final continua exigindo a assinatura do CPF do analista humano (*Human-in-the-Loop*), e o RAG traz citação de página/nota para auditabilidade.
3. **Para o CEO & Presidência:**  
   Demonstra resultado imediato em 5 semanas, reduzindo o SLA para D+4 e comprovando retorno financeiro de **R$ 755.040,00/ano em Opex Avoidance**.

---

## 🛠️ 4. O que REALMENTE é Construído na Semana 5 vs. Semana 10

```text
┌─────────────────────────────────────────────────────────────────────────┐
│               EVOLUÇÃO DOS ENTREGÁVEIS: SEMANA 5 VS. SEMANA 10          │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
[SEMANA 5 — 04/09/2026 (FORMATIVA)]                 [SEMANA 10 — 09/10/2026 (SOMATIVA)]
• Ingestão de PDFs via OCR + RAG Gemini            • Agente Autônomo MCP Multi-Step
• Gerador de Pré-Parecer Contábil                  • Integração com APIs externas (Serasa/SCR)
• WhatsApp Gateway para envio do Card               • Execução autônoma para operações ≤ R$ 500k
• Decisão 100% Humana (Assistida)                  • Cátalogo de Tools MCP e Audit Log
• Foco: Leitura, Estruturação e Eliminação de SLA   • Foco: Ação, Autonomia Graduada e ROI Total
```

---

## 📋 5. Alinhamento com a Rubrica do Inteli MBA (Semana 5)

* **Negócios:** Mapeamento de um processo-chave com identificação de gaps e Matriz Esforço vs. Impacto.
* **Tecnologia:** Protótipo de Chatbot RAG de conhecimento interno para sintetizar respostas contábeis complexas a partir dos balanços e normas da empresa.
