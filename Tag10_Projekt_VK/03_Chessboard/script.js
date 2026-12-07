// Wird aufgerufen, wenn man genau auf den grünen Bereich klickt
function spielStarten() {

  const hinweis = document.getElementById("hinweis");
  const weiss = document.getElementById("weiss");
  const schachbrett = document.getElementById("schachbrett");

  // "Click to start the game" verschwinden lassen
  hinweis.style.display = "none";

  // Weicher Fade, bis der Bildschirm ganz weiss ist (2.5 Sekunden)
  weiss.style.animation = "einblenden 2.5s ease-in-out forwards";

  // Danach ist nichts mehr anklickbar
  weiss.style.pointerEvents = "auto";

  // Das Schachbrett anzeigen. Der Rest läuft von selbst (siehe style.css):
  // 1.5 Sekunden nachdem alles weiss ist, blendet es langsam ein,
  // dann zoomt es hinein, dann erscheinen Figuren und Feldnamen
  schachbrett.style.display = "block";
}
