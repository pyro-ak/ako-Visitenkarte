// Wird aufgerufen, wenn man genau auf den grünen Bereich klickt
function spielStarten() {

  const hinweis = document.getElementById("hinweis");
  const weiss = document.getElementById("weiss");
  const schachbrett = document.getElementById("schachbrett");
  const klick = document.getElementById("klick");

  // Sprechblase verschwinden lassen
  klick.style.display = "none";

  // "Ready for your next move?" erscheint im Fade-Out (siehe style.css)
  hinweis.style.display = "block";

  // Weicher Fade, bis der Bildschirm ganz weiss ist (2.5 Sekunden)
  weiss.style.animation = "einblenden 2.5s ease-in-out forwards";

  // Danach ist nichts mehr anklickbar
  weiss.style.pointerEvents = "auto";

  // Das Schachbrett anzeigen. Der Rest läuft von selbst (siehe style.css):
  // 1.5 Sekunden nachdem alles weiss ist, blendet es langsam ein,
  // dann zoomt es hinein, dann erscheinen Figuren und Feldnamen
  schachbrett.style.display = "block";
}


// Wird aufgerufen, wenn sich die Maus im Ziel bewegt:
// Die Sprechblase "CLICK" folgt der Maus
function klickFolgen(event) {

  const klick = document.getElementById("klick");

  klick.style.left = event.clientX + "px";
  klick.style.top = event.clientY + "px";
}
