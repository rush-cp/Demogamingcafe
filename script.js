
/* EDIT THE OPENING DATE HERE */

const OPENING_DATE = new Date("2026-12-20T10:00:00");

const $ = (id) => document.getElementById(id);

/* FOOTER YEAR */

if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}

/* LIVE COUNTDOWN */

function updateCountdown() {

  const now = new Date();

  let diff = OPENING_DATE - now;

  if (diff <= 0) {

    const box = $("countdown");

    if (box) {
      box.innerHTML =
        '<p class="eyebrow">WE ARE OPEN — COME PLAY!</p>';
    }

    return;
  }

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;

  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;

  const mins = Math.floor(diff / 60000);
  diff %= 60000;

  const secs = Math.floor(diff / 1000);

  if ($("days")) {
    $("days").textContent =
      String(days).padStart(2, "0");
  }

  if ($("hours")) {
    $("hours").textContent =
      String(hours).padStart(2, "0");
  }

  if ($("mins")) {
    $("mins").textContent =
      String(mins).padStart(2, "0");
  }

  if ($("secs")) {
    $("secs").textContent =
      String(secs).padStart(2, "0");
  }
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* WHATSAPP PRE-BOOKING */

/*
Replace this with the cafe owner's WhatsApp number.
India example: 91XXXXXXXXXX
*/

const CAFE_WHATSAPP = "91XXXXXXXXXX";

const form = $("bookingForm");

if (form) {

  form.addEventListener("submit", function(event) {

    event.preventDefault();

    const data = new FormData(form);

    const message = [
      "Hi Neon Arena! I'd like to pre-book for opening.",

      `Name: ${data.get("name")}`,

      `WhatsApp: ${data.get("phone")}`,

      `Preferred date: ${data.get("date") || "Flexible"}`,

      `Players: ${data.get("players")}`,

      `Game: ${data.get("game")}`,

      `Note: ${data.get("message") || "None"}`
    ].join("\n");

    if (!/^91\d{10}$/.test(CAFE_WHATSAPP)) {

      $("formStatus").textContent =
        "Demo mode: add the cafe WhatsApp number in script.js to enable requests.";

      return;
    }

    window.open(
      `https://wa.me/${CAFE_WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    $("formStatus").textContent =
      "WhatsApp request prepared. Send it there to confirm.";

  });

}
