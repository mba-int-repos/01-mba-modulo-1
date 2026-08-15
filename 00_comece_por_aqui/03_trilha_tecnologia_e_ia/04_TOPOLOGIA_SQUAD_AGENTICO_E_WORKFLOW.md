# Topologia de Squad Agêntico & Workflow de Engenharia de IA

> **Projeto:** Transformação Digital da Esteira de Crédito — Banco Tradição S.A.  
> **Módulo:** MBA em IA e Dados para Negócios — Trilha de Tecnologia, Arquitetura & IA  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `04_TOPOLOGIA_SQUAD_AGENTICO_E_WORKFLOW.md`  

---

## 🧭 1. Visão Executiva & Fundamentação da Topologia de Squad

A implantação de Inteligência Artificial Generativa em esteiras financeiras de missão crítica exige a superação do paradigma de "modelo monolítico isolado". Nenhum processo de crédito corporativo (*Middle Market*) opera sem a convergência de múltiplas competências humanas: **Gestão de Produto, Engenharia de Software, Modelagem Contábil, Segurança da Informação e Compliance Regulatório**.

Para estruturar a transformação do Banco Tradição S.A., desenhou-se uma **Topologia Hierárquica de Squad Agêntico (Agentic Software Engineering Topology)**. Cada função de engenharia e negócios é espelhada em **Agentes Especialistas**, orquestrados sob contratos estritos de entrada e saída (*Input/Output Schemas*), delimitando alçadas decisórias e garantindo o princípio de *Human-in-the-Loop* (Bacen Resolução 4.966).

```mermaid
flowchart TD
    subgraph L0 ["NÍVEL 0: ORQUESTRADOR GERAL (DIRETORIA / CHIEF AI ARCHITECT)"]
        Orchestrator["🤖 Agente Orquestrador Mestre<br/>• Decomposição de Metas & Governança Geral<br/>• Gestão de Alçadas e Deliberação Fiduciária"]
    end

    subgraph L1 ["NÍVEL 1: LÍDERES DE DOMÍNIO (TECH, PRODUTO & RISCO)"]
        LeadTech["💻 Agente Tech Lead & Architecture<br/>• Governa Engenharia, RAG, MCP e Infra"]
        LeadProd["🔄 Agente Product & Process Lead<br/>• Governa BPMN 2.0, Jornada PJ e UX WhatsApp"]
        LeadRisk["🛡️ Agente Risk & Compliance Lead<br/>• Governa Bacen 4.966, Guardrails e Kill-Switches"]
    end

    subgraph L2 ["NÍVEL 2: AGENTES EXECUTORES ESPECIALISTAS"]
        DevOCR["⚙️ Agente 01: Extrator Multimodal (OCR & Zod)"]
        DevRAG["🧠 Agente 02: RAG Engine (Gemini 3.6 Flash)"]
        DevMCP["🔌 Agente 03: Integrador MCP (APIs & Core Banking)"]
        DevQA["🧪 Agente 04: Red Teaming & QA de IA"]
        DevFin["📊 Agente 05: Modelador Financeiro (DRE & ROI)"]
    end

    Orchestrator --> LeadTech
    Orchestrator --> LeadProd
    Orchestrator --> LeadRisk

    LeadTech --> DevOCR
    LeadTech --> DevRAG
    LeadTech --> DevMCP
    LeadTech --> DevQA
    LeadProd --> DevFin
    LeadRisk --> DevQA
```

---

## 👥 2. Matriz de Papéis e Fichas de Contratos Operacionais

---

### 🏛️ NÍVEL 0: Agente Orquestrador Mestre (Chief AI Architect)
* **Missão Primária:** Manter a visão holística do sistema, decompor grandes objetivos de negócio em tarefas atômicas e orquestrar a deliberação dos agentes de Nível 1.
* **Contrato de Entrada:** Solicitação de crédito PJ com metadados da empresa e valores requeridos.
* **Mecanismos de Controle:** Matriz de Alçadas de Crédito e Guardrails Regulatórios.
* **Contrato de Saída:** Dossiê Estruturado Final com recomendação executiva de crédito para aprovação humana em 1 clique no WhatsApp.

---

### 💻 LÍDER DE DOMÍNIO 1: Agente Tech Lead & Architecture
* **Missão Primária:** Garantir a robustez da arquitetura de software, resiliência de conexões assíncronas e governança do código-fonte em TypeScript.
* **Coordena:** Agente Extrator, Agente RAG, Agente Integrador MCP e Agente QA.
* **Entregáveis:** Estrutura de microserviços, diagramas C4, esquemas de tipos estritos e pipeline de build.

---

### 🔄 LÍDER DE DOMÍNIO 2: Agente Product & Process Lead
* **Missão Primária:** Modelar o fluxo de ponta a ponta em notação padrão BPMN 2.0 (ISO/IEC 19510) e desenhar a experiência conversacional (Conversational UX) no WhatsApp.
* **Coordena:** Agente Modelador Financeiro e interfaces de usuário.
* **Entregáveis:** Diagramas de raias (*As-Is* vs. *To-Be*), layout dos Cards Interativos e acompanhamento de métricas de SLA e NPS.

---

### 🛡️ LÍDER DE DOMÍNIO 3: Agente Risk & Compliance Lead
* **Missão Primária:** Blindar o sistema contra sanções regulatórias do Banco Central e garantir o regime de Model Risk Management (MRM).
* **Coordena:** Testes de segurança, travas determinísticas e auditoria.
* **Entregáveis:** Framework de Guardrails, tabela de Kill-Switches determinísticos e especificação do Audit Log imutável.

---

## ⚙️ 3. Especificação dos Agentes Executores Especialistas (Nível 2)

---

### ⚙️ Agente 01: Extrator Multimodal (OCR & Zod Parser)
* **Função:** Ingestão de arquivos contábeis não estruturados (Balanços, DREs e Notas Explicativas em PDF escaneado).
* **Motor Cognitivo:** Gemini 3.6 Flash Multimodal + Schemas de Tipagem Zod.
* **Contrato de Saída:** Objeto JSON estruturado com balanço patrimonial sanitizado (`ativoCirculante`, `passivoCirculante`, `dividaLiquida`, `ebitda`, `receitaBruta`).
* **SLA de Execução:** Inferência e estruturação em **< 15 segundos**.

---

### 🧠 Agente 02: RAG Cognitive Engine (Retrieval-Augmented Generation)
* **Função:** Executar a recuperação semântica sobre normas internas (`POL-CRED-2019/01`), pareceres históricos e notas explicativas complexas.
* **Motor Cognitivo:** `text-embedding-004` (Vector Store) + Gemini 3.6 Flash com System Prompts Hardened.
* **Regra Inviolável:** Toda afirmação numérica ou análise qualitativa DEVE conter citação expressa do número da página e da nota explicativa de origem.
* **Contrato de Saída:** Pré-Parecer de Crédito sintetizado com rating sugerido e notas de atenção.

---

### 🔌 Agente 03: Integrador MCP (Model Context Protocol)
* **Função:** Conectar o ecossistema do agente com os sistemas legados e bureaus externos através do protocolo padrão MCP.
* **Ferramentas Governadas:**
  * `query_serasa_score`: Consulta de inadimplência e negativações de CNPJ.
  * `query_bacen_scr`: Consulta assíncrona com caching ao Sistema de Informações de Crédito do Banco Central.
  * `calculate_financial_ratios`: Motor determinístico de cálculo de liquidez e alavancagem.
  * `issue_ccb_draft`: Emissão da minuta de contrato no Core Banking (Mainframe COBOL).

---

### 🧪 Agente 04: AI Security, Red Teaming & QA
* **Função:** Executar baterias automatizadas de testes de segurança, validações lógicas e defesas anti-jailbreak.
* **Mecanismos de Defesa:**
  * **Sanitização de Input:** Bloqueio de injeções de prompt ocultas em PDFs contábeis maliciosos.
  * **MathCheck Determinístico:** Verificação matemática da equação contábil fundamental (`Ativo == Passivo + Patrimônio Líquido`).
  * **Disparo de Kill-Switches:** Transbordo humano imediato ao detectar menções a *Recuperação Judicial* (KS-04) ou *Ressalvas de Auditoria* (KS-01).

---

### 📊 Agente 05: Modelador Financeiro & Tokenomics
* **Função:** Monitorar os indicadores de retorno financeiro e viabilidade do sistema de IA.
* **Métricas Acompanhadas:**
  * **Custo Computacional:** R$ 0,34 por proposta processada.
  * **Opex Avoidance:** R$ 755.040,00/ano em economia de horas-homem (6,5h por proposta x R$ 96,80/h).
  * **Preservação de Margem VPL:** R$ 1.050.000,00/ano via redução de tempo de análise e retenção de carteira.
  * **Payback e ROI:** Payback de 5,2 meses e ROI de **+378%** no primeiro ano.

---

## 🔄 4. Protocolo de Comunicação Inter-Agentes & Workflow de Execução

O fluxo de processamento de uma proposta de crédito (ex: Proposta 9021 da Construtora Horizonte) segue a esteira sequencial abaixo:

```mermaid
sequenceDiagram
    autonumber
    actor Cliente as 📱 Gerente PJ (WhatsApp)
    participant L0 as 🤖 Orquestrador Mestre
    participant Ag1 as ⚙️ Agente Extrator (OCR)
    participant Ag2 as 🧠 Agente RAG Engine
    participant Ag4 as 🧪 Agente QA & Security
    participant Ag3 as 🔌 Agente MCP (Bureaus)
    actor Senior as 👤 Analista Sênior (HITL)
    actor Comite as 📱 Diretor Comitê (WhatsApp)

    Cliente->>L0: Envia Balanço PDF via WhatsApp
    L0->>Ag1: Delega extração e estruturação de tabelas
    Ag1-->>L0: Retorna JSON Contábil sanitizado
    L0->>Ag4: Valida integridade matemática e anti-prompt injection
    Ag4-->>L0: Confirma integridade contábil (0 falhas)
    L0->>Ag3: Consulta Serasa e SCR Bacen via MCP Tools
    Ag3-->>L0: Retorna score e endividamento consolidado
    L0->>Ag2: Gera Pré-Parecer e calcula rating sugerido
    Ag2-->>L0: Retorna Pré-Parecer fundamentado com citações
    L0->>Senior: Apresenta Pré-Parecer no Cockpit Web
    Senior->>L0: Assina digitalmente o parecer com CPF (15 min)
    L0->>Comite: Dispara Card Interativo no WhatsApp do Diretor
    Comite->>L0: Clica em [ 🟢 APROVAR OPERAÇÃO ]
    L0->>Ag3: Invoca issue_ccb_draft e emite contrato no Core Banking
```

---

## 🎯 5. Aplicabilidade como Framework de Engenharia Reutilizável

Este blueprint de Squad Agêntico foi projetado como um padrão arquitetural desacoplado, permitindo sua replicação em qualquer esteira corporativa complexa:

1. **Separação Rígida de Responsabilidades:** Elimina alucinações concentrando tarefas analíticas, determinísticas e de integração em agentes dedicados.
2. **Conformidade Regulatória Nativa:** O agente de Risk & Compliance atua como um portão de checagem obrigatório (*Quality Gate*) antes de qualquer deliberação.
3. **Escalabilidade Ambidestra:** Permite operar no modelo assistido (*Fase 1 — Copiloto*) e transicionar de forma transparente para automação graduada (*Fase 2 — Esteira Tripla MCP*).
