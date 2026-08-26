# 02 — Subprocesso: Realizar Negociação & Triagem Interna

> **Autor da Modelagem:** Marcos Antonio (Contribuição Squad MBA Inteli)  
> **Ferramenta de Origem:** Bizagi Modeler  
> **Artefato:** Módulo 1 — Semana 5 (A1 Diagnóstico e Mapeamento)  
> **Arquivo Original:** `fluxos_originais/02_subprocesso_negociacao.png`  

---

## 🎯 1. Objetivo e Racional de Negócio

O subprocesso de **Negociação** atua como a primeira linha de defesa (*First Line of Defense*) do banco. Ele tem como objetivo:
1. Realizar a simulação financeira do produto de crédito pretendido (CCB, Capital de Giro, Antecipação de Recebíveis).
2. Consultar bases internas do banco a **custo zero** antes de disparar qualquer requisição a provedores externos pagos.
3. Checar listas restritivas de Prevenção à Lavagem de Dinheiro e Financiamento ao Terrorismo (PLD-FT), pessoas expostas politicamente (PEP) e suspeitas de fraude.
4. Formalizar a proposta comercial aceita pelo cliente para envio à esteira de crédito.

---

## 🔄 2. Mapeamento do Fluxo (Bizagi ➔ Mermaid)

```mermaid
flowchart TD
    Start((Início Subprocesso)) --> InformaCNPJ["1. Informa CNPJ da Empresa 🏢"]
    InformaCNPJ --> CheckCadastro{Existe Cadastro?}
    
    CheckCadastro -- Não --> DigitaDados["Digita Dados Cadastrais Iniciais 📝"] --> BuscaDados["2. Busca Dados da Empresa e Sócios (QSA) 👥"]
    CheckCadastro -- Sim --> BuscaDados
    
    BuscaDados --> ConsultaInterna["3. Consulta Restrições Internas 🛡️<br/>(PLD-FT, Fraudes e Blacklist Interna)"]
    ConsultaInterna --> CheckRestricaoInterna{Cliente com Restrições?}
    
    %% Reprovação no filtro interno inicial (Custo Zero)
    CheckRestricaoInterna -- Sim --> AvisaImpossibilidade["Avisa o Cliente da Impossibilidade ⛔"] --> End1((Fim - Recusado))
    
    %% Simulação Financeira
    CheckRestricaoInterna -- Não --> EscolheProduto["4. Escolhe Produto de Crédito 📦<br/>(CCB Giro, FGI Peac, Recebíveis)"]
    EscolheProduto --> SimulaFinanc["5. Efetua Simulação Financeira 🧮<br/>(Taxa, Prazo, Carência e CET)"]
    
    SimulaFinanc --> CheckAceite{Cliente aceitou a proposta?}
    CheckAceite -- Não --> End2((Fim - Desistência))
    CheckAceite -- Sim --> CriaProposta["6. Cria a Proposta Comercial Formal (ex: PROP-9021) 📑"] --> End3((Fim > OCR))
```

---

## 🔌 3. Arquitetura de Integração com o Legado (4 APIs de Baixo Impacto)

Para viabilizar este fluxo sem demandar reescrita profunda do Core Banking tradicional (IBM z14 / Mainframe), o Marcos propôs o desacoplamento via 4 contratos de API:

| API Legada | Método / Endpoint | Função no Processo | Benefício de Arquitetura |
| :--- | :--- | :--- | :--- |
| **API 1: Cadastro** | `GET /api/v1/cadastro/:cnpj` | Recupera dados cadastrais prévios e histórico de relacionamento | Evita digitação redundante de clientes ativos há anos no banco. |
| **API 2: Compliance** | `GET /api/v1/compliance/pld-ft/:cnpj` | Varre listas de sanções, BACEN-CCS, OFAC e histórico de fraude | Filtro preliminar com **custo financeiro zero**. |
| **API 3: Simulador** | `POST /api/v1/simulador/credito` | Executa cálculo de amortização (SAC/Price), spread e IOF | Motor desacoplado reutilizável para novos produtos de crédito. |
| **API 4: Proposta** | `POST /api/v1/propostas/gravar` | Registra a proposta aceita e gera número único de protocolo | Entrada oficial na esteira assíncrona de crédito. |
