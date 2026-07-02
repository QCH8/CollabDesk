function onOpen() {
  const ui = SpreadsheetApp.getUi();

  ui.createMenu("CollabDesk")
  .addItem("Mettre à jour les statistiques", "updateDashboard")
  .addItem("Initialiser les demandes", "initializeRequestStatuses")
  .addToUi();
}
