function callGemini(prompt) {
  const apiKey = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");

  if (!apiKey){
    return "Analyse IA indisponible : clé API Gemini non configurée."
  }

  const model = "gemini-3.5-flash";
  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent";
  

  const payload = {
    contents: [
      {
        parts: [
          {
            text: prompt
          }
        ]
      }
    ]
  };

  const options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "x-goog-api-key": apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try{
    const reponse = UrlFetchApp.fetch(url, options);
    const statusCode = reponse.getResponseCode();
    const body = reponse.getContentText();
    const data = JSON.parse(body);

    if (statusCode < 200 || statusCode >= 300) {
      return "Erreur Gemini (" + statusCode + ") : " + body;
    }

    if (
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text
    ) {
      return data.candidates[0].content.parts[0].text;
    }
    return "Analyse IA indisponible : réponse Gemini inattendue.";
  } catch (error) {
    return "Erreur lors de l'appel Gemini : " + error.message;
  }
}
