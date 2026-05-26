import { useEffect, useState } from "react";
import { apiGet } from "../api/client.js";
import { MetricCard } from "../components/MetricCard.jsx";

export function Dashboard({ openSupplier }) {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      setError("");
      const data = await apiGet("/dashboard");
      setDashboard(data);
    } catch (err) {
      setError("Não foi possível carregar o dashboard. Verifique se o backend está rodando.");
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (error) {
    return <div className="alert error">{error}</div>;
  }

  if (!dashboard) {
    return <div className="loading">Carregando dashboard...</div>;
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Visão rápida sobre riscos, documentos e desempenho dos fornecedores.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Fornecedores" value={dashboard.totalSuppliers} hint="Total cadastrado" />
        <MetricCard label="Alto risco" value={dashboard.highRiskSuppliers} hint="Exigem atenção" />
        <MetricCard label="Aprovados/ativos" value={dashboard.approvedSuppliers} hint="Liberados para compra" />
        <MetricCard label="Docs. vencidos" value={dashboard.expiredDocuments} hint="Regularização necessária" />
      </div>

      <div className="content-grid">
        <div className="panel">
          <h2>Ranking de fornecedores</h2>
          <div className="list">
            {dashboard.ranking.map((item) => (
              <button key={item.id} className="list-row clickable" onClick={() => openSupplier(item.id)}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                </div>
                <div className="score-box">
                  <strong>{item.score}</strong>
                  <span className={`risk ${item.risk}`}>{item.risk}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2>Alertas inteligentes</h2>
          <div className="list">
            {dashboard.alerts.length === 0 && <p>Nenhum alerta crítico no momento.</p>}
            {dashboard.alerts.map((alert) => (
              <button
                key={`${alert.supplierId}-${alert.message}`}
                className="alert-card clickable"
                onClick={() => openSupplier(alert.supplierId)}
              >
                <strong>{alert.supplierName}</strong>
                <p>{alert.message}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
