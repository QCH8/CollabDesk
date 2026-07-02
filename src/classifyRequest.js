function classifyRequest(outil, typeDemande, description) {
  const safeOutil = normalizeText(outil);
  const safeTypeDemande = normalizeText(typeDemande);
  const safeDescription = normalizeText(description);
  
  const text = (safeOutil + " " + safeTypeDemande + " " + safeDescription);

  if (text.includes("accès") || text.includes("permission") || text.includes ("droit")){
    return "Gestion des accès";
  } else if (text.includes("licence") || text.includes("compte")){
    return "Gestion des licences";
  } else if (text.includes("bug") || text.includes("erreur") || text.includes("impossible")){
    return "Incident applicatif";
  } else if (text.includes("automatiser") || text.includes("script") || text.includes("api")){
    return "Automatisation";
  }

  if (safeTypeDemande === "question d'usage"){
    return "Accompagnement utilisateur";
  }

  return "Support collaboratif";
}
