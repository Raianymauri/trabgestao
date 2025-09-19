import React from 'react';

const Legend: React.FC = () => {
  const legendItems = [
    { label: 'CEO', color: 'linear-gradient(135deg, #dc2626, #b91c1c)' },
    { label: 'Diretoria Executiva', color: 'linear-gradient(135deg, #ea580c, #c2410c)' },
    { label: 'Gerência Tática', color: 'linear-gradient(135deg, #0891b2, #0e7490)' },
    { label: 'Equipes Operacionais', color: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
    { label: 'Quadro de Funcionários', color: 'linear-gradient(135deg, #6b7280, #4b5563)' }
  ];

  const departmentColors = [
    { label: 'Presidência', color: '#dc2626' },
    { label: 'Comercial', color: '#ea580c' },
    { label: 'Operações', color: '#7c3aed' },
    { label: 'Tecnologia', color: '#2563eb' },
    { label: 'Financeiro', color: '#059669' },
    { label: 'RH', color: '#db2777' }
  ];

  return (
    <div className="legend">
      <h3>Legenda Hierárquica</h3>
      
      <div className="legend-section">
        <h4>Níveis Hierárquicos</h4>
        <div className="legend-items">
          {legendItems.map((item, index) => (
            <div
              key={index}
              className="legend-item"
              style={{ background: item.color }}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="legend-section">
        <h4>Cores dos Departamentos</h4>
        <div className="legend-items">
          {departmentColors.map((item, index) => (
            <div
              key={index}
              className="legend-item legend-item--department"
              style={{ borderColor: item.color }}
            >
              <span
                className="legend-item__color"
                style={{ background: item.color }}
              />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Legend;