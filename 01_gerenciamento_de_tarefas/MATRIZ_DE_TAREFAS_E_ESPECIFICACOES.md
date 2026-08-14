# Tarefas & Especificações de Execução — Inteli MBA

> **Projeto:** Transformação Digital da Esteira de Crédito — Banco Tradição S.A.  
> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica (Inteli MBA)  
> **Equipe de Trabalho:** Equipe de Projetos MBA Inteli  
> **Arquivo:** `MATRIZ_DE_TAREFAS_E_ESPECIFICACOES.md`  

---

## 🧭 1. Estrutura Mestra de Execução por Tarefas

Para organizar o trabalho das entregas da **Semana 5 (Artefato A1 - Formativa)** e da **Semana 10 (Artefato A2 - Somativa)**, o plano de execução foi mapeado em **10 Tarefas Principais**:

```mermaid
flowchart TD
    Goal["OBJETIVO MESTRE: TRANSFORMAÇÃO DA ESTEIRA DE CRÉDITO DO BANCO TRADIÇÃO"] --> E1["Tarefa 01: Process Mining & Log Analysis"]
    Goal --> E2["Tarefa 02: Mapeamento BPMN 2.0 em Raias"]
    Goal --> E3["Tarefa 03: Modelo Financeiro, DRE & ROI (+378%)"]
    Goal --> E4["Tarefa 04: Ingestão de PDFs e Schemas Zod"]
    Goal --> E5["Tarefa 05: Engine RAG Gemini 3.6 Flash & Dark Data"]
    Goal --> E6["Tarefa 06: Catálogo de Ferramentas MCP"]
    Goal --> E7["Tarefa 07: Governança Bacen 4.966 & Audit Log"]
    Goal --> E8["Tarefa 08: Guardrails Determinísticos & Kill-Switches"]
    Goal --> E9["Tarefa 09: Conversational UX & Cards do WhatsApp"]
    Goal --> E10["Tarefa 10: Conclusão, Síntese Estratégica & Recomendação C-Level"]
```

---

## 📑 2. Matriz de Tarefas & Especificações

---

### 🟢 TAREFA 01: Diagnóstico Forense do Log de Processos (Exhibit 3)
* **Objetivo:** Analisar os 34.442 registros do `process_log_v2.csv` e quantificar os gargalos e tempos de retenção da esteira legada.
* **Tarefas & Especificações:**
  - **Especificação 1.1:** Extrair métricas de volume e tempo médio da etapa `DATA_ENTRY` (constatando a média de 4h 15min por proposta).
  - **Especificação 1.2:** Calcular a taxa de erro *fat-finger* de 3,5% e quantificar o tempo gasto em *rollbacks* de digitação (20% do tempo de ciclo).
  - **Especificação 1.3:** Mapear a fila cadastral da etapa `CADASTRAL_REVIEW` (constatando a média de 5,7 dias úteis de espera).
  - **Especificação 1.4:** Quantificar a retenção na etapa `AGUARDANDO_COMITE` (comitê presencial semanal de quinta-feira).
  - **Especificação 1.5:** Mapear o tempo total do Incidente 9021 (Construtora Horizonte) que resultou na perda da operação em D+9.

---

### 🟢 TAREFA 02: Modelagem de Processos BPMN 2.0 em Raias (*Swimlanes*)
* **Objetivo:** Mapear os fluxos de processos *As-Is* (15 dias úteis) e *To-Be* (4 dias úteis) no padrão ISO/IEC 19510.
* **Tarefas & Especificações:**
  - **Especificação 2.1:** Desenhar o fluxo do processo legado *As-Is* em Mermaid.js.
  - **Especificação 2.2:** Desenhar o processo *To-Be* da Semana 5 com a raia do Copiloto RAG e transbordo humano (*Human-in-the-Loop*).
  - **Especificação 2.3:** Padronizar símbolos semânticos (*Start Events*, *User Tasks*, *Service Tasks*, *Gateways XOR*, *End Events*).
  - **Especificação 2.4:** Validar a redução do SLA de 15 dias úteis para 4 dias úteis na Fase 1.
  - **Especificação 2.5:** Projetar o roteamento da Esteira Tripla Dinâmica para a Fase 2 (Semana 10).

---

### 🟢 TAREFA 03: Modelagem Financeira, DRE, Tokenomics & ROI
* **Objetivo:** Construir a DRE do projeto, calcular o custo de inferência da IA e comprovar a viabilidade financeira com o Exhibit 6.
* **Tarefas & Especificações:**
  - **Especificação 3.1:** Mapear o Capex de desenvolvimento: R$ 377.000,00 (50 dias úteis de dev de 4 Devs Sênior + 1 Eng. de Dados).
  - **Especificação 3.2:** Calcular a economia operacional (Opex Avoidance) de R$ 755.040,00/ano (6,5h economizadas x R$ 96,80/h para 100 propostas/mês).
  - **Especificação 3.3:** Quantificar a preservação de margem VPL de R$ 1.050.000,00/ano (retenção de 3 clientes/ano do perfil da Construtora Horizonte).
  - **Especificação 3.4:** Calcular o custo computacional de IA (Tokenomics): R$ 0,34 por proposta (OCR R$ 0,042/pág + LLM R$ 0,019/1k tokens).
  - **Especificação 3.5:** Consolidar os indicadores finais: Payback de 5,2 meses e ROI de **+378%** no primeiro ano.

---

### 🟢 TAREFA 04: Ingestão de Balanços & Schemas de Validação Zod
* **Objetivo:** Estruturar a leitora de PDFs contábeis com schemas estritos de validação para evitar alucinações matemáticas.
* **Tarefas & Especificações:**
  - **Especificação 4.1:** Criar a estrutura em TypeScript do projeto em `artefatos_tecnologia/semana_5_copiloto_rag/`.
  - **Especificação 4.2:** Definir a interface estrita de dados contábeis em TypeScript (`FinancialEvaluationResult`).
  - **Especificação 4.3:** Implementar as funções de cálculo dos índices de Liquidez Corrente, Dívida Líquida/EBITDA e Margem EBITDA.
  - **Especificação 4.4:** Criar a base de testes contábeis usando o dataset oficial da Construtora Horizonte (`construtora_horizonte_data.json`).
  - **Especificação 4.5:** Garantir validação e execução sem erros via `npm run dev`.

---

### 🟢 TAREFA 05: Engine RAG Gemini & Resgate de Dark Data
* **Objetivo:** Construir o pipeline RAG (Retrieval-Augmented Generation) para recuperar histórico de pareceres e notas explicativas.
* **Tarefas & Especificações:**
  - **Especificação 5.1:** Definir a arquitetura do pipeline RAG utilizando embeddings do `text-embedding-004`.
  - **Especificação 5.2:** Configurar os System Prompts blindados do modelo Gemini 3.6 Flash.
  - **Especificação 5.3:** Estruturar o resgate de pareceres históricos e normas internas da política `POL-CRED-2019/01`.
  - **Especificação 5.4:** Implementar a citação obrigatória de página e nota explicativa para cada número extraído.
  - **Especificação 5.5:** Testar o tempo de resposta da inferência cognitiva (garantindo Pré-Parecer gerado em 15 segundos).

---

### 🟢 TAREFA 06: Catálogo de Ferramentas MCP (Model Context Protocol)
* **Objetivo:** Especificar os contratos de integração no padrão MCP para conexão do Agente com sistemas e bureaus externos.
* **Tarefas & Especificações:**
  - **Especificação 6.1:** Especificar a ferramenta `query_serasa_score` com entrada do CNPJ da empresa.
  - **Especificação 6.2:** Especificar a ferramenta `query_bacen_scr` para consulta de endividamento bancário no Banco Central.
  - **Especificação 6.3:** Especificar a ferramenta `calculate_financial_ratios` para cálculo determinístico de índices.
  - **Especificação 6.4:** Especificar a ferramenta `issue_ccb_draft` para emissão da minuta de crédito no Core Banking.
  - **Especificação 6.5:** Consolidar o array `ALL_BANCO_TRADICAO_MCP_TOOLS` em `src/mcp/schemas.ts`.

---

### 🟢 TAREFA 07: Governança, Audit Log & Bacen Resolução 4.966
* **Objetivo:** Garantir conformidade regulatória estrita com o Banco Central do Brasil.
* **Tarefas & Especificações:**
  - **Especificação 7.1:** Estruturar o registro de auditoria imutável (*Audit Log*) com `audit_id`, `prompt_hash`, `citations` e `approver_cpf`.
  - **Especificação 7.2:** Configurar o fluxo de aprovação fiduciária por assinatura digital do CPF do Analista/Diretor responsável.
  - **Especificação 7.3:** Mapear a Matriz de Alçadas de Crédito (Alçada 1 até R$ 500k; Alçada 2 de R$ 500k a R$ 2,5M).
  - **Especificação 7.4:** Garantir transparência de decisão (Anti-Caixa Preta) atendendo ao Art. 12 da Resolução Bacen 4.966.
  - **Especificação 7.5:** Estruturar a validação em *Shadow Mode* por 8 semanas antes do go-live da automação.

---

### 🟢 TAREFA 08: Guardrails Determinísticos & Kill-Switches
* **Objetivo:** Implementar travas de segurança automáticas que interrompem o fluxo autônomo em caso de risco.
* **Tarefas & Especificações:**
  - **Especificação 8.1:** Criar a trava `KS-01` para parecer de auditores independentes com ressalva.
  - **Especificação 8.2:** Criar a trava `KS-04` para empresas com menção a Recuperação Judicial ou Falência nas Notas Explicativas.
  - **Especificação 8.3:** Implementar a validação da soma lógica contábil (`Ativo == Passivo + Patrimônio Líquido`).
  - **Especificação 8.4:** Configurar a defesa Anti-Prompt Injection para sanitizar PDFs contendo textos maliciosos ocultos.
  - **Especificação 8.5:** Garantir o transbordo automático (*Human-in-the-Loop*) quando um Kill-Switch for acionado.

---

### 🟢 TAREFA 09: Conversational UX & Cards Interativos no WhatsApp
* **Objetivo:** Projetar a interface de conversa no WhatsApp para aprovação em 1 clique pelos diretores do Comitê.
* **Tarefas & Especificações:**
  - **Especificação 9.1:** Projetar o layout do Card Interativo de Pré-Parecer em texto formatado.
  - **Especificação 9.2:** Incluir indicadores-chave de saúde financeira no resumo (Liquidez, Dívida/EBITDA, Margem).
  - **Especificação 9.3:** Configurar os botões inline de ação: `[ 🟢 APROVAR OPERAÇÃO ]`, `[ 🟡 PEDIR GARANTIA ]`, `[ 📄 VER DOSSIÊ ]`.
  - **Especificação 9.4:** Projetar os alertas de transbordo enviados no WhatsApp do Analista Sênior em caso de exceção.
  - **Especificação 9.5:** Testar a experiência móvel no terminal com a saída formatada do protótipo TypeScript.

---

### 🟢 TAREFA 10: Conclusão, Síntese Estratégica & Recomendação C-Level
* **Objetivo:** Sintetizar o diagnóstico do Módulo 1 e consolidar as recomendações executivas para a transformação da esteira de crédito do Banco Tradição.
* **Tarefas & Especificações:**
  - **Especificação 10.1:** Sintetizar o diagnóstico do processo legado e a justificativa da escolha do processo-piloto (Copiloto RAG no WhatsApp).
  - **Especificação 10.2:** Consolidar a recomendação de investimentos de Capex (R$ 377k), Opex Avoidance (R$ 755k/ano) e preservação de VPL (R$ 1,05M/ano).
  - **Especificação 10.3:** Estruturar o plano de transição evolutiva da Fase 1 (Semana 5 - Copiloto Assistido) para a Fase 2 (Semana 10 - Esteira Tripla MCP).
  - **Especificação 10.4:** Consolidar as garantias de governança fiduciária, auditabilidade e risco regulatório zero perante a Resolução Bacen 4.966.
  - **Especificação 10.5:** Emitir o parecer executivo conclusivo para deliberação do Conselho de Administração do Banco Tradição.
