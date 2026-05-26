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
  const [rows] = await pool.query("SELECT * FROM documents WHERE supplier_id = ?", [supplierId]);
  return rows;
}

export async function getDashboard(req, res) {
  const [suppliers] = await pool.query("SELECT * FROM suppliers");

  const enriched = [];

  for (const supplier of suppliers) {
    const evaluation = await getLatestEvaluation(supplier.id);
    const documents = await getDocuments(supplier.id);
    const scoreSummary = calculateSupplierScore({ supplier, evaluation, documents });

    enriched.push({
      ...supplier,
      documents,
      scoreSummary
    });
  }

  const totalSuppliers = enriched.length;
  const highRiskSuppliers = enriched.filter((item) => item.scoreSummary.risk === "alto").length;
  const approvedSuppliers = enriched.filter((item) => ["aprovado", "ativo"].includes(item.status)).length;

  const today = new Date();
  const expiredDocuments = enriched.reduce((total, supplier) => {
    return total + supplier.documents.filter((document) => {
      const expiration = new Date(document.expiration_date);
      return document.status === "vencido" || expiration < today;
    }).length;
  }, 0);

  const ranking = [...enriched]
    .sort((a, b) => b.scoreSummary.score - a.scoreSummary.score)
    .slice(0, 5)
    .map((supplier) => ({
      id: supplier.id,
      name: supplier.name,
      category: supplier.category,
      score: supplier.scoreSummary.score,
      risk: supplier.scoreSummary.risk
    }));

  const alerts = enriched
    .filter((supplier) => supplier.scoreSummary.warnings.length > 0 || supplier.scoreSummary.risk === "alto")
    .slice(0, 5)
    .map((supplier) => ({
      supplierId: supplier.id,
      supplierName: supplier.name,
      risk: supplier.scoreSummary.risk,
      message: supplier.scoreSummary.recommendation
    }));

  res.json({
    totalSuppliers,
    highRiskSuppliers,
    approvedSuppliers,
    expiredDocuments,
    ranking,
    alerts
  });
}
