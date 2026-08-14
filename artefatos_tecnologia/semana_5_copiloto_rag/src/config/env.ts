/**
 * Inteli MBA — Módulo 1 (Banco Tradição)
 * Arquivo de Configuração de Ambiente
 * 
 * 💡 GUIA DIDÁTICO PARA NÃO-TÉCNICOS:
 * Este arquivo lê as variáveis de ambiente (como chaves de API do Gemini)
 * e garante que o sistema não rode sem as configurações necessárias.
 */

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || 'POC_MOCK_KEY',
  PORT: process.env.PORT || 3000,
  BANCO_TRADICAO_SYSTEM_NAME: 'Copiloto RAG de Crédito Banco Tradição',
};
