// Challenge / invite landing: try to open the game (tonguemaster://…), otherwise offer the App Store.
// APP_STORE stays the landing page until the app is live; then put the App Store link here.
(function () {
  var APP_STORE = "https://kavtss.github.io/tm-proto/";
  var ru = (navigator.language || "en").toLowerCase().indexOf("ru") === 0;
  var q = new URLSearchParams(location.search);
  var kind = document.body.getAttribute("data-kind"); // challenge | invite | duel
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; };
  var app, title, sub;
  if (kind === "challenge") {
    app = "tonguemaster://challenge?t=" + encodeURIComponent(q.get("t") || "") + "&s=" + encodeURIComponent(q.get("s") || "") + "&n=" + encodeURIComponent(q.get("n") || "");
    var n = esc(q.get("n")), s = esc(q.get("s"));
    title = ru ? (n ? n + " бросает тебе вызов" : "Тебе бросили вызов") : (n ? n + " challenges you" : "You've been challenged");
    sub = ru ? "Счёт: " + s + ". Побьёшь его в Tongue Master?" : "Score: " + s + ". Can you beat it in Tongue Master?";
  } else if (kind === "duel") {
    var d = (q.get("c") || "").toUpperCase().replace(/[^2-9A-HJ-NP-Z]/g, "").slice(0, 5);
    app = "tonguemaster://duel?c=" + d;
    title = ru ? "Тебя вызвали на дуэль" : "You've been challenged to a duel";
    sub = (ru ? "Код: " : "Code: ") + "<b style='font-size:30px;letter-spacing:5px;color:#fff'>" + d + "</b><br><br>" + (ru ? "Открой игру: Аркада → Дуэль → введи код." : "In the game: Arcade → Duel → enter the code.");
  } else {
    var c = esc(q.get("c"));
    app = "tonguemaster://invite?c=" + encodeURIComponent(q.get("c") || "");
    title = ru ? "Код друга: " + c : "Friend code: " + c;
    sub = ru ? "Установи Tongue Master и введи код — вы оба получите по 300 монет." : "Install Tongue Master and enter the code — you both get 300 coins.";
  }
  document.getElementById("t").textContent = ""; document.getElementById("t").innerHTML = title;
  document.getElementById("s").innerHTML = sub;
  var open = document.getElementById("open"), get = document.getElementById("get");
  open.href = app; open.textContent = ru ? "Открыть в игре" : "Open in the game";
  get.href = APP_STORE + (APP_STORE.indexOf("?") < 0 ? "?" : "&") + "ct=" + (kind === "invite" ? "invite" : "challenge");
  get.textContent = ru ? "Скачать Tongue Master" : "Get Tongue Master";
  setTimeout(function () { location.href = app; }, 300);
})();
