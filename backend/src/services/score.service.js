export function calculateSupplierScore({ supplier, evaluation, documents = [] }) {
  if (!evaluation) {
    return {
      score: 0,
      risk: "sem_avaliacao",
      recommendation: "Fornecedor ainda não possui avaliação. Recomenda-se avaliar antes de novas compras.",
      warnings: ["Fornecedor sem avaliação registrada."]
    };
  }

  const baseScore =
    evaluation.punctuality * 0.25 +
    evaluation.quality * 0.25 +
    evaluation.price_score * 0.15 +
    evaluation.documentation_score * 0.15 +
    evaluation.service_score * 0.10 +
    evaluation.capacity_score * 0.10;

  const warnings = [];
  let penalty = 0;

  const today = new Date();
  const expiredDocuments = documents.filter((document) => {
    const expiration = new Date(document.expiration_date);
    return document.status === "vencido" || expiration < today;
  });

  if (expiredDocuments.length > 0) {
    penalty += 15;
    warnings.push(`${expiredDocuments.length} documento(s) vencido(s).`);
  }

  if (evaluation.delay_count > 2) {
    penalty += 10;
    warnings.push("Atrasos recorrentes identificados.");
  }

  if (evaluation.complaint_count > 0) {
    penalty += 10;
    warnings.push("Há reclamações registradas.");
  }

  if (supplier.criticality === "critico") {
    penalty += 5;
    warnings.push("Fornecedor classificado como crítico para a operação.");
  }

  const score = Math.max(0, Math.min(100, Math.round(baseScore - penalty)));

  let risk = "baixo";
  if (score < 50) risk = "alto";
  else if (score < 80) risk = "medio";

  const recommendation = buildRecommendation({ score, risk, warnings });

  return {
    score,
    risk,
    recommendation,
    warnings
  };
}

function buildRecommendation({ score, risk, warnings }) {
  if (risk === "baixo") {
    return "Fornecedor recomendado para novas compras. Possui bom desempenho e baixo risco operacional.";
  }

  if (risk === "medio") {
    return `Fornecedor deve ser monitorado. ${warnings.join(" ")} Avalie negociação ou fornecedor alternativo.`;
  }

  return `Fornecedor de alto risco. ${warnings.join(" ")} Recomenda-se bloquear novas compras até regularização ou buscar alternativa.`;
}
