import { OrganogramData } from '@/types/organogram';

export const organogramData: OrganogramData = {
  company: {
    name: 'Impulso Atacadista',
    description: 'Seu Atacado Parceiro de Crescimento'
  },
  levels: [
    {
      id: 'presidencia',
      title: 'Presidência',
      positions: [
        { id: 'ceo', title: 'CEO', subtitle: 'Diretor-Presidente', level: 'ceo', department: 'presidencia' }
      ]
    },
    {
      id: 'c-level',
      title: 'Diretoria Executiva',
      positions: [
        { id: 'dir-comercial', title: 'Diretor Comercial', subtitle: 'Compras e Vendas', level: 'c-level', department: 'comercial' },
        { id: 'dir-operacoes', title: 'Diretor de Operações', subtitle: 'Operações e Logística', level: 'c-level', department: 'operacoes' },
        { id: 'dir-financeiro', title: 'Diretor Financeiro', subtitle: 'CFO', level: 'c-level', department: 'financeiro' },
        { id: 'dir-tecnologia', title: 'Diretor de Tecnologia', subtitle: 'CTO/PEV', level: 'c-level', department: 'ti' }
      ]
    },
    {
      id: 'gerencia',
      title: 'Gerência Tática',
      positions: [
        { id: 'ger-compras', title: 'Gerente de Compras', subtitle: 'Comercial', level: 'manager', department: 'comercial' },
        { id: 'ger-vendas', title: 'Gerente de Vendas', subtitle: 'Comercial', level: 'manager', department: 'comercial' },
        { id: 'ger-cd', title: 'Gerente de CD', subtitle: 'Operações', level: 'manager', department: 'operacoes' },
        { id: 'ger-transporte', title: 'Gerente de Transporte', subtitle: 'Operações', level: 'manager', department: 'operacoes' },
        { id: 'ger-controle', title: 'Coord. Controle de Estoque', subtitle: 'Operações', level: 'manager', department: 'operacoes' },
        { id: 'ger-dev', title: 'Líder de Desenvolvimento', subtitle: 'Tecnologia', level: 'manager', department: 'ti' },
        { id: 'ger-dados', title: 'Analistas de Dados', subtitle: 'Tecnologia', level: 'manager', department: 'ti' },
        { id: 'ger-suporte', title: 'Equipe de Suporte', subtitle: 'Tecnologia', level: 'manager', department: 'ti' },
        { id: 'ger-rh', title: 'Gerente de RH', subtitle: 'Recursos Humanos', level: 'manager', department: 'rh' }
      ]
    },
    {
      id: 'equipes',
      title: 'Equipes Operacionais',
      positions: [
        { id: 'eq-compras', title: 'Compradores', subtitle: 'Comercial', level: 'analyst', department: 'comercial' },
        { id: 'eq-vendas', title: 'Representantes e Televendas', subtitle: 'Comercial', level: 'analyst', department: 'comercial' },
        { id: 'eq-trade', title: 'Trade Marketing', subtitle: 'Comercial', level: 'analyst', department: 'comercial' },
        { id: 'eq-cd', title: 'Recebimento e Armazenagem', subtitle: 'Operações', level: 'analyst', department: 'operacoes' },
        { id: 'eq-separacao', title: 'Separação e Expedição', subtitle: 'Operações', level: 'analyst', department: 'operacoes' },
        { id: 'eq-transporte', title: 'Roteirizadores e Manutenção', subtitle: 'Operações', level: 'analyst', department: 'operacoes' },
        { id: 'eq-inventario', title: 'Analistas de Inventário', subtitle: 'Operações', level: 'analyst', department: 'operacoes' },
        { id: 'eq-dev', title: 'Desenvolvedores', subtitle: 'Tecnologia', level: 'analyst', department: 'ti' },
        { id: 'eq-bi', title: 'Analistas de BI', subtitle: 'Tecnologia', level: 'analyst', department: 'ti' },
        { id: 'eq-suporte', title: 'Suporte ao Cliente PEV', subtitle: 'Tecnologia', level: 'analyst', department: 'ti' }
      ]
    },
    {
      id: 'funcionarios',
      title: 'Quadro de Funcionários',
      positions: [
        { id: 'func-comercial', title: '~60 Funcionários', subtitle: 'Área Comercial', level: 'assistant', department: 'comercial' },
        { id: 'func-operacoes', title: '~80 Funcionários', subtitle: 'Operações e Logística', level: 'assistant', department: 'operacoes' },
        { id: 'func-ti', title: '~25 Funcionários', subtitle: 'Tecnologia e PEV', level: 'assistant', department: 'ti' },
        { id: 'func-financeiro', title: '~15 Funcionários', subtitle: 'Financeiro', level: 'assistant', department: 'financeiro' },
        { id: 'func-rh', title: '~5 Funcionários', subtitle: 'Recursos Humanos', level: 'assistant', department: 'rh' }
      ]
    }
  ]
};