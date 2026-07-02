function generateSuggestedResponse(outil, typeDemande, urgence) {
  const safeOutil = normalizeText(outil);
  const safeTypeDemande = normalizeText(typeDemande);
  const safeUrgence = normalizeText(urgence);
  
 let response = "Bonjour,\n\n";
  response += "Votre demande concernant " + safeOutil + " a bien été prise en compte.\n\n";

  if (safeTypeDemande === "demande d’accès") {
    response += "Nous allons vérifier les droits nécessaires et la conformité de la demande avec les règles de partage internes.\n";
  } else if (safeTypeDemande === "licence") {
    response += "Nous allons contrôler la disponibilité des licences et les besoins associés à votre usage.\n";
  } else if (safeTypeDemande === "incident") {
    response += "Nous allons analyser l’anomalie décrite. Merci de préparer, si possible, une capture d’écran ou un message d’erreur.\n";
  } else if (safeTypeDemande === "question d’usage") {
    response += "Nous allons vous orienter vers la bonne pratique ou la documentation adaptée.\n";
  } else if (safeTypeDemande === "automatisation") {
    response += "Nous allons étudier la faisabilité technique, notamment via Apps Script, API ou webhook.\n";
  } else {
    response += "Nous allons qualifier votre besoin et revenir vers vous avec les prochaines étapes.\n";
  }

  response += "\nNiveau d’urgence indiqué : " + capitalizeFirstLetter(safeUrgence) + ".\n\n";
  response += "Cordialement,\n";
  response += "L’équipe Outils Collaboratifs";

  return response;

}

function generateAiPrompt(outil, typeDemande, urgence, description){
  return `
Tu es assistant support pour une DSI.

Analyse cette demande utilisateur liée aux outils collaboratifs.

Outil concerné : ${outil}
Type de demande : ${typeDemande}
Urgence : ${urgence}
Description : ${description}

Réponds en français avec cette structure : 

1. Reformulation du problème
2. Catégorie support proposée
3. Priorité recommandée
4. Réponse courte et pédagogique à envoyer à l'utilisateur
5. Action recommandée pour l'équipe support

Contraintes :
- ton professionnel et clair
- pas de promesse irréaliste
- réponse concise
- ne demande pas d'information inutile
`;
}
