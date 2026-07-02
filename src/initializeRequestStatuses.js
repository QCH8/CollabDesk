function initializeRequestStatuses() {
  const nameAnswersSheet = "Réponses au formulaire 1";
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(nameAnswersSheet);
  
  if(!sheet){
    throw new Error("Feuille de réponse introuvable : " + nameAnswersSheet);
  }
  
  const lastRow = sheet.getLastRow();

  for (let row = 2; row <= lastRow; row++){
    const status = sheet.getRange(row, 11).getValue();

    if (status === ""){
      sheet.getRange(row, 11).setValue("Nouveau");
    }
  }
}
