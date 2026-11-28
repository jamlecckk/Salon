// Change this to the salon's real WhatsApp number
const WHATSAPP_NUMBER = "+254 756 182 585";

function book(serviceName) {
  const message = `Hi LUXE Salon! I want to book: ${serviceName}. Is there a slot available?`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  if (!date) {
    alert("Please pick a date 🙂");
    return;
  }

  const message = `Hi LUXE Salon! I'm ${name}. I want to book ${service} on ${date}. Please confirm my slot.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// Small touch: Show today's date as minimum so people can't book past dates
const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
}