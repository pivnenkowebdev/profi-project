// Копирование имени WhatsApp по клику (ссылок на имя у WhatsApp нет)
document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.textContent;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = button.dataset.copied;
    } catch {
      button.textContent = label;
      return;
    }
    if (window.fbq) window.fbq("track", "Contact");
    setTimeout(() => {
      button.textContent = label;
    }, 2500);
  });
});
