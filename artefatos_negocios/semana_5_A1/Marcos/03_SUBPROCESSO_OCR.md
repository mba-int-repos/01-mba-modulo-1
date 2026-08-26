# 03 — Subprocesso: OCR, Leitura de Documentos & Validação

> **Autor da Modelagem:** Marcos Antonio (Contribuição Squad MBA Inteli)  
> **Ferramenta de Origem:** Bizagi Modeler  
> **Artefato:** Módulo 1 — Semana 5 (A1 Diagnóstico e Mapeamento)  
> **Arquivo Original:** `fluxos_originais/03_subprocesso_ocr.png`  

---

## 🎯 1. Objetivo e Racional de Negócio

O subprocesso de **OCR e Leitura de Documentos** resolve o principal gargalo histórico diagnosticado no Banco Tradição: a digitação manual de mais de 140 campos contábeis no Excel com erro de digitação (*fat-finger*) de 3,5% e 4h15m de esforço por proposta.

### 🛡️ Princípios de Governança Aplicados:
1. **Regra de Completude Mínima de 80%:** O agente de IA analisa a qualidade e completude da extração. Se o índice for $< 80\%$ (devido a digitalizações cortadas, ilegíveis ou páginas faltantes), o sistema notifica o cliente imediatamente para novo upload, evitando tempo perdido do analista.
2. **Abordagem *Human-in-the-Loop*:** Propostas com completude $\ge 80\%$ são enviadas para a interface do **Analista Júnior**, que realiza a conferência assistida e correção pontual antes da persistência definitiva.

---

## 🔄 2. Mapeamento do Fluxo (Bizagi ➔ Mermaid)

```mermaid
flowchart TD
    Start((Início Subprocesso)) --> IdentificaDocs["1. Identifica Documentação a ser entregue 📋<br/>(Balanço, DRE, Notas Explicativas)"]
    IdentificaDocs --> LiberaWeb["2. Libera Canal de Importação de Documentos 📤"]
    
    LiberaWeb --> CheckUpload{Concluiu Importação?}
    CheckUpload -- Não --> LiberaWeb
    CheckUpload -- Sim --> ValidaQualidade["3. Agente IA Valida Qualidade do Preenchimento OCR 🔍"]
    
    ValidaQualidade --> Check80{Preenchimento acima de 80%?}
    Check80 -- Não --> MsgCliente["Envia Mensagem ao Cliente e aguarda reenvio 💬"]
    MsgCliente --> LiberaWeb
    
    Check80 -- Sim --> ValidaJunior["4. Analista Júnior Valida Documento e Dados Gravados 👤<br/><i>(Human-in-the-Loop Assistido)</i>"]
    
    ValidaJunior --> CheckDocOK{Documento OK?}
    CheckDocOK -- Não --> MsgCliente
    CheckDocOK -- Sim --> CheckGravacao{Gravação Estruturada OK?}
    
    CheckGravacao -- Não --> AtualizaDados["5. Analista Atualiza Dados Pontuais ✏️"] --> ConcluiOCR
    CheckGravacao -- Sim --> ConcluiOCR["6. Conclui Fluxo OCR & Avança para Consultas ✅"] --> End2((Fim))
```

---

## 📊 3. Matriz de Ganhos Operacionais

| Métrica | Processo Legado (As-Is) | Processo com IA + OCR (To-Be) | Ganho de Eficiência |
| :--- | :---: | :---: | :---: |
| **Tempo de Extração Cadastral** | 4 horas e 15 minutos | $\le 15$ segundos | **99,8% de redução de tempo** |
| **Taxa de Erro (*Fat-finger*)** | 3,5% dos campos digitados | 0,0% (Validação Zod / Schema) | **Eliminação de retrabalho** |
| **Intervenção Humana** | 100% manual (Digitação) | Apenas supervisão e validação | **Foco em inteligência de crédito** |
| **Tratamento de Ilegibilidade** | D+3 após análise humana | Notificação em segundos ao cliente | **Feedback em tempo real** |
