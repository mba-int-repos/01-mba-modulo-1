# Detalhamento de Tarefas — Frente 3: Governança, Guardrails & Bacen 4.966

> **Frente:** 3 — Governança, Risco, Conformidade & Segurança de IA  
> **Objetivo:** Estruturar a blindagem regulatória, mitigar alucinações e prompt injection e criar a matriz de alçadas  
> **Relevância:** 40% da nota do entregável da Semana 10 (Trilha de Negócios)  
> **Arquivo:** `FRENTE_03_GOVERNANCA_GUARDRAILS_E_BACEN4966.md`  

---

## 🎯 1. Escopo & Entregável Esperado

Construção do Framework de Governança de Inteligência Artificial do Banco Tradição, alinhado às exigências de auditabilidade da **Resolução 4.966 do Banco Central do Brasil**, com implementação de guardrails e regras determinísticas de transbordo humano.

```mermaid
flowchart TD
    PromptInput["Input do Usuário / PDF"] --> Guardrail1["1. Sanitização & Defesa Anti-Prompt Injection"]
    Guardrail1 --> RAGExecution["2. Inferencia RAG em Modelo Fechado"]
    RAGExecution --> Guardrail2["3. Trava Determinística de Validação Matemática (EBITDA, PL)"]
    Guardrail2 --> CheckKillSwitch{"4. Disparo de Kill-Switch?"}
    
    CheckKillSwitch -- SIM (Ex: Nota com Litígio) --> Transbordo["Transbordo Obrigatório para Analista Humano"]
    CheckKillSwitch -- NÃO --> AutoDecision["Decisão / Pré-Parecer Aprovado"]
```

---

## 📋 2. Checklist Granular de Tarefas

### 2.1 Conformidade com o Bacen (Resolução 4.966)
- [ ] **Mapeamento de Explicabilidade:** Garantir que para cada recomendação emitida, o sistema anexe os trechos citados das notas explicativas e o rationale de cálculo de PDD.
- [ ] **Protocolo de Trilha de Auditoria (Audit Logging):** Definir o esquema do log de auditoria imutável (timestamp, prompt hash, versão do modelo, resposta e ID do validador humano).

### 2.2 Segurança da Informação & Defesa Anti-Ataques
- [ ] **Mitigação de Prompt Injection em PDFs:** Criar protocolo de sanitização para neutralizar instruções maliciosas ocultas no texto dos balanços.
- [ ] **Filtro de Conteúdo e System Prompt Hardened:** Redigir o System Prompt oficial de produção com instruções estritas de limitação de escopo (*System Guardrails*).

### 2.3 Trava Determinística de Alucinação & Kill-Switches
- [ ] **Verificação Cruzada de Soma Lógica:** Desenvolver checagem matemática onde o LLM é impedido de emitir resultado caso `Ativo != Passivo + Patrimônio Líquido`.
- [ ] **Regras de Transbordo Obrigatório (Kill-Switches):** Mapear gatilhos de transbordo imediato para o comitê humano (ex: parecer de auditoria com ressalva, pendência judicial acima de R$ 100k, dívidas não declaradas).

---

## 📄 3. Estrutura do Documento Final a ser Gerado

O documento de saída será salvo em `docs/00_context/FRAMEWORK_GOVERNANCA_E_GUARDRAILS.md` contendo a especificação completa de mitigação de riscos e os testes de red-teaming executados.
