document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  if (cards.length > 0) {
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        // <--- El escuchador ahora está en el div 'card'
        // Cierra todas las otras tarjetas primero
        cards.forEach((otherCard) => {
          if (otherCard !== card) {
            otherCard.classList.remove("expanded");
          }
        });

        // Alterna la clase 'expanded' en la tarjeta actual
        card.classList.toggle("expanded");
      });
    });
  }

  // --- Botón "Copiar correo" ---
  const copyBtn = document.getElementById("copy-email-btn");

  if (copyBtn) {
    const originalText = copyBtn.textContent.trim();
    let resetTimer;

    const showFeedback = (text, ok) => {
      copyBtn.textContent = text;
      copyBtn.classList.toggle("copied", ok);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove("copied");
      }, 2000);
    };

    const fallbackCopy = (text) => {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(temp);
      return ok;
    };

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showFeedback("¡Correo copiado!", true);
        } else if (fallbackCopy(email)) {
          showFeedback("¡Correo copiado!", true);
        } else {
          showFeedback("No se pudo copiar", false);
        }
      } catch (err) {
        const ok = fallbackCopy(email);
        showFeedback(ok ? "¡Correo copiado!" : "No se pudo copiar", ok);
      }
    });
  }
});
