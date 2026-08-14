# Artefato 1 (A1) — Diagnóstico Estratégico & Mapeamento de Processos

> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica  
> **Curso:** MBA em IA e Dados para Negócios (Inteli)  
> **Prazo Oficial de Entrega:** Domingo, 06/09/2026 às 23h59  
> **Régua Narrativa:** *O Artefato 1 Diagnostica*  
> **Equipe de Trabalho:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `ARTEFATO_A1_DIAGNOSTICO_ESTRATEGICO_SEMANA5.md`  

---

## 🎯 1. Resumo Executivo e Diagnóstico de Entrada

O **Banco Tradição S.A.** é uma instituição financeira consolidada no segmento *Middle Market* (atendendo empresas com faturamento bruto anual entre R$ 50 milhões e R$ 300 milhões). A instituição opera sob o legado da **Diretriz de Governança DG-2019/01 (Regime de Risco Zero)**, instituída pelo Conselho de Administração após a crise de crédito de 2018, que gerou R$ 1,2 bilhão em Provisão para Crédito de Liquidação Duvidosa (PCLD).

Esse rigor excessivo engessou o processo de concessão de crédito em verificações manuais e redundantes, resultando em um **SLA médio de 15 dias úteis (D+15)**, enquanto Fintechs e concorrentes digitais aprovam operações em **24 horas (D+1) via Open Finance**.

### 🔴 O Evento Catalisador: Incidente Proposta nº 9021 (Exhibit 1)
No fechamento contábil de uma sexta-feira (10/07/2026 às 17h30min15s), o sistema registrou o cancelamento da **Proposta nº 9021**:
* **Cliente:** CONSTRUTORA HORIZONTE LTDA (CNPJ: `12.345.678/0001-90` — cliente há 12 anos, Rating **AA**, Score 847, Probabilidade de Inadimplência PD = 0,2% a 0,5%).
* **Operação:** Cédula de Crédito Bancário (CCB) para Capital de Giro de **R$ 2.480.000,00** (24m, taxa 19,8% a.a., spread líquido 8,3% a.a.).
* **Causa do Cancelamento:** O Gerente de Relacionamento (BT-0998) registrou no CRM: *"Cliente optou pela Fintech X. Aprovação realizada em 24h via Open Finance. Nossa esteira ainda estava em D+9 solicitando atualização cadastral no Backoffice."*
* **Prejuízo Financeiro:** Perda direta de VPL (Valor Presente Líquido) de margem de contribuição bruta de **R$ 1.050.000,00 por ano** (Exhibit 1 e Exhibit 6), além do custo afundado de 9 dias de análise humana sem conversão.

---

## 🔍 2. Análise Forense dos 5 Gargalos do Processo Legado (Exhibit 3)

Analisando os 34.442 registros do log de processos (*Process Log* — Exhibit 3) e os relatórios de latência (Exhibit 4), diagnosticamos que a ineficiência é estrutural e distribuída em 5 gargalos encadeados:

| Gargalo Operacional | Etapa Afetada | Tempo Gasto (As-Is) | Causa-Raiz Operacional & Carga Cognitiva | Impacto da Solução de IA no Processo-Piloto |
| :--- | :--- | :--- | :--- | :--- |
| **G1: Ingestão Analógica** | Entrada de Propostas | **87% das entradas** | Balanços e DREs chegam em PDFs rasterizados por e-mail, sem portal OCR de autoatendimento. | **Instantâneo:** Leitura e estruturação via OCR RAG Gemini 3.6 Flash. |
| **G2: Transcrição Manual** | `DATA_ENTRY` | **4h 15min / proposta** | Analista Júnior digita 140 campos no Excel. **Erro *fat-finger* de 3,5%** gera 20% de retrabalho. | **Reduzido para 15s** via extração estruturada com Schema Zod (**0% erro**). |
| **G3: Fila Cadastral** | `CADASTRAL_REVIEW` | **Média de 5,7 dias úteis** | Represamento de certidões e conferência manual no Backoffice (maior tempo parado no log). | **Reduzido para poucas horas** via checagem automatizada de certidões. |
| **G4: Validação Dispersa** | `RISK_ANALYSIS` | **1h 00min / proposta** | Análise "cadeira giratória" entre Serasa (4,5s), Boa Vista (52s) e SCR Bacen (32s / 65% disp.). | **Resiliência assíncrona:** Caching de dados de bureaus e orquestração de ferramentas. |
| **G5: Comitê Presencial** | `AGUARDANDO_COMITE` | **Até 6 dias corridos** | Comitê de Crédito Nível 2 reúne-se **apenas às quintas-feiras** (9h às 13h). Propostas ficam estagnadas. | **Aprovação em minutos** via Card Interativo no WhatsApp do Diretor. |

---

## 📐 3. Mapeamento de Processos em Notação BPMN 2.0 (ISO/IEC 19510)

### 🔴 3.1 Diagrama BPMN do Processo Legado "As-Is" (SLA Total: 15 Dias Úteis)

```mermaid
flowchart TD
    subgraph Pool_AsIs ["ESTEIRA LEGADA BANCO TRADIÇÃO (SLA: 15 DIAS ÚTEIS)"]
        direction TB

        subgraph Lane_Cliente ["Cliente PJ (Construtora)"]
            Start_AsIs["⚪ Start: Necessidade de Capital de Giro"] --> Task_EnvioEmail["👤 Task: Envia PDF escaneado por e-mail"]
        end

        subgraph Lane_Backoffice ["Backoffice & Analista Júnior"]
            Task_EnvioEmail --> Task_DigitarExcel["👤 User Task: Transcrição manual de 140 campos no Excel (4h 15min)"]
            Task_DigitarExcel --> Gateway_FatFinger{"🔀 Gateway: Erro de Digitação (3,5%)?"}
            Gateway_FatFinger -- SIM --> Task_Rollback["👤 User Task: Refazer digitação (20% retrabalho)"]
            Task_Rollback --> Task_DigitarExcel
            Gateway_FatFinger -- NÃO --> Task_ReviewCadastro["👤 User Task: CADASTRAL_REVIEW (Média 5,7 dias úteis)"]
        end

        subgraph Lane_Senior ["Analista Sênior"]
            Task_ReviewCadastro --> Task_SwivelChair["👤 User Task: Validação 'Cadeira Giratória' em Bureaus (1h)"]
            Task_SwivelChair --> Task_ParecerManual["👤 User Task: Redige Parecer de Crédito do zero (3h)"]
        end

        subgraph Lane_Comite ["Comitê de Crédito (Diretoria)"]
            Task_ParecerManual --> Timer_Quinta["⏱️ Intermediate Event: Aguarda reunião presencial de Quinta-Feira (Até 6d)"]
            Timer_Quinta --> Task_ComiteReuniao["👤 User Task: Deliberação presencial do Comitê Nível 2"]
            Task_ComiteReuniao --> Gateway_DecisaoAsIs{"🔀 Gateway: Crédito Aprovado?"}
            Gateway_DecisaoAsIs -- NÃO --> End_Cancelado["🏁 End: Proposta Cancelada / Desistência (Incidente 9021)"]
            Gateway_DecisaoAsIs -- SIM --> End_Aprovado["🏁 End: CCB Emitida após 15 Dias Úteis"]
        end
    end
```

---

### 🟢 3.2 Diagrama BPMN do Processo Proposto "To-Be" (Semana 5 — SLA: 4 Dias Úteis)

```mermaid
flowchart TD
    subgraph Pool_ToBe ["ESTEIRA INTELIGENTE COM COPILOTO RAG (SLA: 4 DIAS ÚTEIS)"]
        direction TB

        subgraph Lane_Gerente ["Gerente PJ / Cliente"]
            Start_ToBe["⚪ Start: Solicitação de Crédito"] --> Task_WAEnvio["📱 User Task: Envia PDF do Balanço pelo WhatsApp"]
        end

        subgraph Lane_AI ["Copiloto Cognitivo RAG (Gemini)"]
            Task_WAEnvio --> Task_OCR["⚙️ Service Task: OCR Extrator de Texto/Tabelas (R$ 0,042/pág)"]
            Task_OCR --> Task_RAGInfer["🧠 AI Script Task: RAG Gemini calcula liquidez, EBITDA e nota explicativa (15s)"]
            Task_RAGInfer --> Gateway_MathCheck{"🔀 Gateway: Inconsistência Contábil ou Kill-Switch?"}
            Gateway_MathCheck -- SIM --> Task_FlagAlert["⚠️ Service Task: Emite Alerta de Transbordo Humano"]
            Gateway_MathCheck -- NÃO --> Task_GenPreParecer["🧠 AI Script Task: Gera Pré-Parecer e Dossiê Estruturado"]
        end

        subgraph Lane_SeniorToBe ["Analista Sênior (Human-in-the-Loop)"]
            Task_FlagAlert --> Task_HumanReview["👤 User Task: Revisão Humana de Exceção no Cockpit Web"]
            Task_GenPreParecer --> Task_HumanReview
            Task_HumanReview --> Task_SignParecer["👤 User Task: Assinatura Digital do Parecer pelo CPF do Sênior (15 min)"]
        end

        subgraph Lane_ComiteToBe ["Diretor do Comitê de Crédito"]
            Task_SignParecer --> Task_PushWA["📱 Service Task: Dispara Card Interativo no WhatsApp do Diretor"]
            Task_PushWA --> Task_ClickApprove["📱 User Task: Aprovação em 1 clique pelo celular (Minutos)"]
            Task_ClickApprove --> End_SuccessToBe["🏁 End: Crédito Aprovado em 4 Dias Úteis (Risco Bacen Zero)"]
        end
    end
```

---

## 📊 4. Matriz de Priorização Estratégica (Esforço vs. Impacto)

Para fundamentar a alocação de Capex e dos recursos de desenvolvimento (4 Devs Sênior + 1 Engenheiro de Dados — Exhibit 6), avaliamos **4 Oportunidades de Inovação**:

```text
  IMPACTO NO NEGÓCIO
    ▲
    │  ┌───────────────────────────┬───────────────────────────┐
    │  │  OPORTUNIDADE 1 (PILOTO)  │  OPORTUNIDADE 3           │
    │  │  • Copiloto RAG de PDFs & │  • Agente Autônomo MCP    │
    │  │    WhatsApp Gateway       │    Zero-Touch (Semana 10) │
    │  │    (Quick Win / Semana 5) │                           │
HIGH│  ├───────────────────────────┼───────────────────────────┤
    │  │  OPORTUNIDADE 2           │  OPORTUNIDADE 4           │
    │  │  • Dashboard de Leitura   │  • Automação Total sem    │
    │  │    e Análise Gráfica      │    Supervisão Humana      │
LOW │  │    (Task Secundária)      │    (Desconsiderar - Bacen)│
    │  └───────────────────────────┴───────────────────────────┘
    └──────────────────────────────────────────────────────────► ESFORÇO TÉCNICO & RISCO
                   LOW                         HIGH
```

### Quadro Comparativo das 4 Oportunidades:
1. **Oportunidade 1 (PROCESSO-PILOTO SELECIONADO S5): Copiloto RAG de PDFs + WhatsApp Gateway**
   * *Impacto:* **ALTO** (Reduz SLA de 15d para 4d, elimina 4h15m de digitação, zera erro de 3,5% e elimina o gargalo presencial do comitê).
   * *Esforço & Risco:* **BAIXO** (Risco Bacen Res. 4.966 Zero por manter *Human-in-the-Loop*; custo computacional de R$ 0,34 por dossiê).
2. **Oportunidade 2: Painel Web Gráfico de Leitura de Indicadores**
   * *Impacto:* **BAIXO** (Apenas visualização gráfica, sem resolver a digitação manual ou a fila de comitê).
   * *Esforço:* **BAIXO**.
3. **Oportunidade 3: Agente Autônomo MCP Zero-Touch (Trilha Expressa ≤ R$ 500k em 4min)**
   * *Impacto:* **MUITO ALTO** (Aprovação autônoma instantânea).
   * *Esforço & Risco:* **ALTO** (Exige validação em *Shadow Mode* por 8 semanas e integração COBOL via MQ). *Alvo para a Semana 10 (Artefato A2).*
4. **Oportunidade 4: Automação Total de Decisão sem Supervisão de Risco**
   * *Impacto:* **DESCONSIDERADO** (Viola frontalmente a Resolução 4.966 do Banco Central do Brasil e expõe o banco a PCLD e sanções).

---

## 🎯 5. Recomendação Oficial do Processo-Piloto & Justificativa

**Recomendação:** Priorizar a implantação do **Copiloto RAG de Ingestão Contábil integrado ao Canal de WhatsApp** como o processo-piloto oficial para a entrega do Artefato A1 (Semana 5).

### Justificativa C-Level:
1. **Atendimento ao Cliente e VPL Retido:** Elimina o estresse operacional que fez o banco perder a Construtora Horizonte (Incidente 9021), reduzindo o SLA para 4 dias úteis.
2. **Retorno Financeiro Comprovado (Exhibit 6):**
   * **Capex do Projeto:** **R$ 377.000,00** (50 dias úteis de dev).
   * **Economia Operacional (Opex Avoidance):** **R$ 755.040,00 / ano** (Eliminação de 6,5h por proposta x R$ 96,80/h para 100 propostas/mês).
   * **Preservação de Margem VPL:** **R$ 1.050.000,00 / ano** (Retenção de 3 operações/ano do perfil da Construtora Horizonte).
   * **Payback:** **`5,2 meses`** | **ROI no Ano 1:** **`+ 378%`**.
3. **Conformidade Regulatória Plena (Bacen 4.966):** Garantia de risco regulatório zero, pois a decisão final exige a assinatura digital do CPF do analista sênior (*Human-in-the-Loop*), e a IA grava logs auditáveis com citação exata de página/nota explicativa.

---

## 🔗 6. Amarração com a Trilha de Tecnologia

 O escopo do processo-piloto de Negócios conecta-se diretamente com o **Protótipo de Código TypeScript** em `artefatos_tecnologia/semana_5_copiloto_rag/`:
* Ingestão OCR e parsing estrito Zod (`src/ingestion/financialEvaluator.ts`).
* Engine RAG e System Prompts blindados contra *Prompt Injection* (`src/agent/systemPrompts.ts`).
* Schemas de validação de ferramentas MCP (`src/mcp/schemas.ts`).
* Execução e teste da simulação da Construtora Horizonte via `npm run dev` (`src/index.ts`).
