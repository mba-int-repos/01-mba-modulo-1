# Detalhamento de Tarefas — Frente 4: Gestão de Produto, Mapeamento BPMN 2.0 & UX do WhatsApp

> **Frente:** 4 — Produto, Experiência do Usuário (UX/UI) & Mapeamento de Processos Operacionais  
> **Objetivo:** Mapear a jornada do cliente PJ, desenhar os fluxos BPMN 2.0 com raias e projetar os Cards Interativos do WhatsApp  
> **Relevância:** 50% da nota do entregável do Módulo 1 (Trilha de Produto e Processos)  
> **Arquivo:** `FRENTE_04_GESTAO_DE_PRODUTO_BPMN_E_UX.md`  

---

## 🎯 1. Escopo & Entregável Esperado

Desenho da experiência completa do produto (*End-to-End Product Design*), unindo a modelagem de processos em **notação padrão BPMN 2.0 (ISO/IEC 19510)** com o design das interfaces de conversa (Conversational UX) no WhatsApp para o Comitê de Crédito e Gerentes PJ.

```mermaid
flowchart LR
    A["Jornada do Cliente PJ & Solicitação no WhatsApp"] --> B["Processo BPMN 2.0 To-Be (SLA 4 Dias)"]
    B --> C["Design dos Cards Interativos & Notificações HTML"]
    C --> D["Métricas de SLA, Retenção & Satisfação (NPS)"]
```

---

## 📋 2. Checklist Granular de Tarefas

### 2.1 Mapeamento e Notação de Processos BPMN 2.0
- [ ] **Diagrama As-Is (Legado - 15 Dias Úteis):** Mapear as raias do Cliente, Backoffice Júnior, Analista Sênior e Comitê Presencial, destacando os 5 gargalos operacionais.
- [ ] **Diagrama To-Be (Fase 1 - 4 Dias Úteis):** Mapear as raias do Cliente/Gerente, Copiloto RAG (Gemini), Analista Sênior (*Human-in-the-Loop*) e Diretor do Comitê de Crédito.
- [ ] **Padronização de Símbolos BPMN:** Utilizar corretamente *Start Events* (⚪), *User Tasks* (👤), *Service Tasks* (⚙️), *Script Tasks* (🧠), *Gateways XOR* (🔀) e *End Events* (🏁).

### 2.2 Design de Interface Móvel (Conversational UX / WhatsApp)
- [ ] **Layout do Card Interativo de Pré-Parecer:** Projetar a mensagem enviada aos diretores contendo Razão Social, CNPJ, Valor Solicitado, Rating Sugerido e Indicadores RAG (Liquidez, Dívida/EBITDA, Margem).
- [ ] **Botões Inline de Ação Rápida:** Definir as ações do Comitê: `[ 🟢 APROVAR OPERAÇÃO ]`, `[ 🟡 SOLICITAR GARANTIA COMPLEMENTAR ]`, `[ 📄 VER DOSSIÊ COMPLETO EM PDF ]`.
- [ ] **Fluxo de Transbordo Humano:** Projetar a notificação enviada ao Analista Sênior quando a IA identificar notas explicativas de risco ou inconsistências contábeis.

### 2.3 Métricas de Produto e Indicadores de Sucesso (KPIs)
- [ ] **Redução de SLA:** Acompanhar a queda do tempo total de ciclo de 15 dias para 4 dias úteis (Fase 1) e 4 minutos (Fase 2).
- [ ] **Taxa de Erro de Digitação:** Zerar o erro *fat-finger* de 3,5% através da extração automática via OCR/RAG.
- [ ] **Facilidade de Uso (NPS Móvel):** Medir a satisfação dos diretores ao aprovar crédito direto pelo smartphone em trânsito.
