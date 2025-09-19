import React from 'react';

export default function CulturePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Nossa Cultura</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Cultura Organizacional</h2>
          <p className="mb-4">
            Na Impulso Atacadista, acreditamos que nossa cultura é o que nos diferencia e impulsiona nosso sucesso. 
            Construímos um ambiente de trabalho colaborativo, onde a inovação e o espírito empreendedor são valorizados 
            e incentivados em todos os níveis da organização.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-orange-600">Foco no Cliente</h3>
              <p>Colocamos nossos clientes varejistas no centro de todas as nossas decisões, buscando sempre entender suas necessidades e desafios para oferecer as melhores soluções.</p>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-orange-600">Inovação Constante</h3>
              <p>Incentivamos a experimentação e o pensamento criativo, buscando constantemente novas formas de melhorar nossos serviços e processos.</p>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-orange-600">Trabalho em Equipe</h3>
              <p>Acreditamos que os melhores resultados vêm da colaboração e da diversidade de perspectivas, por isso valorizamos o trabalho em equipe e a comunicação aberta.</p>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-orange-600">Responsabilidade Social</h3>
              <p>Assumimos o compromisso de contribuir positivamente para as comunidades onde atuamos, promovendo práticas sustentáveis e iniciativas sociais.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Nosso Ambiente de Trabalho</h2>
          <p className="mb-6">
            Criamos um ambiente que valoriza o bem-estar e o desenvolvimento profissional dos nossos colaboradores. 
            Acreditamos que pessoas felizes e engajadas são fundamentais para o sucesso do negócio.
          </p>
          
          <h3 className="text-xl font-medium mb-3">Benefícios e Iniciativas</h3>
          <ul className="list-disc pl-5 space-y-2 mb-6">
            <li>Programas de capacitação e desenvolvimento contínuo</li>
            <li>Horários flexíveis e possibilidade de trabalho remoto</li>
            <li>Plano de carreira estruturado</li>
            <li>Programas de reconhecimento e premiação</li>
            <li>Atividades de integração e bem-estar</li>
          </ul>
          
          <p>
            Nossa cultura é o que nos mantém unidos e alinhados com nosso propósito de empoderar o varejo independente brasileiro, 
            criando um ecossistema onde todos crescem juntos: nossos colaboradores, clientes, fornecedores e parceiros.
          </p>
        </div>
      </div>
    </div>
  );
}