import OrganogramChart from '@/components/OrganogramChart';
import Legend from '@/components/Legend';
import { organogramData } from '@/data/organogramData';

export default function Home() {
  return (
    <div className="container">
      <header className="header bg-gradient-to-r from-purple-900 via-purple-600 to-purple-400 text-white p-6 rounded-lg shadow-lg">
        <h1>{organogramData.company.name}</h1>
        <p>{organogramData.company.description}</p>
      </header>

      <section className="company-hero">
        <div className="company-hero__shapes">
          <span className="blob blob--one" />
          <span className="blob blob--two" />
          <span className="grid-overlay" />
        </div>
        <div className="company-hero__content">
          <div className="company-hero__header">
            <div className="brand-chip">IMPULSO</div>
            <h2 className="company-hero__title">Seu Atacado Parceiro de Crescimento</h2>
            <p className="company-hero__subtitle">
              A Impulso Atacadista nasce com a missão fundamental de transcender o papel tradicional de fornecedor. O objetivo central da companhia é estabelecer-se como um parceiro de crescimento indispensável para o pequeno e médio varejista independente, operando estrategicamente na região Sudeste do Brasil.
            </p>
          </div>

          <div className="company-hero__cards">
            <div className="company-card">
              <h3>Plataforma de Empoderamento do Varejista</h3>
              <p>Ecossistema digital integrado de Serviços de Valor Agregado (SVA) que vai muito além da simples transação comercial.</p>
            </div>
            <div className="company-card">
              <h3>Modelo B2B2C</h3>
              <p>Ajudamos o varejista a vender melhor para o consumidor final, criando um ciclo virtuoso de crescimento mútuo.</p>
            </div>
            <div className="company-card">
              <h3>Foco no Varejo Independente</h3>
              <p>Atendemos supermercados de bairro, mercearias, farmácias, padarias e lojas de conveniência com soluções personalizadas.</p>
            </div>
          </div>
        </div>
      </section>
      
      <main>
        <OrganogramChart levels={organogramData.levels} />
        <Legend />
      </main>
    </div>
  );
}