# Modelo Financeiro Detalhado, ROI & Tokenomics (Calibrado com Exhibit 6)

> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica  
> **Curso:** MBA em IA e Dados para Negócios (Inteli)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Fonte das Premissas:** `docs/exhibits-m1/Exhibit_6_Dados_Financeiros_Operacionais_v2.xlsx` e `Exhibit_5_Relatorio_PoC_IA_v2.docx`  
> **Arquivo:** `MODELO_FINANCEIRO_E_ROI_DETALHADO.md`  

---

## 🧭 1. Resumo Executivo Financeiro Oficial

Com base nos dados contábeis e operacionais auditados do Banco Tradição S.A. (Exhibit 6), o projeto de automação da esteira Middle Market apresenta os seguintes indicadores financeiros calibrados:

* **Investimento Inicial (Capex de Inovação):** **R$ 377.000,00**  
  *(Alocação de 50 dias úteis: 4 Devs Sênior a R$ 1.480,00/dia = R$ 296k + 1 Eng. de Dados a R$ 1.620,00/dia = R$ 81k — conforme Exhibit 6, Aba 06).*
* **Economia Operacional Anual em Opex:** **R$ 755.040,00 / ano**  
  *(Eliminação de 6,5h de trabalho por proposta ao custo-hora médio ponderado de R$ 96,80/h para 100 propostas/mês — Exhibit 6, Abas 01 e 03).*
* **Margem Financeira Retida (Preservação de VPL de Carteira):** **R$ 1.050.000,00 / ano**  
  *(Retenção de 3 operações do perfil da Construtora Horizonte — R$ 350.000,00 de VPL por operação retida — Exhibit 1 e 4).*
* **Custo Computacional por Dossiê (Tokenomics + OCR):** **R$ 0,34 por dossiê completo**  
  *(Incluso OCR a R$ 0,042/pág + LLM a R$ 0,019/1k tokens — Exhibit 5 e 6).*
* **Payback Simples do Investimento:** **5,2 meses**.
* **Retorno sobre o Investimento (ROI no Ano 1):** **`+ 378%`**.

---

## 📊 2. Decomposição de Custos Unitários: "As-Is" vs. "To-Be"

### 2.1 Custo Operacional por Proposta Processada

| Componente de Custo | Situação Legada As-Is | Processo To-Be (Fase 1 RAG) | Processo To-Be (Fase 2 MCP) | Fonte / Referência |
| :--- | :--- | :--- | :--- | :--- |
| **Ingestão & Digitação (140 campos)** | 4h 15min (R$ 411,40) | 15 seg (R$ 0,34 token/OCR) | 15 seg (R$ 0,34 token/OCR) | Exhibit 3 & 6 |
| **Retrabalho Fat-Finger (3,5% erro)**| 1h 00min (R$ 96,80) | 0 min (R$ 0,00) | 0 min (R$ 0,00) | Exhibit 3 & 6 |
| **Consultas Burocráticas (SCR/Bureaus)**| R$ 26,50 (inclui HH SCR) | R$ 8,00 | R$ 8,00 | Exhibit 4 & 5 |
| **Elaboração do Parecer de Crédito** | 3h 00min (R$ 290,40) | 30 min (R$ 48,40) | Instantâneo (R$ 0,00) | Exhibit 3 & 6 |
| **CUSTO TOTAL POR PROPOSTA** | **R$ 825,10** | **R$ 56,74** | **R$ 8,34** | **`Economia: R$ 768,36 / prop`** |

*Premissa Custo-Hora Médio Ponderado da Esteira:* **R$ 96,80 / hora** (Exhibit 6, Aba 03).

---

## 🧮 3. Engenharia do Custo de IA e Processamento (Exhibit 5 & 6)

A medição oficial realizada na Prova de Conceito (Exhibit 5, Bloco A) e precificada na Aba 06 do Exhibit 6 estabelece a composição exata de custos de tecnologia:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│               CUSTO TÉCNICO DE PROCESSAMENTO POR DOSSIÊ                 │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
[RECONHECIMENTO ÓPTICO (OCR)]                       [MODELO DE LINGUAGEM (LLM)]
• 50 páginas por balanço/DRE                       • ~18.000 tokens por requisição RAG
• Custo por página: R$ 0,042                       • Custo por 1k tokens: R$ 0,019
• Custo OCR Total: R$ 2,10                         • Custo LLM Total: R$ 0,34
───────────────────────────────────────────────────────────────────────────
CUSTO TECNOLÓGICO TOTAL POR DOSSIÊ COMPLETO: R$ 0,34 (LLM RAG) + OCR
Para 100 propostas/mês = R$ 244,00 / mês de custo de IA em nuvem
```

---

## 📈 4. Análise de VPL da Construtora Horizonte (Proposta 9021)

Conforme os parâmetros oficiais do Exhibit 1 e da Aba 04 do Exhibit 6:

* **Operação Cancelada:** CCB Capital de Giro — **R$ 2.480.000,00**.
* **Prazo:** 24 meses.
* **Taxa de Juros Contratada:** 19,8% a.a.
* **Spread Líquido:** 8,3% a.a. (CDI: 11,5% a.a.).
* **Despesa Operacional:** 38%.
* **Margem de Contribuição Líquida:** **5,146% a.a.**
* **VPL da Margem Perda em 1 operação:** **`R$ 350.000,00`**.

---

## 🎯 5. DRE Projetado e Demonstrativo de Resultado (Ano 1 ao Ano 3)

| Linha da DRE do Projeto | Ano 1 | Ano 2 | Ano 3 |
| :--- | :--- | :--- | :--- |
| **Investimento em Dev Sênior/Eng. Dados (Capex)** | (R$ 377.000,00) | R$ 0,00 | R$ 0,00 |
| **Custo Tecnológico de IA/Cloud (Opex)** | (R$ 2.928,00) | (R$ 3.200,00) | (R$ 3.500,00) |
| **Economia de Horas-Homem (Opex Avoidance)** | R$ 755.040,00 | R$ 830.544,00 | R$ 913.598,00 |
| **Margem Financeira Retida (Churn Evitado)** | R$ 1.050.000,00 | R$ 1.155.000,00 | R$ 1.270.500,00 |
| **RESULTADO LÍQUIDO ACUMULADO** | **R$ 1.425.112,00** | **R$ 1.982.344,00** | **R$ 2.180.598,00** |
| **PAYBACK SIMPLES** | **`5,2 meses`** | — | — |
| **ROI ACUMULADO DO PROJETO** | **`+ 378%`** | **`+ 903%`** | **`+ 1.481%`** |
