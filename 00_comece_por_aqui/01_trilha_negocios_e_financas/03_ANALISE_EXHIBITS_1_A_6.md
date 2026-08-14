# Dossiê Oficial dos Anexos (Exhibits Módulo 1) — Banco Tradição

> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica (Inteli MBA)  
> **Fonte Oficial:** `docs/exhibits-m1/` (Exhibits 1 a 6 v2)  
> **Data de Análise:** 06/08/2026  
> **Arquivo:** `03_ANALISE_EXHIBITS_1_A_6.md`  

---

## 🧭 1. Visão Geral dos 6 Exhibits Oficiais do Case

Os 6 Exhibits fornecidos no repositório trazem os dados reais e auditados da operação do Banco Tradição S.A. entre julho de 2024 e junho de 2026. Abaixo está a síntese executiva e o cruzamento dos dados de cada anexo.

```mermaid
flowchart TD
    E1["Exhibit 1: Notificação CRM (Proposta 9021)<br/>Construtora Horizonte (R$ 2.480.000,00)"] --> DecisionContext["Análise Forense e Decisão Estratégica"]
    E2["Exhibit 2: Política de Crédito POL-CRED-2019/01<br/>Regime de Risco Zero (DG-2019/01)"] --> DecisionContext
    E3["Exhibit 3: Process Log (34.442 linhas / 2.340 propostas)<br/>E Dicionário de Dados"] --> DecisionContext
    E4["Exhibit 4: Relatório de Latência de Integrações<br/>SCR Bacen (65% disp. / 32s latência)"] --> DecisionContext
    E5["Exhibit 5: Relatório PoC-IA-2026/01<br/>Bloco A (RAG/OCR R$ 0,34/dossiê) & Bloco B"] --> DecisionContext
    E6["Exhibit 6: Planilha de Custos & Volumetria<br/>(72 Pessoas, Custo Médio R$ 96,80/h)"] --> DecisionContext
```

---

## 📄 2. Raio-X Detalhado Anexo por Anexo

### 🔴 Exhibit 1 — Notificação de Cancelamento CRM (Proposta 9021)
* **Cliente:** CONSTRUTORA HORIZONTE LTDA (CNPJ: `12.345.678/0001-90`).
* **Operação:** CCB — Capital de Giro | Valor Principal: **R$ 2.480.000,00** | Prazo: 24 meses | Taxa: 19,8% a.a.
* **Perfil do Cliente:** Rating interno **AA** (score 847, PD 12m: 0,2% a 0,5%), cliente há 12 anos (desde 2014) sem atrasos.
* **Linha do Tempo:** Abertura em **29/06/2026 (D+0)**. Cancelamento em **10/07/2026 (D+9 úteis)**.
* **Gargalo:** Consumiu 9 dias úteis parado na etapa `CADASTRAL_REVIEW` do Backoffice solicitando atualização cadastral.
* **Anotação do Gerente Fábio Correia (BT-0998):** *"Cliente optou por fintech de crédito. Aprovação realizada em 24h via Open Finance... A taxa deles era 0,15% a.a. superior à nossa, mas a velocidade de liberação foi o fator decisório."*

---

### 📘 Exhibit 2 — Política de Concessão de Crédito (POL-CRED-2019/01 Rev. 4)
* **Escopo:** Segmento Middle Market (Faturamento bruto R$ 50M a R$ 300M).
* **Diretriz Mestre:** DG-2019/01 (Diretriz de Governança de Risco de Crédito instituída após a crise de 2018 — *Regime de Risco Zero*).
* **Regras de Alçada:**
  * Alçada 1 (até R$ 500k): Aprovação gerencial/superintendência.
  * Alçada 2 (R$ 500k a R$ 2,5M): Comitê de Crédito Nível 2 (quintas-feiras, 09h às 13h, quórum de 3 diretores).
  * Alçada 3 (acima de R$ 2,5M): Comitê Executivo Nível 1.
* **Setores na Watch List (§2.2):** Construção Civil, Imobiliário, Agronegócio, Fintechs/Empresas de Pagamento. Exigem elevação automática de alçada.

---

### 📊 Exhibit 3 — Log de Processamento e Dicionário (`process_log_v2.csv`)
* **Volume Auditado:** 34.442 registros cobrindo **2.340 propostas distintas** entre julho/2024 e junho/2026 (~97,5 propostas/mês).
* **Gargalos Medidos no Log:**
  * `DATA_ENTRY` (Transcrição manual de 140 campos): Média de **255 a 273 minutos (4h15m a 4h33m)**.
  * `CADASTRAL_REVIEW` (Conferência de dossiê): Média de **2.748 minutos (~5,7 dias úteis)** em casos com pendências.
  * `EXT_QUERY_SCR` (Consulta Bacen): Múltiplas falhas por `ERR_CAPTCHA_SCR`.
  * `AGUARDANDO_COMITE`: Propostas represadas até a sessão de quinta-feira.

---

### ⚡ Exhibit 4 — Desempenho das Integrações Externas (Bimestre Mai/Jun 2026)
* **Serasa Experian (API SOAP):** Latência P50: 4,5s | Timeout 30s | Disponibilidade: 92,0% | Custo: R$ 4,80/consulta.
* **SCR / BACEN (Automação Browser/CAPTCHA):** Latência P50: **32,0s** | Disponibilidade: **65,0%** | Custo: **R$ 18,50/consulta** (devido às horas de intervenção manual).
* **Boa Vista SCPC (Portal Manual):** Latência P50: 52,5s | Disponibilidade: 99,0% | Custo: R$ 3,20/consulta.
* **Receita Federal (Semi-manual):** Latência P50: 28,0s | Disponibilidade: 71,0%.
* **Core Banking (IBM z14 - COBOL MQ):** Latência P50: **0,8s** | Disponibilidade: **99,8%**.

---

### 🧪 Exhibit 5 — Prova de Conceito de IA (PoC-IA-2026/01)
* **Bloco A (Assistente RAG & Ingestão Documental):**
  * OCR em nuvem: **R$ 0,042 / página**.
  * Processamento por Modelo de Linguagem: **R$ 0,019 / mil tokens**.
  * Custo Total de Processamento por Dossiê Completo (50 págs): **`R$ 0,34 por dossiê`**.
* **Bloco B (Agente Autônomo MCP):** Testes de concordância com decisões históricas em atas.

---

### 💰 Exhibit 6 — Dados Financeiros e Operacionais Oficiais
* **Estrutura de Equipe (Aba 03):** 72 colaboradores no Departamento de Crédito e Risco.
  * Custo-hora com encargos (68%): Sênior R$ 119,32/h; Pleno R$ 84,00/h; Júnior R$ 52,50/h; Backoffice R$ 36,27/h; Gerente R$ 171,82/h.
  * **Custo-hora médio ponderado da esteira:** **`R$ 96,80 / hora`**.
* **Margem da Operação (Aba 04):**
  * CCB Capital de Giro: Ticket Médio R$ 1,85M | Prazo 24 meses | Taxa 19,8% a.a. | Spread Líquido 8,3% a.a. | Despesa Operacional 38% | **Margem de Contribuição: 5,146% a.a.**
* **Custos de TI Legados (Aba 05):** **R$ 304.194,00 / mês** (R$ 3.650.329,00 / ano).
* **Custos Unitários de Referência para Projetos (Aba 06):**
  * Desenvolvedor Sênior: R$ 1.480,00 / dia útil.
  * Engenheiro de Dados Sênior: R$ 1.620,00 / dia útil.
  * Custo operacional atual medido por proposta: **R$ 438,60 / proposta**.
