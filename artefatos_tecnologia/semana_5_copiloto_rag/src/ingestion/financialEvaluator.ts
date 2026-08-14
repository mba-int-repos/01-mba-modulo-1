/**
 * Inteli MBA — Módulo 1 (Banco Tradição)
 * Avaliador de Crédito e Gerador do Card Interativo do WhatsApp
 * 
 * 💡 GUIA DIDÁTICO PARA NÃO-TÉCNICOS:
 * Este módulo pega os dados contábeis da empresa (ex: Construtora Horizonte),
 * executa as contas de saúde financeira (Liquidez, Alavancagem e Margem),
 * aplica os filtros de risco do Banco Central e gera o Card de WhatsApp formatado.
 */

import sampleData from '../samples/construtora_horizonte_data.json' with { type: "json" };

export interface FinancialEvaluationResult {
  liquidezCorrente: number;
  alavancagemDividaEbitda: number;
  margemEbitda: number;
  statusLiquidez: 'Saudável' | 'Atenção' | 'Crítico';
  statusAlavancagem: 'Confortável' | 'Atenção' | 'Risco Elevado';
  ratingSugerido: 'AA' | 'A' | 'BBB' | 'BB' | 'C';
  killSwitchesAcionados: string[];
  whatsAppCardFormatted: string;
}

/**
 * Função Principal de Avaliação de Crédito
 * @param data Dados do demonstrativo contábil e notas explicativas
 */
export function evaluateCreditProposal(data: typeof sampleData): FinancialEvaluationResult {
  const { ativoCirculante, passivoCirculante, receitaBruta, ebitda, dividaLiquida } =
    data.demonstrativoContabil2025;

  // 1. Cálculo dos Índices Financeiros Principais
  // --------------------------------------------------------------------------
  // Liquidez Corrente = Capacidade de pagar contas de curto prazo (Ativo Circulante / Passivo Circulante)
  const liquidezCorrente = Number((ativoCirculante / passivoCirculante).toFixed(2));

  // Alavancagem = Quantos anos de EBITDA são necessários para pagar a Dívida Líquida
  const alavancagemDividaEbitda = Number((dividaLiquida / ebitda).toFixed(2));

  // Margem EBITDA = Rentabilidade operacional em relação à Receita Bruta Anual
  const margemEbitda = Number(((ebitda / receitaBruta) * 100).toFixed(1));

  // 2. Avaliação de Limites de Risco (Thresholds)
  // --------------------------------------------------------------------------
  const statusLiquidez =
    liquidezCorrente >= 1.5 ? 'Saudável' : liquidezCorrente >= 1.2 ? 'Atenção' : 'Crítico';

  const statusAlavancagem =
    alavancagemDividaEbitda <= 2.0 ? 'Confortável' : alavancagemDividaEbitda <= 3.0 ? 'Atenção' : 'Risco Elevado';

  // 3. Verificação de Travas Automáticas de Segurança (Kill-Switches)
  // --------------------------------------------------------------------------
  const killSwitchesAcionados: string[] = [];
  data.notasExplicativas.forEach((nota) => {
    if (nota.texto.toLowerCase().includes('recuperação judicial')) {
      killSwitchesAcionados.push(`KS-04: Menção a Recuperação Judicial na Nota ${nota.numero}`);
    }
    if (nota.texto.toLowerCase().includes('ressalva')) {
      killSwitchesAcionados.push(`KS-01: Parecer de Auditores com Ressalva na Nota ${nota.numero}`);
    }
  });

  // 4. Atribuição do Rating Sugerido
  // --------------------------------------------------------------------------
  let ratingSugerido: 'AA' | 'A' | 'BBB' | 'BB' | 'C' = 'AA';
  if (statusLiquidez === 'Crítico' || statusAlavancagem === 'Risco Elevado') {
    ratingSugerido = 'BB';
  }
  if (killSwitchesAcionados.length > 0) {
    ratingSugerido = 'C';
  }

  // 5. Formatação do Card Interativo do WhatsApp (Visão do Diretor no Celular)
  // --------------------------------------------------------------------------
  const whatsAppCardFormatted = `🤖 *BANCO TRADIÇÃO — PRÉ-PARECER DE CRÉDITO*

📋 *Cliente:* ${data.empresa.razaoSocial} (${data.empresa.cnpj})
💵 *Valor Solicitado:* R$ ${data.operacao.valorSolicitado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${data.operacao.modalidade})
⭐ *Rating Sugerido:* ${ratingSugerido} (PD < 0,5%)

📊 *INDICADORES-CHAVE (RAG):*
• Liquidez Corrente: ${liquidezCorrente.toString().replace('.', ',')} (${statusLiquidez})
• Dívida Líquida / EBITDA: ${alavancagemDividaEbitda.toString().replace('.', ',')}x (${statusAlavancagem})
• Margem EBITDA: ${margemEbitda.toString().replace('.', ',')}% (Receita Bruta: R$ ${(receitaBruta / 1e6).toFixed(1)}M)

⚠️ *NOTAS DE ATENÇÃO:*
• Nota ${data.notasExplicativas[0].numero}: ${data.notasExplicativas[0].texto}

Selecione uma ação:
[ 🟢 APROVAR OPERAÇÃO ]
[ 🟡 SOLICITAR GARANTIA COMPLEMENTAR ]
[ 📄 VER DOSSIÊ COMPLETO EM PDF ]`;

  return {
    liquidezCorrente,
    alavancagemDividaEbitda,
    margemEbitda,
    statusLiquidez,
    statusAlavancagem,
    ratingSugerido,
    killSwitchesAcionados,
    whatsAppCardFormatted,
  };
}
