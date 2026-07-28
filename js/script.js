// Aguarda o DOM carregar completamente
document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");

  // 1. Verifica se já existe uma preferência salva no localStorage
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
  } else {
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙";
  }

  // 2. Alterna o tema ao clicar no botão
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggleBtn.textContent = "☀️";
      } else {
        localStorage.setItem("theme", "light");
        themeToggleBtn.textContent = "🌙"; // coloquei invertido para ficar intuitivo para o usuário
      }
    });
  }
});
