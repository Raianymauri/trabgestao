import React from 'react';

export default function RoadmapPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Plano de Expansão</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Visão de Futuro</h2>
          <p className="mb-4">
            A Impulso Atacadista tem um plano ambicioso de crescimento para os próximos anos, 
            focado em expandir nossa presença nacional e fortalecer nosso ecossistema de serviços 
            para o varejo independente.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 w-1 bg-orange-500 h-full"></div>
          
          <div className="relative pl-8 pb-12">
            <div className="absolute left-0 w-6 h-6 rounded-full bg-orange-500 -ml-3"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">2023-2024: Consolidação Regional</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Ampliação do centro de distribuição atual em 30%</li>
                <li>Expansão da base de clientes para 20.000 varejistas</li>
                <li>Lançamento de novas linhas de produtos de marca própria</li>
                <li>Implementação da versão 2.0 da plataforma digital</li>
              </ul>
            </div>
          </div>
          
          <div className="relative pl-8 pb-12">
            <div className="absolute left-0 w-6 h-6 rounded-full bg-orange-500 -ml-3"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">2024-2025: Expansão Nacional</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Abertura de dois novos centros de distribuição em regiões estratégicas</li>
                <li>Desenvolvimento de hub logístico para otimização de entregas</li>
                <li>Ampliação da equipe comercial em 40%</li>
                <li>Lançamento do programa de franquias "Impulso Express"</li>
              </ul>
            </div>
          </div>
          
          <div className="relative pl-8 pb-12">
            <div className="absolute left-0 w-6 h-6 rounded-full bg-orange-500 -ml-3"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">2025-2026: Diversificação de Serviços</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Lançamento da fintech "Impulso Capital" para soluções financeiras completas</li>
                <li>Implementação de sistema de inteligência artificial para previsão de demanda</li>
                <li>Desenvolvimento de marketplace B2B exclusivo para clientes</li>
                <li>Expansão do portfólio para 8.000 itens</li>
              </ul>
            </div>
          </div>
          
          <div className="relative pl-8">
            <div className="absolute left-0 w-6 h-6 rounded-full bg-orange-500 -ml-3"></div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">2026-2027: Liderança de Mercado</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Consolidação como líder nacional no segmento de atacado para varejo independente</li>
                <li>Faturamento projetado de R$ 2,5 bilhões</li>
                <li>Expansão internacional para países do Mercosul</li>
                <li>Implementação de práticas ESG em toda a cadeia de valor</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-semibold mb-4">Investimentos Estratégicos</h2>
          <p className="mb-4">
            Para alcançar nossos objetivos de crescimento, planejamos investir R$ 150 milhões nos próximos 
            cinco anos, distribuídos nas seguintes áreas:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-orange-50 p-5 rounded-lg">
              <h3 className="text-lg font-medium mb-2 text-orange-600">Infraestrutura Logística</h3>
              <p>R$ 70 milhões para novos centros de distribuição e tecnologia de automação</p>
            </div>
            
            <div className="bg-orange-50 p-5 rounded-lg">
              <h3 className="text-lg font-medium mb-2 text-orange-600">Tecnologia</h3>
              <p>R$ 40 milhões para desenvolvimento de plataformas digitais e sistemas de gestão</p>
            </div>
            
            <div className="bg-orange-50 p-5 rounded-lg">
              <h3 className="text-lg font-medium mb-2 text-orange-600">Expansão Comercial</h3>
              <p>R$ 25 milhões para ampliação da equipe e abertura de novas regiões</p>
            </div>
            
            <div className="bg-orange-50 p-5 rounded-lg">
              <h3 className="text-lg font-medium mb-2 text-orange-600">Desenvolvimento de Produtos</h3>
              <p>R$ 15 milhões para pesquisa e lançamento de novas linhas de produtos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}