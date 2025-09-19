import React from 'react';

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Nossos Produtos e Serviços</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Portfólio Completo</h2>
          <p className="mb-4">
            A Impulso Atacadista oferece um portfólio diversificado com mais de 5.000 itens, abrangendo todas as categorias 
            essenciais para o varejo independente. Nossa seleção é cuidadosamente desenvolvida para atender às necessidades 
            específicas dos nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-orange-600">Alimentos</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Mercearia básica</li>
              <li>Cereais e grãos</li>
              <li>Enlatados</li>
              <li>Bebidas</li>
              <li>Congelados</li>
              <li>Laticínios</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-orange-600">Higiene e Limpeza</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Produtos de limpeza doméstica</li>
              <li>Higiene pessoal</li>
              <li>Cosméticos básicos</li>
              <li>Produtos para bebês</li>
              <li>Descartáveis</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-orange-600">Utilidades</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Utensílios domésticos</li>
              <li>Papelaria básica</li>
              <li>Produtos sazonais</li>
              <li>Itens para o lar</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-orange-600">Marcas Próprias</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Linha Impulso Básico (alimentos)</li>
              <li>Linha Casa Limpa (produtos de limpeza)</li>
              <li>Linha Bem-Estar (higiene pessoal)</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Serviços para Varejistas</h2>
          <p className="mb-6">
            Além da distribuição de produtos, oferecemos uma plataforma completa de serviços para impulsionar 
            o crescimento dos nossos clientes varejistas:
          </p>
          
          <div className="space-y-4">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-medium">Plataforma Digital Integrada</h3>
              <p className="text-gray-600">Sistema completo para gestão de pedidos, estoque e relacionamento com clientes.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-medium">Consultoria Especializada</h3>
              <p className="text-gray-600">Orientação em gestão de varejo, layout de loja, mix de produtos e estratégias de venda.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-medium">Programa de Fidelidade</h3>
              <p className="text-gray-600">Sistema de pontos e benefícios exclusivos para clientes frequentes.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-medium">Soluções Financeiras</h3>
              <p className="text-gray-600">Linhas de crédito para capital de giro, prazos especiais e condições diferenciadas.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-medium">Logística Otimizada</h3>
              <p className="text-gray-600">Entregas rápidas e eficientes, com rastreamento em tempo real e opções de entrega expressa.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}