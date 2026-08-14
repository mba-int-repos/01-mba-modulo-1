# Dossiê de Contexto Executivo — Banco Tradição & O Dilema da Eficiência

> **Caso de Estudo:** Business Case Módulo 1 (Inteli MBA)  
> **Papel / Perspectiva:** Roberto Almeida (Diretor de Crédito e Risco)  
> **Arquivo:** `01_BUSINESS_CASE_BANCO_TRADICAO.md`

---

## 1. O Incidente Catalisador (Sexta-feira, 17h30)

No encerramento da janela de compensação bancária (STR) de uma sexta-feira às 17h30min15s, o terminal de Roberto Almeida registrou o alerta de **"Desistência Formalizada"** referente à Proposta nº 9021.

* **Cliente:** **Construtora Horizonte S.A.** (CNPJ ativo há 144 meses / 12 anos ininterruptos).
* **Operação:** Cédula de Crédito Bancário (CCB) para Capital de Giro no valor de **R$ 2.500.000,00**.
* **Perfil de Risco:** Rating **AA** (segundo maior da instituição, com probabilidade de inadimplência PD < 0,5%).
* **Causa do Cancelamento:** O Gerente de Relacionamento registrou no CRM: *"Cliente optou pela Fintech X. Aprovação realizada em 24h via Open Finance. Nossa esteira ainda estava em D+9 solicitando atualização cadastral."*
* **Prejuízo Financeiro:** Perda de VPL (Valor Presente Líquido) de margem de contribuição bruta de **R$ 350.000,00** e risco de perda de relacionamento da carteira Middle Market.

---

## 📐 2. Mapeamento dos 5 Gargalos Estruturais do Fluxo "As-Is"

```mermaid
flowchart TD
    subgraph G1 ["1. Ingestão Analógica (87% dos Casos)"]
        PDFInput["Balanços e DREs chegam como PDFs escaneados sem OCR via E-mail"]
    end

    subgraph G2 ["2. Digitação Manual no Excel"]
        ExcelSpreadsheet["Analista Júnior gasta 4h15min digitando 140 campos no Excel"]
        FatFinger["Taxa de Erro de Digitação: 3,5% (20% do tempo gasto em retrabalho)"]
    end

    subgraph G3 ["3. Validação 'Cadeira Giratória' (Swivel-Chair)"]
        Bureaus["Analista copia/cola dados entre Serasa, Boa Vista, Bacen e Mainframe COBOL z14"]
        LatenciaBureaus["Latência média de 45 a 60 minutos por operação"]
    end

    subgraph G4 ["4. Comitê de Crédito Presencial"]
        ComiteReuniao["Reuniões presenciais APENAS às quintas-feiras (9h às 13h)"]
        EsperaComite["Representa 40% do tempo total de ciclo (SLA = 15 dias úteis)"]
    end

    subgraph G5 ["5. Soterramento de Dark Data"]
        DarkDataStore["12 TB de histórico e 5.000 pareceres em texto livre sem reuso no Data Lake"]
    end

    PDFInput --> ExcelSpreadsheet
    ExcelSpreadsheet --> FatFinger
    FatFinger --> Bureaus
    Bureaus --> LatenciaBureaus
    LatenciaBureaus --> ComiteReuniao
    ComiteReuniao --> EsperaComite
    DarkDataStore -.->|Não Ingerido pela Regressão Logística| ExcelSpreadsheet
```

---

## ⚔️ 3. A Matriz de Conflito dos Executivos na Reunião de Crise

```mermaid
flowchart TD
    CEO["CEO (Presidência)<br/>Meta Exigida: Reduzir SLA de 15 Dias para < 72 Horas"] --> Decisao["Roberto Almeida<br/>(Diretor de Crédito e Risco)"]

    subgraph Impasse ["Conflito de Diretrizes Internas"]
        VPCorporate["Carlos Mendez (VP Comercial)<br/>Exige: Zero-Touch Underwriting<br/>Aprovação em 4h via MCP e IA Autônoma"]
        CRO["Silvia Pontes (CRO - Risco)<br/>Exige: Risco Zero & Res. 4.966 Bacen<br/>Apenas Copiloto RAG com Decisão Humana"]
        InfoSec["InfoSec / Segurança<br/>Alerta: Risco de Prompt Injection & Jailbreak<br/>em PDFs maliciosos"]
    end

    VPCorporate --> Decisao
    CRO --> Decisao
    InfoSec --> Decisao

    Decisao --> Solucao["Solução Ambidestra Progressiva<br/>Semana 5: Copiloto RAG Assistido ➔ Semana 10: Agente MCP Autônomo com Guardrails"]
```

---

## 📊 4. Tabela de Indicadores Chave de Performance (KPIs As-Is)

| Indicador Operacional | Situação Atual (As-Is) | Benchmark da Concorrência / Fintechs | Impacto Financeiro / Negócio |
| :--- | :--- | :--- | :--- |
| **SLA de Aprovação de Crédito** | **15 dias úteis (D+15)** | **24 horas (D+1)** | Perda de participação de mercado em clientes Investment Grade. |
| **Tempo de Preparação de Dossiê** | **4h 15min por proposta** | **Instantâneo / < 5 minutos** | Custo afundado de horas-homem sem garantia de conversão. |
| **Taxa de Erro de Digitação (Fat-Finger)**| **3,5% das propostas** | **0% (Automação de Leitura)** | 20% do tempo de ciclo consumido em retrabalho e "rollback". |
| **Tempo de Espera em Comitê** | **Até 6 dias corridos** | **Aprovação contínua em tempo real** | Representa 40% do tempo total de ciclo parado no status `AGUARDANDO_COMITE`. |
| **Aproveitamento de Dados Históricos**| **0% (12 TB de Dark Data)** | **Busca semântica & RAG** | Incapacidade de aprender com os 5.000 pareceres dos analistas seniores. |
