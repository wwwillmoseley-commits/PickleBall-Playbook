document.getElementById("feedback").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("feedback-status").textContent = "Thanks! This demo does not send your information.";
});
