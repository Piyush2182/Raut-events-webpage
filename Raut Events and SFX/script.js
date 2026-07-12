// tab switcher
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
  });
});

// quote form -> whatsapp deep link
document.getElementById("quoteForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const eventType = document.getElementById("eventType").value;
  const eventDate = document.getElementById("eventDate").value;
  const guests = document.getElementById("guests").value;
  const budget = document.getElementById("budget").value;
  const details = document.getElementById("details").value;

  let msg = `Hi Raut Events! I'd like a quote.%0A%0A`;
  msg += `Name: ${name}%0APhone: ${phone}%0AEvent Type: ${eventType}%0A`;
  if (eventDate) msg += `Date: ${eventDate}%0A`;
  if (guests) msg += `Guests: ${guests}%0A`;
  if (budget) msg += `Budget: ${budget}%0A`;
  if (details) msg += `Details: ${details}%0A`;

  window.open(`https://wa.me/919152105578?text=${msg}`, "_blank");
});
