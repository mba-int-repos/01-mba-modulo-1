# 01 — Fluxo Macro Proposto de Concessão de Crédito (Visão Negócios)

> **Autor da Modelagem:** Marcos Antonio (Contribuição Squad MBA Inteli)  
> **Ferramenta de Origem:** Bizagi Modeler  
> **Artefato:** Módulo 1 — Semana 5 (A1 Diagnóstico e Mapeamento)  
> **Arquivo Original:** `fluxos_originais/01_fluxo_macro_proposto.png`  

---

## 🎯 1. Resumo Executivo do Fluxo Macro

O fluxo macro modela o ciclo de vida ponta a ponta (*End-to-End*) da concessão de crédito Middle Market no Banco Tradição, estabelecendo pontos de decisão claros para encerramento precoce (*fail-fast*), subprocessos especializados de validação e roteamento de alçadas de aprovação baseado em risco setorial e montante financeiro.

```mermaid
flowchart TD
    Start((Início)) --> Negociacao["Subprocesso: Realizar Negociação 💬"]
    Negociacao --> CheckCliente{Cliente Aceitou Proposta?}
    
    CheckCliente -- Não --> EncerraAtendimento["Encerra Atendimento 🛑"] --> End1((Fim))
    CheckCliente -- Sim --> OCR["Subprocesso: OCR & Leitura Digital 📑"]
    
    OCR --> Consultas["Subprocesso: Consultas Externas (Bureaus) 🏛️"]
    Consultas --> CheckAprovBureaus{Aprovado nas Consultas?}
    
    CheckAprovBureaus -- Não --> EncerraAnalise["Encerra Análise"] --> ComunicaCliente["Comunica Cliente 📢"] --> End2((Fim))
    CheckAprovBureaus -- Sim --> IdentificaValor["Identifica Valor do Empréstimo e Setor 🔍"]
    
    %% Roteamento de Alçadas
    IdentificaValor --> CheckConstrucao{Setor Construção Civil?}
    CheckConstrucao -- Sim --> ComiteNivel2["Subprocesso: Comitê Nível 2 👥<br/><i>(Alçada de Risco Elevado)</i>"]
    CheckConstrucao -- Não --> CheckFintech{Setor Fintechs e Empresas de Pagamento?}
    
    CheckFintech -- Sim --> CheckValor500k{Valor > R$ 500.000,00?}
    CheckValor500k -- Sim --> ComiteNivel2
    CheckValor500k -- Não --> AprovAnalistaGerente["Subprocesso: Aprovação Analista e Gerência 👤<br/><i>(Comitê Nível 1)</i>"]
    CheckFintech -- Não --> AprovAnalistaGerente
    
    %% Decisões de Aprovação
    ComiteNivel2 --> CheckAprovComite{Aprovado no Comitê?}
    CheckAprovComite -- Não --> End3((Fim - Recusado))
    CheckAprovComite -- Sim --> AssinaturaDigital["Assinatura Digital de Contrato (CCB) ✍️"]
    
    AprovAnalistaGerente --> CheckAprovAnalista{Aprovado na Gerência?}
    CheckAprovAnalista -- Não --> End4((Fim - Recusado))
    CheckAprovAnalista -- Sim --> AssinaturaDigital
    
    %% Formalização e Integração
    AssinaturaDigital --> CheckAssinado{Assinado pelo Cliente?}
    CheckAssinado -- Não --> AssinaturaDigital
    CheckAssinado -- Sim --> IntegraLegado["Libera Proposta para Integração Legado (Core IBM z14) 🖥️"] --> End5((Fim))
```

---

## 🏛️ 2. Regras de Governança de Alçadas de Aprovação

O fluxo introduz uma matriz de alçadas inteligente para equilibrar controle de risco de crédito com agilidade operacional:

| Grupo / Setor Econômico | Faixa de Valor | Alçada de Aprovação | Justificativa de Risco / Governança |
| :--- | :--- | :---: | :--- |
| 🏗️ **Construção Civil** | Qualquer Valor | **Comitê Nível 2** | Setor com ciclos longos de recebimento, exposição a contingências trabalhistas e volatilidade de garantias imobiliárias. |
| 💳 **Fintechs e Meios de Pagamento** | $> \text{R\$\ } 500.000,00$ | **Comitê Nível 2** | Alta liquidez e escalabilidade, porém sensível a risco sistêmico de liquidação e fraude. |
| 💳 **Fintechs e Meios de Pagamento** | $\le \text{R\$\ } 500.000,00$ | **Analista + Gerência** | Baixa exposição individual, permitindo aprovação descentralizada e ágil. |
| 🏭 **Demais Setores (Indústria, Varejo, Serviços)** | Limites Padrão de Tabela | **Analista + Gerência** | Fluxo operacional padrão do Comitê Nível 1 com base nas métricas de rating interno. |

---

## 📦 3. Subprocessos Integrados ([+])

1. **Subprocesso Negociação:** Validação cadastral prévia em bases internas (PLD-FT), simulação e aceite da proposta comercial.
2. **Subprocesso OCR:** Captura de balanços e DREs, validação de completude $\ge 80\%$ e revisão assistida pelo Analista Júnior.
3. **Subprocesso Consultas Externas:** Verificação sequencial por custo crescente (Receita Federal ➔ Boa Vista ➔ Serasa ➔ SCR Bacen).
4. **Subprocesso Comitê Nível 2:** Análise colegiada deliberativa com dossiê automatizado.
5. **Subprocesso Aprovação Analista e Gerência:** Alçada simplificada com parecer assistido por IA.
