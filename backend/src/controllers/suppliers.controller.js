import { pool } from "../config/db.js";
import { calculateSupplierScore } from "../services/score.service.js";

async function getLatestEvaluation(supplierId) {
  const [rows] = await pool.query(
    "SELECT * FROM evaluations WHERE supplier_id = ? ORDER BY created_at DESC LIMIT 1",
    [supplierId]
  );
  return rows[0] || null;
}

async function getDocuments(supplierId) {
  const [rows] = await pool.query(
    "SELECT * FROM documents WHERE supplier_id = ? ORDER BY expiration_date ASC",
    [supplierId]
  );
  return rows;
}

export async function listSuppliers(req, res) {
  const [suppliers] = await pool.query("SELECT * FROM suppliers ORDER BY created_at DESC");

  const result = [];

  for (const supplier of suppliers) {
    const evaluation = await getLatestEvaluation(supplier.id);
    const documents = await getDocuments(supplier.id);
    const scoreSummary = calculateSupplierScore({ supplier, evaluation, documents });

    result.push({
      ...supplier,
      scoreSummary
    });
  }

  res.json(result);
}

export async function getSupplierById(req, res) {
  const { id } = req.params;

  const [suppliers] = await pool.query("SELECT * FROM suppliers WHERE id = ?", [id]);

  if (!suppliers[0]) {
    return res.status(404).json({ message: "Fornecedor não encontrado" });
  }

  const supplier = suppliers[0];
  const documents = await getDocuments(id);

  const [evaluations] = await pool.query(
    "SELECT * FROM evaluations WHERE supplier_id = ? ORDER BY created_at DESC",
    [id]
  );

  const latestEvaluation = evaluations[0] || null;
  const scoreSummary = calculateSupplierScore({
    supplier,
    evaluation: latestEvaluation,
    documents
  });

  res.json({
    ...supplier,
    documents,
    evaluations,
    scoreSummary
  });
}

export async function createSupplier(req, res) {
  const {
    name,
    cnpj,
    category,
    city,
    state,
    contact_name,
    email,
    phone,
    status,
    criticality,
    average_delivery_days
  } = req.body;

  if (!name || !cnpj || !category || !city || !state) {
    return res.status(400).json({
      message: "Campos obrigatórios: name, cnpj, category, city e state."
    });
  }

  const [result] = await pool.query(
    `INSERT INTO suppliers
    (name, cnpj, category, city, state, contact_name, email, phone, status, criticality, average_delivery_days)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      cnpj,
      category,
      city,
      state,
      contact_name || null,
      email || null,
      phone || null,
      status || "em_analise",
      criticality || "operacional",
      average_delivery_days || 7
    ]
  );

  res.status(201).json({
    id: result.insertId,
    message: "Fornecedor criado com sucesso"
  });
}

export async function createDocument(req, res) {
  const { id } = req.params;
  const { name, expiration_date, status } = req.body;

  if (!name || !expiration_date) {
    return res.status(400).json({
      message: "Campos obrigatórios: name e expiration_date."
    });
  }

  const [result] = await pool.query(
    "INSERT INTO documents (supplier_id, name, expiration_date, status) VALUES (?, ?, ?, ?)",
    [id, name, expiration_date, status || "valido"]
  );

  res.status(201).json({
    id: result.insertId,
    message: "Documento criado com sucesso"
  });
}

export async function createEvaluation(req, res) {
  const { id } = req.params;
  const {
    punctuality,
    quality,
    price_score,
    service_score,
    documentation_score,
    capacity_score,
    delay_count,
    complaint_count,
    notes
  } = req.body;

  const required = [punctuality, quality, price_score, service_score, documentation_score, capacity_score];

  if (required.some((value) => value === undefined || value === null || value === "")) {
    return res.status(400).json({
      message: "Informe todas as notas da avaliação."
    });
  }

  const [result] = await pool.query(
    `INSERT INTO evaluations
    (supplier_id, punctuality, quality, price_score, service_score, documentation_score, capacity_score, delay_count, complaint_count, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      punctuality,
      quality,
      price_score,
      service_score,
      documentation_score,
      capacity_score,
      delay_count || 0,
      complaint_count || 0,
      notes || null
    ]
  );

  res.status(201).json({
    id: result.insertId,
    message: "Avaliação criada com sucesso"
  });
}
