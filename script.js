document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
dateInput.min = localToday;

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const cfg = window.IGOFLYGO_CONFIG || {};
  const whatsapp = (cfg.whatsappNumber || "").replace(/\D/g, "");
  const msg = [
    "Olá! Gostaria de solicitar um agendamento de batismo de voo com a IGOFLYGO.",
    "",
    `Nome: ${data.get("name")}`,
    `WhatsApp: ${data.get("phone")}`,
    `Data pretendida: ${data.get("date")}`,
    `Participantes: ${data.get("people")}`,
    `Mensagem: ${data.get("message") || "Não informada"}`,
    "",
    "Entendo que este pedido não confirma a reserva e que o voo depende das condições meteorológicas e da confirmação da equipe."
  ].join("\n");

  const feedback = document.getElementById("formFeedback");
  if (!whatsapp) {
    feedback.textContent = "Formulário preenchido. Para enviar, configure o número de WhatsApp em config.js.";
    return;
  }
  window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  feedback.textContent = "O WhatsApp foi aberto com a sua solicitação. Envie a mensagem para concluir o contacto.";
});