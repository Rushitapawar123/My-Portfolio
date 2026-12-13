(function () {
  var root = document.documentElement;
  try {
    var s = localStorage.getItem("theme");
    if (s) root.setAttribute("data-theme", s);
  } catch (e) {}
  document.getElementById("theme").addEventListener("click", function () {
    var dark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") &&
        matchMedia("(prefers-color-scheme: dark)").matches);
    var n = dark ? "light" : "dark";
    root.setAttribute("data-theme", n);
    try {
      localStorage.setItem("theme", n);
    } catch (e) {}
  });

  var lb = document.getElementById("lb"),
    lbi = document.getElementById("lbi"),
    lbt = document.getElementById("lbt");
  function close() {
    lb.hidden = true;
  }
  document.getElementById("certs").addEventListener("click", function (e) {
    var b = e.target.closest(".cert");
    if (!b) return;
    lbi.src = b.dataset.src;
    lbi.alt = b.dataset.t;
    lbt.textContent = b.dataset.t;
    lb.hidden = false;
    document.getElementById("lbx").focus();
  });
  lb.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var text = btn.dataset.copy,
        done = function () {
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = "Copy";
          }, 1600);
        };
      try {
        navigator.clipboard.writeText(text).then(done, function () {
          sel(btn);
        });
      } catch (err) {
        sel(btn);
      }
    });
  });
  function sel(btn) {
    var v = btn.parentNode.querySelector(".v"),
      r = document.createRange();
    r.selectNodeContents(v);
    var s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
})();
