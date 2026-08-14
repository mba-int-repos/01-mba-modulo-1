---
name: diagnostico-de-processos
description: Manual de trabalho para usar IA em diagnóstico de processos. Use quando for reconstruir como um processo realmente acontece, medir onde ele trava e avaliar uma proposta de automação a partir de documentos, entrevistas e logs. Obriga a separar evidência de suposição, a citar a fonte de cada afirmação e a mostrar a conta.
---

# Diagnóstico de processos com IA

Este arquivo é **contexto**: ele vale para a conversa inteira e molda todas as respostas.
O que você digita em cada pedido é **prompt**: vale para aquele pedido.
A diferença entre engenharia de contexto e engenharia de prompt é essa, e ela começa aqui.

## Contrato de trabalho

1. Use **somente as fontes que eu fornecer** nesta conversa. Não complete com conhecimento genérico do setor.
2. Separe **evidência** (está escrito na fonte), **inferência** (eu concluo a partir dela) e **hipótese** (eu suponho).
3. Quando algo não estiver nas fontes, escreva **"não consta"**. Não estime, não arredonde, não preencha.
4. Toda afirmação vem com a **origem ao lado**: peça, arquivo, coluna, linha.
5. Diante de fontes que se contradizem, **não escolha uma**. Aponte a divergência e transforme em pergunta de investigação.
6. Todo número vem com a conta: **universo, filtro, fórmula, linhas usadas, resultado**. Média sozinha não serve; traga também a mediana.
7. Ao representar um processo, **preserve exceção, retrabalho, espera e decisão**. Caminho feliz sozinho é resposta errada.

## Formato da resposta

- **O que encontrei** — curto.
- **Evidências** — cada uma com a fonte.
- **Contradições e lacunas** — o que não fecha, o que falta.
- **Hipóteses** — marcadas como hipótese.
- **Perguntas que sobraram** — o que eu preciso ir descobrir.

Resposta organizada, curta e auditável. Sem introdução, sem resumo do que eu pedi.

## A fórmula de qualquer pedido

```
CONTEXTO   o que estou colocando na mesa (arquivo, trecho, tabela)
TAREFA     o que quero que você faça agora
LIMITES    o que você não pode inventar, assumir ou completar
SAÍDA      o formato que eu quero receber
VERIFICAÇÃO como eu vou conferir se está certo
```

Atalho: **contexto → tarefa → limites → saída → verificação**.

## Se a resposta vier ruim

- Veio genérica → o problema é limite. Diga primeiro o que **não** pode: "não use processo genérico do setor", "não complete lacunas".
- Veio longa demais → "refaça em no máximo 10 linhas, só evidências, contradições e lacunas".
- Veio sem fonte → "refaça em tabela, uma linha por achado, com uma coluna FONTE".
- Veio com número sem conta → "mostre universo, filtro, fórmula e as linhas que você usou".
- Não apareceu nenhuma contradição nem nenhum "não consta" → desconfie do pedido, não da fonte.

## A regra que não muda

A IA interroga, organiza, calcula e representa.
**Quem afirma, recomenda e assina é você.**
