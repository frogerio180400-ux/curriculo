(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const yearSpan = document.getElementById("current-year");

  // Ano atual no rodapé
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Carrega tema salvo ou preferência do sistema
  const savedTheme = localStorage.getItem("cv-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  // Alternar tema claro/escuro
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("cv-theme", next);
    });
  }

  // Garantir tema claro ao imprimir / salvar PDF (inclusive via Ctrl+P)
  let themeBeforePrint = null;
  window.addEventListener("beforeprint", () => {
    themeBeforePrint = root.getAttribute("data-theme");
    root.setAttribute("data-theme", "light");
  });

  window.addEventListener("afterprint", () => {
    if (themeBeforePrint) {
      root.setAttribute("data-theme", themeBeforePrint);
      themeBeforePrint = null;
    }
  });

  // Imprimir / Salvar como PDF
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      themeBeforePrint = root.getAttribute("data-theme");
      root.setAttribute("data-theme", "light");
      window.print();
    });
  }

  // Copiar e-mail para a área de transferência
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailLink = document.querySelector('a[href^="mailto:"]');
      const email = emailLink ? emailLink.textContent.trim() : "f.rogerio180400@gmail.com";

      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "E-mail copiado!";
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
