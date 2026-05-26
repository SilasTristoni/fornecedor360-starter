import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../api/client.js";

const initialForm = {
  name: "",
  cnpj: "",
  category: "",
  city: "",
  state: "SC",
  contact_name: "",
  email: "",
  phone: "",
  status: "em_analise",
  criticality: "operacional",
  average_delivery_days: 7
};

export function Suppliers({ openSupplier }) {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadSuppliers() {
    const data = await apiGet("/suppliers");
    setSuppliers(data);
  }

  useEffect(() => {
    loadSuppliers().catch(() => setError("Não foi possível carregar fornecedores."));
  }, []);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();

    try {
      setError("");
      setSuccess("");
      await apiPost("/suppliers", form);
      setForm(initialForm);
      setSuccess("Fornecedor cadastrado com sucesso.");
      await loadSuppliers();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Fornecedores</h1>
          <p>Cadastre, acompanhe e avalie fornecedores em um único lugar.</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}

      <div className="content-grid">
        <form className="panel form" onSubmit={submit}>
          <h2>Novo fornecedor</h2>

          <label>Nome
            <input name="name" value={form.name} onChange={updateForm} required />
          </label>

          <label>CNPJ
            <input name="cnpj" value={form.cnpj} onChange={updateForm} required />
          </label>

          <label>Categoria
            <input name="category" value={form.category} onChange={updateForm} required />
          </label>

          <div className="form-row">
            <label>Cidade
              <input name="city" value={form.city} onChange={updateForm} required />
            </label>

            <label>UF
              <input name="state" value={form.state} onChange={updateForm} maxLength="2" required />
            </label>
          </div>

          <label>Contato
            <input name="contact_name" value={form.contact_name} onChange={updateForm} />
          </label>

          <label>E-mail
            <input name="email" value={form.email} onChange={updateForm} />
          </label>

          <div className="form-row">
            <label>Status
              <select name="status" value={form.status} onChange={updateForm}>
                <option value="em_analise">Em análise</option>
                <option value="aprovado">Aprovado</option>
                <option value="ativo">Ativo</option>
                <option value="bloqueado">Bloqueado</option>
                <option value="inativo">Inativo</option>
              </select>
            </label>

            <label>Criticidade
              <select name="criticality" value={form.criticality} onChange={updateForm}>
                <option value="eventual">Eventual</option>
                <option value="operacional">Operacional</option>
                <option value="estrategico">Estratégico</option>
                <option value="critico">Crítico</option>
              </select>
            </label>
          </div>

          <button className="primary-button">Cadastrar fornecedor</button>
        </form>

        <div className="panel">
          <h2>Lista de fornecedores</h2>

          <div className="supplier-list">
            {suppliers.map((supplier) => (
              <button key={supplier.id} className="supplier-card" onClick={() => openSupplier(supplier.id)}>
                <div>
                  <strong>{supplier.name}</strong>
                  <span>{supplier.category} • {supplier.city}/{supplier.state}</span>
                </div>
                <div className="score-box">
                  <strong>{supplier.scoreSummary.score}</strong>
                  <span className={`risk ${supplier.scoreSummary.risk}`}>{supplier.scoreSummary.risk}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
