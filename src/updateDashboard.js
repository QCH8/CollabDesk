function updateDashboard() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sourceSheet = ss.getSheetByName("Réponses au formulaire 1");
  const dashboardSheet = ss.getSheetByName("Dashboard");

  if(!sourceSheet) {
    throw new Error("Feuille de réponse introuvable.");
  }

  if(!dashboardSheet) {
    dashboardSheet = ss.insertSheet("Dashboard");
  }

  dashboardSheet.clear();

  const lastRow = sourceSheet.getLastRow();
  const totalRequests = Math.max(lastRow - 1, 0);

  dashboardSheet.getRange("A1:H1").merge();
  dashboardSheet.getRange("A1").setValue("CollabDesk Assistant - Dashboard support collaboratif");
  dashboardSheet.getRange("A1")
    .setFontSize(16)
    .setFontWeight("bold")
    .setFontColor("#ffffff")
    .setBackground("#1f4e78");
  dashboardSheet.getRange("A2:H2").merge();
  dashboardSheet.getRange("A2").setValue("Suivi des demandes utilisateurs liées aux outils collaboratifs");
  dashboardSheet.getRange("A2")
    .setFontSize(16)
    .setFontWeight("bold")
    .setFontColor("#ffffff")
    .setBackground("#1f4e78");
  dashboardSheet.getRange("A4:B5").setValues([
    ["Total demandes", totalRequests],
    ["Dernière mise à jour", new Date()]
  ]);

  dashboardSheet.getRange("D4:E5").setValues([
    ["Demandes nouvelles", ""],
    ["Demandes prioritaires P1/P2", ""]
  ]);

  dashboardSheet.getRange("E4").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!K:K;"Nouveau")');
  dashboardSheet.getRange("E5").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!J:J;"P1 - Critique")+COUNTIF(\'Réponses au formulaire 1\'!J:J;"P2 - Haute")');

  dashboardSheet.getRange("A4:E5")
    .setFontWeight("bold")
    .setBackground("#eaf2f8")
    .setBorder(true, true, true, true, true, true);
  dashboardSheet.getRange("A8").setValue("Demandes par priorité");
  dashboardSheet.getRange("A8:B8")
    .setFontWeight("bold")
    .setBackground("#d9eaf7");
  dashboardSheet.getRange("A9:B12").setValues([
    ["P1 - Critique", ""],
    ["P2 - Haute", ""],
    ["P3 - Normale", ""],
    ["P4 - Faible", ""]
  ]);

  dashboardSheet.getRange("B9").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!J:J;"P1 - Critique")');
  dashboardSheet.getRange("B10").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!J:J;"P2 - Haute")');
  dashboardSheet.getRange("B11").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!J:J;"P3 - Normale")');
  dashboardSheet.getRange("B12").setFormula('=COUNTIF(\'Réponses au formulaire 1\'!J:J;"P4 - Faible")');

  dashboardSheet.getRange("D8").setValue("Demandes par outil");
  dashboardSheet.getRange("D8:E8").setFontWeight("bold").setBackground("#d9eaf7");

  dashboardSheet.getRange("D9:E16").setValues([
    ["Google Drive", ""],
    ["Gmail", ""],
    ["Google Meet", ""],
    ["Jira", ""],
    ["Confluence", ""],
    ["Miro", ""],
    ["Canva", ""],
    ["Klaxoon", ""]
  ]);

  const tools = ["Google Drive", "Gmail", "Google Meet", "Jira", "Confluence", "Miro", "Canva", "Klaxoon"];

  for (let i = 0; i < tools.length; i++) {
    dashboardSheet.getRange(9 + i, 5).setFormula(
      '=COUNTIF(\'Réponses au formulaire 1\'!C:C;"' + tools[i] + '")'
    );
  }

  dashboardSheet.getRange("A18").setValue("Dernières demandes");
  dashboardSheet.getRange("A18:E18").setFontWeight("bold").setBackground("#d9eaf7");

  dashboardSheet.getRange("A19:E19").setValues([
    ["Ticket", "Outil", "Priorité", "Statut", "Catégorie"]
  ]);

  if (totalRequests > 0) {
    const startRow = Math.max(2, lastRow - 4);
    const numberOfRows = lastRow - startRow + 1;
    const sourceValues = sourceSheet.getRange(startRow, 3, numberOfRows, 9).getValues();

    const latestRows = sourceValues.map(function(row) {
      return [
        row[5],
        row[0],
        row[7],
        row[8],
        row[6]
      ];
    }).reverse();

    dashboardSheet.getRange(20, 1, latestRows.length, 5).setValues(latestRows);
  }

  dashboardSheet.getRange("A19:E19")
    .setFontWeight("bold")
    .setBackground("f3f6f9");
  dashboardSheet.getRange("A8:B12").setBorder(true, true, true, true, true, true);
  dashboardSheet.getRange("A8:B12").setBorder(true, true, true, true, true, true);
  dashboardSheet.getRange("A8:B12").setBorder(true, true, true, true, true, true);


  dashboardSheet.autoResizeColumns(1, 8);
  dashboardSheet.setFrozenRows(2);
}