# 04 — Subprocesso: Consultas Externas em Cascata (Fail-Fast & Otimização de Custos)

> **Autor da Modelagem:** Marcos Antonio (Contribuição Squad MBA Inteli)  
> **Ferramenta de Origem:** Bizagi Modeler  
> **Artefato:** Módulo 1 — Semana 5 (A1 Diagnóstico e Mapeamento)  
> **Arquivo Original:** `fluxos_originais/04_subprocesso_consultas_externas.png`  

---

## 🎯 1. Objetivo e Racional de Otimização Financeira

O subprocesso de **Consultas Externas** adota a arquitetura de **Execução em Cascata por Custo Crescente (*Fail-Fast Pipeline*)**. 

Em vez de disparar chamadas paralelas a todas as fontes de bureau e pagar indiscriminadamente por todas elas, o fluxo consulta primeiro os provedores gratuitos e de menor custo. Se qualquer inconsistência ou restrição impeditiva for detectada pelo Agente de IA, o fluxo encerra a proposta imediatamente, gerando economia líquida de custos de bureau para o banco.

---

## 🔄 2. Mapeamento do Fluxo (Bizagi ➔ Mermaid)

```mermaid
flowchart TD
    Start((Início Subprocesso)) --> ConsultaManual["Consulta Manual Receita 📝"]
    ConsultaManual --> PesqReceita["1. Pesquisa Automatizada Receita Federal 📑<br/><b>Custo: R$ 0,00 (Gratuito)</b><br/>CNPJ e CPF dos Sócios"]
    PesqReceita --> AnalisaResp1["Agente IA Analisa Resposta Receita 🤖"]
    AnalisaResp1 --> CheckRestr1{Com Restrição?}
    
    CheckRestr1 -- Sim --> Conclui1["Conclui Análise (Reprovado)"] --> RetornaResultado["Retorna Resultado Negativo ❌"] --> End1((Fim))
    
    CheckRestr1 -- Não --> CheckBV{Realiza Consulta Boa Vista?}
    CheckBV -- Sim --> PesqBV["2. Consulta Automatizada Boa Vista 💳<br/><b>Custo: R$ 3,20</b>"]
    PesqBV --> AnalisaResp2["Agente IA Analisa Resposta Boa Vista 🤖"]
    AnalisaResp2 --> CheckRestr2{Com Restrição?}
    
    CheckRestr2 -- Sim --> Conclui2["Conclui Análise (Reprovado)"] --> RetornaResultado
    
    CheckRestr2 -- Não --> CheckSerasa{Realiza Consulta Serasa?}
    CheckBV -- Não --> CheckSerasa
    
    CheckSerasa -- Sim --> PesqSerasa["3. Consulta Automatizada Serasa Experian 📊<br/><b>Custo: R$ 4,80</b>"]
    PesqSerasa --> AnalisaResp3["Agente IA Analisa Resposta Serasa 🤖"]
    AnalisaResp3 --> CheckRestr3{Com Restrição?}
    
    CheckRestr3 -- Sim --> Conclui3["Conclui Análise (Reprovado)"] --> RetornaResultado
    
    CheckRestr3 -- Não --> PesqBacen["4. Consulta Sistema SCR Bacen 🏛️<br/><b>Custo: R$ 18,50</b>"]
    CheckSerasa -- Não --> PesqBacen
    
    PesqBacen --> AnalisaResp4["Agente IA Analisa Resposta SCR Bacen 🤖"]
    AnalisaResp4 --> Conclui4["Conclui Análise (Aprovado em Bureaus) ✅"] --> RetornaResultadoSucesso["Retorna Dossiê Cadastral Aprovado"] --> End2((Fim))
```

---

## 💰 3. Demonstração de Economia por Reprovação Precoce

| Etapa na Cascata | Provedor / Órgão | Custo Unitário | Risco Auditado | Economia Gerada em Caso de Reprovação |
| :---: | :--- | :---: | :--- | :---: |
| **1ª Etapa** | **Receita Federal** | **R$ 0,00** | CNPJ Inapto / CPF Irregular / QSA PEP | **Economiza R$ 26,50 (100% dos bureaus pagos)** |
| **2ª Etapa** | **Boa Vista SCPC** | **R$ 3,20** | Cheques sem fundo / Protestos iniciais | **Economiza R$ 23,30 (88% do custo total)** |
| **3ª Etapa** | **Serasa Experian** | **R$ 4,80** | Score $< 600$ / Ações Judiciais / Falências | **Economiza R$ 18,50 (70% do custo total)** |
| **4ª Etapa** | **SCR Banco Central** | **R$ 18,50** | Dívidas vencidas > 90 dias / Prejuízo | — (Custo acumulado: R$ 26,50) |

> **Racional de Negócio:** Em uma carteira de 1.000 propostas mensais com taxa histórica de rejeição de 25% nas fases cadastrais preliminares, a estratégia em cascata economiza mais de **R$ 60.000,00 ao ano** apenas em tarifas de bureaus externos.
