# Guia Prático do Workflow, Uso dos Exhibits & Decisão de Diretoria (C-Level)

> **Projeto:** MBA em IA e Dados para Negócios — Módulo 1 (Inteli)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Objetivo:** Esclarecer como os dados dos Exhibits funcionam no workflow do agente, como a solução opera e qual a mentalidade de gestão para decisões de crédito complexas.  
> **Arquivo:** `08_GUIA_PRATICO_WORKFLOW_E_DECISAO_CLEVEL.md`  

---

## 🧠 1. Como os Arquivos dos `Exhibits` Entram no Workflow Prático da IA?

Para entender a aplicação, imagine que a nossa solução de IA é composta por **Duas Engrenagens Principais**:

```text
 ┌────────────────────────────────────────────────────────┐
 │ 1. A BASE DE CONHECIMENTO DO BANCO (O "CÉREBRO FIXO")  │
 │    • Exhibit 2: Política de Crédito (POL-CRED-2019/01) │
 │    • 5.000 Pareceres do Dark Data (Exhibit 6)         │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │ 2. O CASO DO CLIENTE QUE CHEGOU AGORA (O "INPUT")      │
 │    • Exhibit 1: Dados da Construtora Horizonte (9021)  │
 │    • Balanço Patrimonial + DRE em PDF do Cliente       │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │ 3. O WORKFLOW DO AGENTE (RAG + GUARDRAILS + WHATSAPP) │
 └────────────────────────────────────────────────────────┘
```

### O papel exato de cada Exhibit que você baixou na pasta `exhibits-m1`:

1. **Exhibit 2 (`POL-CRED-2019/01`):**  
   Este documento Word é o **Manual de Regras do Banco**. Ele é indexado na base vetorial do RAG. Quando o agente lê o balanço de um cliente, ele "pergunta" para a base do Exhibit 2: *"Quais são as regras para uma empresa do setor X com faturamento Y?"*. O RAG responde resgatando o parágrafo exato da política.
2. **Exhibit 1 (Caso Construtora Horizonte - Proposta 9021):**  
   Este é o **Caso de Teste Real**. É o balanço do cliente que chega pelo WhatsApp ou Web para ser analisado.
3. **Exhibit 3 (`process_log_v2.csv`):**  
   É o nosso **Banco de Provas de Eficiência**. Usamos esse log de 34.442 linhas para provar que a esteira legada demorava 15 dias úteis e que a nossa solução reduz esse tempo para poucas horas.
4. **Exhibit 4 (Relatório de Latência de APIs):**  
   Indica quais APIs externas (SCR Bacen, Serasa, Receita) são lentas ou falham, justificando por que o nosso agente precisa usar uma **Arquitetura Assíncrona com Cache**.
5. **Exhibit 5 (Relatório PoC IA):**  
   Prova que o custo técnico de ler um dossiê com RAG/OCR é de apenas **R$ 0,34 por dossiê**.
6. **Exhibit 6 (Dados Financeiros e Operacionais):**  
   A planilha mestra com o custo da equipe (R$ 96,80/hora) usada no nosso **Modelo Financeiro de ROI**.

---

## 📐 2. O Passo a Passo Didático do Workflow do Agente (De Ponta a Ponta)

Vamos acompanhar o caminho que uma proposta de crédito de **R$ 2,48 Milhões** percorre no novo sistema do Banco Tradição:

```mermaid
flowchart TD
    subgraph Passo1 ["ETAPA 1: INGESTÃO (WhatsApp / Web)"]
        A1["Gerente Fábio Correia recebe o PDF do Balanço da Construtora Horizonte em reunião"]
        A1 --> A2["Envia o PDF do Balanço diretamente no chat do WhatsApp da IA do Banco"]
    end

    subgraph Passo2 ["ETAPA 2: EXTRAÇÃO & LEITURA RAG (15 Segundos)"]
        A2 --> B1["O Extrator OCR lê o PDF de 50 páginas (Custo: R$ 0,34)"]
        B1 --> B2["O Agente RAG extrai os dados em formato JSON estrito Zod: Ativo, Passivo, EBITDA"]
        B2 --> B3["O RAG consulta a base do Exhibit 2 (POL-CRED): identifica regra de Watch List §2.2 para Construção Civil"]
        B3 --> B4["O RAG busca no Dark Data (5.000 pareceres): descobre histórico favorável do cliente em 2022"]
    end

    subgraph Passo3 ["ETAPA 3: MITIGAÇÃO DE RISCO & GUARDRAILS"]
        B4 --> C1{"Trava Determinística Matemática:<br/>Ativo == Passivo + PL?"}
        C1 -- Falha --> C_Err["⚠️ Alerta de Inconsistência Contábil no Balanço"]
        C1 -- Ok --> C2{"Checagem de Kill-Switches:<br/>Ação judicial / Ressalva?"}
        C2 -- Dispara Kill Switch --> C_KS["🔴 Transbordo Obrigatório para Jurídico / Comitê"]
        C2 -- Sem Impeditivo --> C3["Cálculo dos Índices: Liquidez = 1,85 | Dívida/EBITDA = 1,22x | Rating AA"]
    end

    subgraph Passo4 ["ETAPA 4: REVISÃO & DECISÃO C-LEVEL (Minutos)"]
        C3 --> D1["Agente gera o Pré-Parecer Contábil completo"]
        D1 --> D2["Analista Sênior revisa o Pré-Parecer no Cockpit Web em 15 minutos e assina"]
        D2 --> D3["Sistema dispara Card Interativo no WhatsApp do Diretor Roberto Almeida"]
        D3 --> D4["Diretor lê os índices no celular e aprova com 1 toque no botão [ 🟢 APROVAR ]"]
        D4 --> D5["SLA Total: Reduzido de 15 Dias para D+4 (Atende o CEO e estanca a perda de clientes)"]
    end
```

---

## 🏛️ 3. A Mentalidade de Diretoria (C-Level Thinking vs. Visão de Produto/Técnica)

Como um profissional com perfil técnico e de produto que está evoluindo para a gestão estratégica, você precisa enxergar que **uma decisão de crédito de R$ 2,5 Milhões não é um fluxo simples de aprovação técnica**, por 3 razões de negócios:

### 1. O Conceito de Risco de Crédito e PDD (Provisão para Devedores Duvidosos)
* **Para a Tecnologia:** Se o código rodou sem erros e o JSON foi validado, a tarefa está concluída.
* **Para a Diretoria (Roberto Almeida / Diretor de Risco):** Se o banco empresta R$ 2,5M para uma empresa que entra em *default* (calote) 6 meses depois, o regulador (Bacen) obriga o banco a provisionar 100% desse valor como **PDD (Prejuízo no Balanço)**. Isso reduz diretamente o lucro distribuído aos acionistas.
* **Sua postura de gestão:** A automação não busca apenas "aprovar rápido", mas sim **garantir que nenhum dado de risco relevante passe despercebido** nas notas explicativas.

### 2. O Dilema das Duas Trilhas no Inteli MBA (Negócios + Tecnologia)
O Inteli dividiu o MBA em duas trilhas paralelas exatamente para forçar a sua ambidestria:

* **Trilha de Tecnologia (Sua Zona de Conforto):**
  - Mapear a arquitetura, desenhar o pipeline RAG, estruturar os schemas de ferramentas MCP e garantir resiliência e baixos tempos de resposta.
* **Trilha de Negócios (Sua Oportunidade de Evolução):**
  - Demonstrar por que o projeto vale a pena do ponto de vista financeiro (**ROI de + 378% e Payback em 5,2 meses**).
  - Resolver a briga política interna do banco entre o Comercial (Carlos Mendez) e o Risco (Silvia Pontes).
  - Garantir conformidade integral com a regulação **Bacen Resolução 4.966**.

---