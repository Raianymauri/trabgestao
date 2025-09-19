import React from 'react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Sobre a Impulso Atacadista</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Nossa História</h2>
          <p className="mb-4">
            Fundada em 2010, a Impulso Atacadista nasceu com a missão de ser um parceiro estratégico para o varejo independente brasileiro. 
            Começamos como um pequeno atacado regional e hoje somos uma referência nacional no setor atacadista, atendendo mais de 15.000 
            clientes em todo o Brasil.
          </p>
          <p className="mb-4">
            Nossa trajetória é marcada pela inovação constante e pelo compromisso com o crescimento sustentável dos nossos parceiros varejistas.
            Ao longo dos anos, desenvolvemos uma plataforma completa de serviços que vai além da simples distribuição de produtos.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Missão, Visão e Valores</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-medium mb-2 text-orange-600">Missão</h3>
            <p>Empoderar o varejo independente com soluções completas que impulsionem seu crescimento e competitividade.</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-medium mb-2 text-orange-600">Visão</h3>
            <p>Ser reconhecida como a principal plataforma de empoderamento do varejo independente no Brasil, transformando o setor através da inovação e parcerias estratégicas.</p>
          </div>
          
          <div>
            <h3 className="text-xl font-medium mb-2 text-orange-600">Valores</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><span className="font-medium">Parceria:</span> Construímos relações duradouras baseadas na confiança e benefício mútuo.</li>
              <li><span className="font-medium">Inovação:</span> Buscamos constantemente novas soluções para os desafios do varejo.</li>
              <li><span className="font-medium">Excelência:</span> Comprometemo-nos com a qualidade em todos os aspectos do nosso negócio.</li>
              <li><span className="font-medium">Sustentabilidade:</span> Atuamos de forma responsável com o meio ambiente e as comunidades.</li>
              <li><span className="font-medium">Transparência:</span> Mantemos comunicação clara e honesta com todos os stakeholders.</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Nosso Modelo de Negócio</h2>
          <p className="mb-4">
            A Impulso Atacadista opera no modelo B2B2C, conectando fabricantes ao varejo independente e, por consequência, 
            ao consumidor final. Nossa abordagem vai além da distribuição tradicional, oferecendo:
          </p>
          
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li>Plataforma digital integrada para gestão de pedidos e estoque</li>
            <li>Consultoria especializada em gestão de varejo</li>
            <li>Programas de fidelidade e incentivos</li>
            <li>Soluções financeiras para capital de giro</li>
            <li>Logística otimizada com entregas rápidas e eficientes</li>
          </ul>
          
          <p>
            Com um faturamento anual de R$ 1,2 bilhão e mais de 140 funcionários, estamos comprometidos em continuar 
            expandindo nossa atuação e aprimorando nossos serviços para impulsionar o crescimento do varejo independente brasileiro.
          </p>
        </div>
      </div>
    </div>
  );
}