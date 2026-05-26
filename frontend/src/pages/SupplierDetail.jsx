import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../api/client.js";

const initialDocument = {
  name: "",
  expiration_date: "",
  status: "valido"
};

const initialEvaluation = {
  punctuality: 80,
  quality: 80,
  price_score: 80,
  service_score: 80,
  documentation_score: 80,
  capacity_score: 80,
  delay_count: 0,
  complaint_count: 0,
  notes: ""
};

export function SupplierDetail({ supplierId, back }) {
  const [supplier, setSupplier] = useState(null);
  const [documentForm, setDocumentForm] = useState(initialDocument);
  const [evaluationForm, setEvaluationForm] = useState(initialEvaluation);
  const [message, setMessage] = useState("");

  async function loadSupplier() {
    if (!supplierId) return;
    const data = await apiGet(`/suppliers/${supplierId}`);
    setSupplier(data);
  }

  useEffect(() => {
    loadSupplier();
  }, [supplierId]);

  function updateDocument(event) {
    const { name, value } = event.target;
    setDocumentForm((current) => ({ ...current, [name]: value }));
  }

  function updateEvaluation(event) {
    const { name, value } = event.target;
    setEvaluationForm((current) => ({ ...current, [name]: value }));
  }

  async function submitDocument(event) {
    event.preventDefault();
    await apiPost(`/suppliers/${supplierId}/documents`, documentForm);
    setDocumentForm(initialDocument);
    setMessage("Documento registrado com sucesso.");
    await loadSupplier();
  }

  async function submitEvaluation(event) {
    event.preventDefault();
    await apiPost(`/suppliers/${supplierId}/evaluations`, evaluationForm);
    setEvaluationForm(initialEvaluation);
    setMessage("Avaliação registrada e score recalculado.");
    await loadSupplier();
  }

  if (!supplierId) {
    return (
      <div className="panel">
        <h1>Nenhum fornecedor selecionado</h1>
        <button onClick={back}>Voltar</button>
      </div>
    );
  }

  if (!supplier) {
    return <div className="loading">Carregando fornecedor...</div>;
  }

  return (
    <section>
      <button className="secondary-button" onClick={back}>← Voltar</button>

      <div className="page-header">
        <div>
          <h1>{supplier.name}</h1>
          <p>{supplier.category} • {supplier.city}/{supplier.state}</p>
        </div>

        <div className="detail-score">
          <strong>{supplier.scoreSummary.score}</strong>
          <span className={`risk ${supplier.scoreSummary.risk}`}>{supplier.scoreSummary.risk}</span>
        </div>
      </div>

      {message && <div className="alert success">{message}</div>}

      <div className="panel highlight">
        <h2>Recomendação inteligente</h2>
        <p>{supplier.scoreSummary.recommendation}</p>
        {supplier.scoreSummary.warnings.length > 0 && (
          <ul>
            {supplier.scoreSummary.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="content-grid">
        <div className="panel">
          <h2>Documentos</h2>

          <div className="list">
            {supplier.documents.map((document) => (
              <div className="list-row" key={document.id}>
                <div>
                  <strong>{document.name}</strong>
                  <span>Vencimento: {new Date(document.expiration_date).toLocaleDateString("pt-BR")}</span>
                </div>
                <span className={`status ${document.status}`}>{document.status}</span>
              </div>
            ))}
          </div>

          <form className="form compact" onSubmit={submitDocument}>
            <h3>Novo documento</h3>
            <label>Nome
              <input name="name" value={documentForm.name} onChange={updateDocument} required />
            </label>
            <label>Validade
              <input type="date" name="expiration_date" value={documentForm.expiration_date} onChange={updateDocument} required />
            </label>
            <label>Status
              <select name="status" value={documentForm.status} onChange={updateDocument}>
                <option value="valido">Válido</option>
                <option value="pendente">Pendente</option>
                <option value="vencido">Vencido</option>
              </select>
            </label>
            <button className="primary-button">Adicionar documento</button>
          </form>
        </div>

        <div className="panel">
          <h2>Avaliação</h2>

          <form className="form compact" onSubmit={submitEvaluation}>
            <ScoreInput label="Pontualidade" name="punctuality" value={evaluationForm.punctuality} onChange={updateEvaluation} />
            <ScoreInput label="Qualidade" name="quality" value={evaluationForm.quality} onChange={updateEvaluation} />
            <ScoreInput label="Preço" name="price_score" value={evaluationForm.price_score} onChange={updateEvaluation} />
            <ScoreInput label="Atendimento" name="service_score" value={evaluationForm.service_score} onChange={updateEvaluation} />
            <ScoreInput label="Documentação" name="documentation_score" value={evaluationForm.documentation_score} onChange={updateEvaluation} />
            <ScoreInput label="Capacidade" name="capacity_score" value={evaluationForm.capacity_score} onChange={updateEvaluation} />

            <div className="form-row">
              <label>Atrasos
                <input type="number" name="delay_count" value={evaluationForm.delay_count} onChange={updateEvaluation} min="0" />
              </label>
              <label>Reclamações
                <input type="number" name="complaint_count" value={evaluationForm.complaint_count} onChange={updateEvaluation} min="0" />
              </label>
            </div>

            <label>Observação
              <textarea name="notes" value={evaluationForm.notes} onChange={updateEvaluation} rows="3" />
            </label>

            <button className="primary-button">Salvar avaliação</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ScoreInput({ label, name, value, onChange }) {
  return (
    <label>{label}: {value}
      <input type="range" name={name} value={value} onChange={onChange} min="0" max="100" />
    </label>
  );
}
