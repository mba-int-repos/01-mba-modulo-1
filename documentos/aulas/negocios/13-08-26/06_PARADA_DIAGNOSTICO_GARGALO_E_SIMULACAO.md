# 🛑 Parada 06: Diagnóstico de Processos — Gargalos, Tetos de Capacidade e Simulação

> **Módulo:** Negócios & IA — Aula de 13/08/2026 (Inteli MBA)  
> **Tema:** Diagnóstico Quantitativo, Gargalos de Processo, Teto de Capacidade e Simulação Opex  
> **Arquivo:** `06_PARADA_DIAGNOSTICO_GARGALO_E_SIMULACAO.md`  

---

## 🧭 1. Identificação de Gargalos e Tetos de Capacidade

* **Gargalo:** A etapa da esteira que apresenta a menor taxa de vazão (*throughput*) e acumula filas de espera.
* **Teto de Capacidade:** O limite máximo de solicitações que a equipe consegue processar manualmente por dia sem estourar o SLA.

---

## 📊 2. Tabela de Diagnóstico do Banco Tradição (Exhibit 3 & Exhibit 6)

| Gargalo Mapeado | Tempo Atual (As-Is) | Causa Operacional | Solução com Copiloto IA |
| :--- | :--- | :--- | :--- |
| **Digitação Manual** | 4h 15min por proposta | Ingestão analógica de PDFs no Excel | **15s via RAG Gemini** (0% erro) |
| **Fila Cadastral** | 5,7 dias úteis | Espera de certidões e verificações físicas | **Automação via APIs** |
| **Comitê Presencial** | Até 6 dias de espera | Reuniões presenciais somente às quintas | **Card Interativo no WhatsApp** |

---

## 📈 3. Simulação de Impacto Financeiro (Opex & VPL)
* **Economia Operacional (Opex Avoidance):** R$ 755.040,00/ano (eliminação de 6,5h de digitação/parecer x R$ 96,80/h).
* **Margem Retida (VPL):** R$ 1.050.000,00/ano (evitando churn de clientes AA como a Construtora Horizonte).
* **ROI do Projeto (Ano 1):** **+ 378%** com Payback de **5,2 meses**.
