/* Weeknummer vandaag - gratis widget (ISO 8601-weeknummers, zoals in Nederland gebruikt).
   Gebruik: <div id="weeknummer-vandaag"></div><script src="weeknummer.js"></script> */
(function () {
  function isoWeek(date) {
    var d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    var day = d.getUTCDay() || 7;            // maandag = 1, zondag = 7
    d.setUTCDate(d.getUTCDate() + 4 - day);  // donderdag van dezelfde week
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
    return { week: week, year: d.getUTCFullYear() };
  }
  function render() {
    var el = document.getElementById("weeknummer-vandaag");
    if (!el) return;
    var w = isoWeek(new Date());
    el.textContent = "Het is vandaag week " + w.week + " (" + w.year + ")";
  }
  window.kalendernuIsoWeek = isoWeek;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
