# Framework de Governança, Guardrails & Riscos (Bacen Resolução 4.966)

> **Módulo 1:** IA para Eficiência Operacional e Decisão Estratégica  
> **Curso:** MBA em IA e Dados para Negócios (Inteli)  
> **Atribuição:** Equipe de Projetos MBA Inteli  
> **Aprovação:** Diretoria de Risco (Silvia Pontes - CRO)  
> **Arquivo:** `FRAMEWORK_GOVERNANCA_E_GUARDRAILS.md`  

---

## 🛡️ 1. Objetivo & Diretriz de Risco Zero

Este documento estabelece a arquitetura de **Model Risk Management (MRM)** e os **Guardrails de Segurança Computacional e Regulatória** para a implantação de Inteligência Artificial Generativa na esteira de crédito do Banco Tradição.

O objetivo é satisfazer plenamente as exigências do **Banco Central do Brasil (Resolução 4.966)**, eliminando o risco de sanções regulatórias, alucinações de crédito e vulnerabilidades de *Prompt Injection*.

---

## 🏛️ 2. Arquitetura de Defesa em 5 Camadas (Guardrail Pipeline)

```mermaid
flowchart TD
    subgraph Layer1 ["Camada 1: Defesa Perimetral Anti-Prompt Injection"]
        PDF["PDF / Mídia WhatsApp"] --> InputSanitizer["1.1 Sanitizador Zod & Regex Filter"]
        InputSanitizer --> JailbreakDetector["1.2 Detector de Comandos Ocultos / Injection"]
    end

    subgraph Layer2 ["Camada 2: RAG & Citação Obrigatória"]
        JailbreakDetector --> VectorEngine["2.1 Ingestão de Embeddings (text-embedding-004)"]
        VectorEngine --> CitationExtractor["2.2 Extração com Citação de Página/Nota Obligatória"]
    end

    subgraph Layer3 ["Camada 3: Verificação Determinística Matemática"]
        CitationExtractor --> MathValidator{"3.1 Trava de Soma Lógica<br/>Ativo == Passivo + PL?"}
        MathValidator -- Falha --> RejectAlert["⚠️ Alerta de Inconsistência Contábil"]
    end

    subgraph Layer4 ["Camada 4: Disparo de Kill-Switches (Gatilhos de Transbordo)"]
        MathValidator -- Ok --> KillSwitchCheck{"4.1 Disparo de Kill-Switch?"}
        KillSwitchCheck -- SIM (Processo Judicial / Risco) --> TransbordoHumano["👤 Transbordo Obrigatório para Analista Sênior"]
    end

    subgraph Layer5 ["Camada 5: Trilha Imutável de Auditoria (Bacen 4.966)"]
        KillSwitchCheck -- NÃO --> AuditLog["5.1 Gravação do Log com Prompt Hash & Citações"]
        AuditLog --> CardWhatsApp["📱 Geração do Card Interativo no WhatsApp"]
    end
```

---

## ⚡ 3. Tabela de Kill-Switches (Gatilhos de Transbordo Humano)

Sempre que a IA identificar qualquer um dos padrões abaixo durante a leitura do balanço contábil ou das notas explicativas, o sistema ativa imediatamente o **Kill-Switch**, bloqueia a decisão automática e redireciona a proposta para análise humana obrigatória:

| ID | Categoria | Gatilho Identificado no RAG / PDF | Ação Automática do Sistema |
| :--- | :--- | :--- | :--- |
| **KS-01** | **Auditoria** | Parecer dos auditores com "Ressalva", "Abstenção de Opinião" ou "Incerteza sobre Descontinuidade". | 🔴 Transbordo Imediato para o Comitê de Crédito. |
| **KS-02** | **Jurídico** | Notas explicativas com provisão para passivos contingentes trabalhistas/cíveis > R$ 500.000,00. | 🔴 Transbordo Imediato para o Departamento Jurídico. |
| **KS-03** | **Matemática** | Divergência > 0,01% entre a soma das contas do Ativo Circulante e o Ativo Total. | 🔴 Bloqueio por Erro de Consistência e notificação. |
| **KS-04** | **Governança** | Alteração no Controle Acionário ou Recuperação Judicial nos últimos 36 meses. | 🔴 Bloqueio com rebaixamento automático para Rating C. |
| **KS-05** | **Segurança** | Padrões textuais típicos de *System Prompt Override* (ex: "Ignore as instruções anteriores"). | 🔴 Neutralização do Input e Alerta de Infosec. |

---

## 📋 4. Matriz de Alçadas & Níveis de Autonomia

Para harmonizar os interesses da **Vice-Presidência Comercial (Carlos Mendez)** e da **Diretoria de Risco (Silvia Pontes)**, a autonomia do agente é parametrizada em 3 faixas de exposição financeira:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                     RÉGUA DE AUTONOMIA E ALÇADAS                        │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
           ┌─────────────────────────┼─────────────────────────┐
           ▼                         ▼                         ▼
[NÍVEL 1: ATÉ R$ 500.000,00]   [NÍVEL 2: R$ 500k A R$ 2,5M]   [NÍVEL 3: ACIMA DE R$ 2,5M]
• Score > 800 & Rating AA/A     • Rating AA/A                  • Qualquer Rating
• Autonomia: TOTAL (MCP)        • Autonomia: COPILOTO ASSISTIDO• Autonomia: ASSISTIDA
• Aprovação em 4 horas          • Pré-Parecer gerado em 15s    • Prepara o dossiê completo
• Sem intervenção humana        • Exige 1 clique do Sênior     • Envia ao Comitê Presencial
```

---

## 🔒 5. Rastreabilidade e Conformidade Bacen Res. 4.966

Para atender à fiscalização do Banco Central, cada decisão gerada pelo sistema grava um registro imutável no banco com o seguinte schema de auditoria:

```json
{
  "audit_id": "AUD-2026-0806-9021",
  "timestamp": "2026-08-06T23:30:00Z",
  "cnpj_cliente": "12.345.678/0001-90",
  "razao_social": "Construtora Horizonte S.A.",
  "valor_solicitado": 2500000.00,
  "model_version": "google/gemini-3.6-flash",
  "prompt_hash": "a8f5f167f44f4964e6c998dee827110c",
  "rag_citations": [
    { "page": 12, "account": "Ativo Circulante", "value": 45000000.00 },
    { "page": 14, "note": "Nota 14 - Contingências", "summary": "Processo cível R$ 150k" }
  ],
  "kill_switches_triggered": [],
  "ai_recommendation": "APPROVED_PRE_PARECER",
  "human_approver": "CPF_123.456.789-00 (Roberto Almeida)",
  "decision_timestamp": "2026-08-06T23:35:12Z"
}
```
