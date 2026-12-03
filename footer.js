/* PeerDropp shared footer + "How it works & privacy" dialog.
   Shown on every page. */
(function () {

  var css = document.createElement("style");
  css.textContent =
    ".pd-footer{width:100%;max-width:560px;margin:34px auto 0;padding:16px 12px 0;border-top:1px solid #cfe1f5;" +
    "font:13px/1.7 'Segoe UI',Arial,sans-serif;color:#456;text-align:center}" +
    ".pd-footer a,.pd-footer button{color:#1565c0;background:none;border:0;padding:0;margin:0;font:inherit;cursor:pointer;text-decoration:underline;width:auto;box-shadow:none;transform:none}" +
    ".pd-footer .sep{margin:0 8px;color:#9ab}" +
    "dialog.pd-modal{max-width:520px;width:calc(100% - 32px);border:0;border-radius:14px;padding:24px 26px;" +
    "box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.6 'Segoe UI',Arial,sans-serif;color:#1e2a44;text-align:left}" +
    "dialog.pd-modal::backdrop{background:rgba(22,33,62,.55)}" +
    "dialog.pd-modal h2{margin:0 0 10px;font-size:20px}" +
    "dialog.pd-modal h3{margin:16px 0 4px !important;font-size:15px !important;text-align:left !important;width:auto !important;max-width:none !important}" +
    "dialog.pd-modal ul{margin:6px 0;padding-left:20px}" +
    "dialog.pd-modal .pd-close{margin-top:18px;background:#1565c0;color:#fff;border:0;border-radius:8px;padding:10px 20px;font-size:15px;cursor:pointer;width:auto}";
  document.head.appendChild(css);

  var footer = document.createElement("footer");
  footer.className = "pd-footer";
  footer.innerHTML =
    "<div>\u{1F512} Files go directly from device to device. Nothing is stored on our servers.</div>" +
    "<div><button type='button' id='pd-privacy-btn'>How it works &amp; privacy</button>" +
    "</div>" +
    "<div>&copy; " + new Date().getFullYear() + " PeerDropp</div>";
  document.body.appendChild(footer);

  var dlg = document.createElement("dialog");
  dlg.className = "pd-modal";
  dlg.innerHTML =
    "<h2>How PeerDropp works &amp; privacy</h2>" +
    "<h3>Where does my file go?</h3>" +
    "<p>Straight from the sender's browser to the receiver's browser using WebRTC. PeerDropp does <b>not</b> upload, store or log your files.</p>" +
    "<h3>Is it encrypted?</h3>" +
    "<p>Yes. WebRTC data channels are always encrypted in transit (DTLS). If the two devices cannot connect directly, an encrypted relay (TURN) carries the already-encrypted traffic; it cannot read the file.</p>" +
    "<h3>What do the servers see?</h3>" +
    "<ul><li>A signalling server (PeerJS) helps the two browsers find each other. It sees the 4-digit code and IP addresses, never the file.</li>" +
    "<li>Optional conversions (Office to PDF, PDF to Word) upload the file to our converter, which deletes it right after conversion.</li></ul>" +
    "<h3>Code safety</h3>" +
    "<ul><li>Codes are random, expire after 4 minutes, and work for up to 10 receivers.</li>" +
    "<li>Only share the code with the person you intend to send to. You can stop sharing at any time.</li></ul>" +
    "<h3>Cookies &amp; tracking</h3><p>PeerDropp sets no tracking cookies.</p>" +
    "<form method='dialog'><button class='pd-close'>Close</button></form>";
  document.body.appendChild(dlg);
  document.getElementById("pd-privacy-btn").addEventListener("click", function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
})();
