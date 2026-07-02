function testGemini() {
  const prompt = generateAiPrompt(
    "Google Drive",
    "Demande d'accès",
    "Normal",
    "Je n'arrive pas à accéder au dossier partagé de mon équipe."
  );

  const result = callGemini(prompt);
  Logger.log(result);
}