function generateTicketId(row) {
  return "COLLAB-" + String(row - 1).padStart(4, "0");
}
