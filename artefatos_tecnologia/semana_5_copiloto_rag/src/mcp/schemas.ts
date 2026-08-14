/**
 * Inteli MBA — Módulo 1 (Banco Tradição)
 * Definição dos Schemas do Protocolo MCP (Model Context Protocol)
 * 
 * 💡 GUIA DIDÁTICO PARA NÃO-TÉCNICOS:
 * O protocolo MCP é como se fosse o "manual de ferramentas" da IA.
 * Em vez da IA adivinhar como consultar o Serasa ou o Banco Central,
 * este arquivo define exatamente quais parâmetros a IA deve enviar
 * (por exemplo: o CNPJ da empresa com 14 dígitos).
 */

export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, any>;
    required: string[];
  };
}

/**
 * Ferramenta 1: Consulta ao Serasa Experian (Bureau de Crédito)
 * Permite que a IA consulte dívidas negativadas e score do CNPJ.
 */
export const QuerySerasaTool: McpToolDefinition = {
  name: 'query_serasa_score',
  description: 'Consulta o score de crédito, protestos e dívidas negativadas do CNPJ no Serasa Experian.',
  inputSchema: {
    type: 'object',
    properties: {
      cnpj: {
        type: 'string',
        description: 'CNPJ da empresa sem pontuação (14 dígitos).',
      },
    },
    required: ['cnpj'],
  },
};

/**
 * Ferramenta 2: Consulta ao SCR do Banco Central do Brasil
 * Permite que a IA veja o endividamento total bancário do cliente no Bacen.
 */
export const QueryBacenScrTool: McpToolDefinition = {
  name: 'query_bacen_scr',
  description: 'Consulta o endividamento bancário total e histórico de pontualidade no Sistema de Informações de Crédito (SCR) do Banco Central.',
  inputSchema: {
    type: 'object',
    properties: {
      cnpj: {
        type: 'string',
        description: 'CNPJ da empresa contratante.',
      },
      dataBase: {
        type: 'string',
        description: 'Data base da consulta no formato YYYY-MM.',
      },
    },
    required: ['cnpj'],
  },
};

/**
 * Ferramenta 3: Cálculo de Indicadores Financeiros e Rating Interno
 * Realiza os cálculos de liquidez, margem EBITDA e alavancagem com rigor matemático.
 */
export const CalculateFinancialRatiosTool: McpToolDefinition = {
  name: 'calculate_financial_ratios',
  description: 'Calcula índices de liquidez corrente, margem EBITDA, alavancagem Dívida/EBITDA e calcula o Rating de Crédito (AA a C).',
  inputSchema: {
    type: 'object',
    properties: {
      ativoCirculante: { type: 'number', description: 'Ativo Circulante em Reais (R$)' },
      passivoCirculante: { type: 'number', description: 'Passivo Circulante em Reais (R$)' },
      receitaBruta: { type: 'number', description: 'Receita Bruta Anual (R$)' },
      ebitda: { type: 'number', description: 'EBITDA Anual (R$)' },
      dividaLiquida: { type: 'number', description: 'Dívida Líquida Total (R$)' },
      patrimonioLiquido: { type: 'number', description: 'Patrimônio Líquido (R$)' },
    },
    required: [
      'ativoCirculante',
      'passivoCirculante',
      'receitaBruta',
      'ebitda',
      'dividaLiquida',
      'patrimonioLiquido',
    ],
  },
};

/**
 * Ferramenta 4: Emissão da Minuta da Cédula de Crédito Bancário (CCB)
 * Conecta com o Core Banking para gerar o contrato final aprovado.
 */
export const IssueCcbDraftTool: McpToolDefinition = {
  name: 'issue_ccb_draft',
  description: 'Gera a minuta da Cédula de Crédito Bancário (CCB) e vincula a aprovação no Core Banking.',
  inputSchema: {
    type: 'object',
    properties: {
      proposalId: { type: 'string', description: 'ID único da proposta de crédito' },
      cnpj: { type: 'string', description: 'CNPJ do tomador' },
      valorOperacao: { type: 'number', description: 'Valor principal aprovado (R$)' },
      prazoMeses: { type: 'number', description: 'Prazo de amortização em meses' },
      taxaJurosMensal: { type: 'number', description: 'Taxa de juros (% a.m.)' },
    },
    required: ['proposalId', 'cnpj', 'valorOperacao', 'prazoMeses', 'taxaJurosMensal'],
  },
};

/**
 * Lista consolidada das ferramentas MCP suportadas pelo Agente
 */
export const ALL_BANCO_TRADICAO_MCP_TOOLS: McpToolDefinition[] = [
  QuerySerasaTool,
  QueryBacenScrTool,
  CalculateFinancialRatiosTool,
  IssueCcbDraftTool,
];
