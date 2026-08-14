/**
 * Inteli MBA — Módulo 1 (Banco Tradição)
 * Entry Point do Protótipo de Análise de Crédito
 * 
 * 💡 GUIA DIDÁTICO PARA NÃO-TÉCNICOS:
 * Este é o "botão de Play" do sistema!
 * Quando você executa este arquivo (`npm run dev`), ele carrega os dados
 * da Construtora Horizonte (Proposta 9021), calcula os indicadores
 * e exibe o Card do WhatsApp exatamente como o Diretor receberia no celular.
 */

import { evaluateCreditProposal } from './ingestion/financialEvaluator.js';
import sampleData from './samples/construtora_horizonte_data.json' with { type: "json" };

console.log('🚀 INICIALIZANDO PROTÓTIPO COPILOTO RAG BANCO TRADIÇÃO...');
console.log('---------------------------------------------------------');

// Executa a avaliação de crédito com os dados da Construtora Horizonte
const result = evaluateCreditProposal(sampleData);

console.log('✅ AVALIAÇÃO CONCLUÍDA COM SUCESSO:');
console.log(`- Liquidez Corrente: ${result.liquidezCorrente} (${result.statusLiquidez})`);
console.log(`- Dívida Líquida / EBITDA: ${result.alavancagemDividaEbitda}x (${result.statusAlavancagem})`);
console.log(`- Margem EBITDA: ${result.margemEbitda}%`);
console.log(`- Rating Sugerido: ${result.ratingSugerido}`);
console.log(`- Kill-Switches Disparados: ${result.killSwitchesAcionados.length}`);

console.log('\n📲 CARD NOTIFICAÇÃO GERADO PARA WHATSAPP:');
console.log('=========================================================');
console.log(result.whatsAppCardFormatted);
console.log('=========================================================');
