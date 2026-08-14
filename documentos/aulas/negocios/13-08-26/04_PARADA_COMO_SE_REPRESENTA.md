# 🛑 Parada 04: Como se Representa? Notação BPMN e Ferramentas

> **Módulo:** Negócios & IA — Aula de 13/08/2026 (Inteli MBA)  
> **Tema:** Notação Padrão BPMN 2.0, Raias (*Swimlanes*) e Automação de Ferramentas Nativas  
> **Arquivo:** `04_PARADA_COMO_SE_REPRESENTA.md`  

---

## 🧭 1. Notação Padrão BPMN 2.0 em Raias
A representação precisa do fluxo separa as responsabilidades entre os atores operacionais:

```mermaid
flowchart TD
    subgraph ProcessoTo-Be ["ESTEIRA INTELIGENTE TO-BE"]
        direction TB
        subgraph Cliente ["Cliente / Gerente"]
            A["⚪ Envia PDF pelo WhatsApp"]
        end
        subgraph CopilotoIA ["Copiloto IA (Gemini RAG)"]
            A --> B["⚙️ Ingestão OCR & Cálculo de Índices"]
            B --> C{"🔀 Consistente?"}
        end
        subgraph Analista ["Analista Sênior (Human-in-the-Loop)"]
            C -- NÃO --> D["👤 Transbordo: Análise de Exceção"]
            C -- SIM --> E["🧠 Gera Pré-Parecer Estruturado"]
            D --> E
        end
        subgraph Diretoria ["Comitê de Crédito"]
            E --> F["📱 Card Interativo no WhatsApp"]
            F --> G["🏁 Decisão em 1 Clique"]
        end
    end
```

---

## 🛠️ 2. O que as Ferramentas de Processo Já Fazem?
* **Mapeamento em Código (Mermaid.js / PlantUML):** Representação ágil em texto direto no Markdown.
* **Motores de Execução BPMN (Camunda / Bizagi):** Orquestração de tarefas humanas (*User Tasks*) e chamadas de serviço (*Service Tasks*).
