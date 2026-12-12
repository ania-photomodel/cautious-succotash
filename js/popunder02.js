// Popunder + Tabunder Rotator v2026 (merged, single URL list, all random)
(function maulinator_2026(){

  // ==================== DAFTAR URL (dipakai popunder & tabunder) ====================
  const DAFTAR_URL = [
"https://www.yulianti.xyz/site/tools/02/content/sentiment-analyzer.html",
"https://www.yulianti.xyz/site/tools/02/content/seo-meta.html",
"https://www.yulianti.xyz/session/",
"https://www.yulianti.xyz/site/tools/02/security/signature-generator.html",
"https://www.yulianti.xyz/site/tools/03/loan/simple-interest.html",
"https://www.yulianti.xyz/site/tools/03/investment/sip-calculator.html",
"https://www.yulianti.xyz/special/",
"https://www.yulianti.xyz/site/tools/02/developer/sql-formatter.html",
"https://www.yulianti.xyz/site/tools/03/investment/stock-profit.html",
"https://www.yulianti.xyz/studio/",
"https://www.yulianti.xyz/site/tools/02/designer/svg-path.html",
"https://www.yulianti.xyz/tab/",
"https://www.yulianti.xyz/site/tools/02/data/table-generator.html",
"https://www.yulianti.xyz/tags/",
"https://www.yulianti.xyz/terms-and-conditions/",
"https://www.yulianti.xyz/site/tools/01/terms.html",
"https://www.yulianti.xyz/site/tools/02/terms.html",
"https://www.yulianti.xyz/site/tools/03/terms.html",
"https://www.yulianti.xyz/site/tools/02/content/text-summarizer.html",
"https://www.yulianti.xyz/site/tools/03/tax/tip-calculator.html",
"https://www.yulianti.xyz/topic/",
"https://www.yulianti.xyz/site/tools/02/developer/ts-js.html",
"https://www.yulianti.xyz/site/tools/02/developer/url-encoder.html",
"https://www.yulianti.xyz/site/tools/02/developer/uuid-generator.html",
"https://www.yulianti.xyz/site/tools/03/tax/vat-calculator.html",
"https://www.yulianti.xyz/vault/",
"https://www.yulianti.xyz/video/",
"https://www.yulianti.xyz/view/",
"https://www.yulianti.xyz/visual/",
"https://www.yulianti.xyz/site/tools/01/word-counter.html",
"https://www.yulianti.xyz/site/tools/02/developer/xml-json.html",
"https://www.yulianti.xyz/yes2/",
"https://www.yulianti.xyz/yes3/",
"https://www.yulianti.xyz/yulianti-01/",
"https://www.yulianti.xyz/yulianti-02/",
"https://www.yulianti.xyz/yulianti-03/",
"https://www.yulianti.xyz/yulianti-04/",
"https://www.yulianti.xyz/yulianti-05/",
"https://www.yulianti.xyz/yulianti-06/",
"https://www.yulianti.xyz/yulianti-07/",
"https://www.yulianti.xyz/yulianti-08/",
"https://www.yulianti.xyz/yulianti-09/",
"https://www.yulianti.xyz/yulianti-10/",
"https://www.yulianti.xyz/yulianti-11/",
"https://www.yulianti.xyz/yulianti-12/",
"https://www.yulianti.xyz/yulianti-13/",
"https://www.yulianti.xyz/yulianti-14/",
"https://www.yulianti.xyz/yulianti-15/",
"https://www.yulianti.xyz/yulianti-16/",
"https://www.yulianti.xyz/yulianti-17/",
"https://www.yulianti.xyz/yulianti-18/",
"https://www.yulianti.xyz/yulianti-19/",
"https://www.yulianti.xyz/yulianti-20/",
"https://www.yulianti.xyz/yulianti-21/",
"https://www.yulianti.xyz/yulianti-22/",
"https://www.yulianti.xyz/yulianti-23/",
"https://www.yulianti.xyz/yulianti-24/",
"https://www.yulianti.xyz/yulianti-25/",
"https://www.yulianti.xyz/yulianti-26/",
"https://www.yulianti.xyz/yulianti-27/",
"https://www.yulianti.xyz/yulianti-28/",
"https://www.yulianti.xyz/yulianti-29/",
"https://www.yulianti.xyz/yulianti-30/",
"https://www.yulianti.xyz/yulianti-31/",
"https://www.yulianti.xyz/yulianti-32/",
"https://www.yulianti.xyz/yulianti-33/",
"https://www.yulianti.xyz/yulianti-34/",
"https://www.yulianti.xyz/yulianti-35/",
"https://www.yulianti.xyz/yulianti-36/",
"https://www.yulianti.xyz/yulianti-37/",
"https://www.yulianti.xyz/yulianti-38/",
"https://www.yulianti.xyz/yulianti-39/",
"https://www.yulianti.xyz/yulianti-40/",
"https://www.yulianti.xyz/yulianti-41/",
"https://www.yulianti.xyz/yulianti-42/",
"https://www.yulianti.xyz/yulianti-43/",
"https://www.yulianti.xyz/yulianti-44/",
"https://www.yulianti.xyz/yulianti-45/",
"https://www.yulianti.xyz/yulianti-46/",
"https://www.yulianti.xyz/yulianti-47/",
"https://www.yulianti.xyz/yulianti-48/",
"https://www.yulianti.xyz/yulianti-49/",
"https://www.yulianti.xyz/yulianti-50/"
];

  // ==================== RANDOM HELPER ====================
  function CRRandom(arr){
    return arr[Math.floor(Math.random()*arr.length)];
  }

  // ==================== TABUNDER ====================
  const JEDA_MINIMAL = 2000;
  var terakhirTrigger = 0;

  function bukaTabunder() {
    var sekarang = Date.now();

    if (sekarang - terakhirTrigger < JEDA_MINIMAL) {
      return;
    }

    terakhirTrigger = sekarang;

    var urlIklan = CRRandom(DAFTAR_URL);
    var tabBaru = window.open(urlIklan, "_blank");

    if (tabBaru) {
      setTimeout(function() {
        window.focus();
      }, 100);
    }
  }

  // ==================== HANDLER GABUNGAN ====================
  document.addEventListener("click", function(){

    // --- Popunder: tiap klik, URL random ---
    const url = CRRandom(DAFTAR_URL);
    const win = window.open(url, "_blank");

    if(win){
      win.blur();
      window.focus();
    }

    // --- Tabunder: jeda 2 detik, URL random ---
    bukaTabunder();

  }, true);

})();
