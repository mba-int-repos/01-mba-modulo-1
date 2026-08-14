# 🛑 Parada 05: Como se Analisa com IA? Mineração e Evidência de Execução

> **Módulo:** Negócios & IA — Aula de 13/08/2026 (Inteli MBA)  
> **Tema:** Mineração de Processos (*Process Mining*), Análise de Event Logs e Trilha de Auditoria  
> **Arquivo:** `05_PARADA_COMO_SE_ANALISA_COM_IA.md`  

---

## 🧭 1. Mineração de Processos (*Process Mining*)
Em vez de desenhar processos baseados em opiniões, a **Mineração de Processos** utiliza os rastros digitais (*Event Logs*) deixados nos sistemas de TI.

### 📋 As 3 Colunas Obrigatórias de um Event Log:
1. **Case ID:** Identificador único do processo (ex: `PROP-9021`).
2. **Activity:** Nome da etapa executada (ex: `CADASTRAL_REVIEW`).
3. **Timestamp:** Carimbo exato de data e hora de execução (ex: `2026-08-13 14:30:00`).

---

## 🔍 2. Evidência de Execução & Trilha de Auditoria
Com a **Resolução Bacen 4.966**, a IA deve registrar logs imutáveis de cada inferência realizada (`audit_id`, `prompt_hash`, `citations`, `approver_cpf`), garantindo auditabilidade regulatória plena.
