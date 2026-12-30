// The page behind the QR code in AURON's notification settings.
// The private name comes after "#", which browsers never send to the server.
(function () {
  "use strict";
  var ua = navigator.userAgent;
  var phone = /Android/i.test(ua) ? "android" : /iPhone|iPad|iPod/i.test(ua) ? "iphone" : "";
  if (phone) {
    document.querySelectorAll("[data-for]").forEach(function (el) { el.hidden = el.getAttribute("data-for") !== phone; });
  }
  function show() {
    var topic = location.hash.slice(1);
    var ok = /^[-_A-Za-z0-9]{1,64}$/.test(topic);
    document.getElementById("connect").hidden = !ok;
    document.getElementById("missing").hidden = ok;
    if (!ok) return;
    document.getElementById("topic").textContent = topic;
    document.getElementById("open").href = "ntfy://ntfy.sh/" + topic + "?display=AURON";
  }
  var copy = document.getElementById("copy");
  copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1600); };
    var pick = function () {      // no clipboard here: select the name, so it can be copied by hand
      var range = document.createRange(); range.selectNodeContents(document.getElementById("topic"));
      getSelection().removeAllRanges(); getSelection().addRange(range);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(document.getElementById("topic").textContent).then(done, pick);
    else pick();
  });
  addEventListener("hashchange", show);
  show();
})();
