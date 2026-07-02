// Fonction déclenchée automatiquement à chaque nouvelle réponse Google Forms.
// Elle enrichit la ligne créée dans Google Sheets avec les données de suivi support.
function onFormSubmit(e) {
  const sheet = e.range.getSheet();
  const row = e.range.getRow();

  const outil = sheet.getRange(row, 3).getValue();
  const typeDemande = sheet.getRange(row, 4).getValue();
  const urgence = sheet.getRange(row, 5).getValue();
  const description = sheet.getRange(row, 6).getValue();
  
  const ticketId = generateTicketId(row);
  // Classification simple basée sur des règles métier.
  // Cette logique peut évoluer vers une classification IA ou API Jira.
  const categorie = classifyRequest(outil, typeDemande, description);
  const priorite = calculatePriority(urgence, typeDemande, description);
  const reponse = generateSuggestedResponse(outil, typeDemande, urgence);
  // Lien Jira simulé pour la démo portfolio.
  // Une future version pourrait créer un ticket via API Jira.
  const jiraLink = "https://jira.exemple.local/browse/" + ticketId;

  const aiPrompt = generateAiPrompt(outil, typeDemande, urgence, description);
  const aiAnalysis = callGemini(aiPrompt)

  sheet.getRange(row, 8).setValue(ticketId);
  sheet.getRange(row, 9).setValue(categorie);
  sheet.getRange(row, 10).setValue(priorite);
  sheet.getRange(row, 11).setValue("Nouveau");
  sheet.getRange(row, 12).setValue(reponse);
  sheet.getRange(row, 13).setValue(new Date());
  sheet.getRange(row, 14).setValue("À assigner");
  sheet.getRange(row, 15).setValue(jiraLink);
  sheet.getRange(row, 16).setValue(aiPrompt);
  sheet.getRange(row, 17).setValue(aiAnalysis);
}