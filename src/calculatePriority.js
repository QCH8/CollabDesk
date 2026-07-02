// Applique une première logique de priorisation support.
// Les règles peuvent évoluer selon les SLA ou les pratiques de l'équipe applicative.
function calculatePriority(urgence, typeDemande, description) {
  const safeUrgence = normalizeText(urgence);
  const safeTypeDemande = normalizeText(typeDemande);
  const safeDescription = normalizeText(description);

  if (safeUrgence === "bloquant"){
    return "P1 - Critique";
  } else if (safeUrgence === "élevé"){
    return "P2 - Haute";
  } else if (safeTypeDemande === "incident" && safeDescription.includes("impossible")){
    return "P2 - Haute";
  } else if (safeTypeDemande === "demande d'accès" || safeTypeDemande === "licence"){
    return "P3 - Normale";
  } 
  return "P4 - Faible";
}
