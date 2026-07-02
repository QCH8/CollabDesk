function capitalizeFirstLetter(value) {
  const text = String(value || "").trim().toLowerCase();

  if(text.length === 0){
    return "";
  }

  return text.charAt(0).toUpperCase() + text.slice(1);
}
