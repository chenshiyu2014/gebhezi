/* 通用返回按钮：每个页面左下角一个「← 返回」，点击回上一页；没有上一页就回首页 */
(function () {
  if (window.__gbBackBtn) return;
  window.__gbBackBtn = true;
  function ready(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }
  ready(function () {
    var p = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var skip = { "kugou.html": 1, "index.html": 1, "login.html": 1, "lock.html": 1 };
    if (skip[p]) return;
    var mobile = !!window.AndroidApp;
    var online = /myqcloud\.com|github\.io|tencentscf\.com/i.test(location.hostname);
    var a = document.createElement("a");
    a.textContent = "← 返回";
    a.setAttribute("aria-label", "返回");
    a.style.cssText = "position:fixed;left:14px;bottom:18px;z-index:2147483000;padding:10px 16px;border-radius:24px;background:rgba(29,36,56,.95);border:1px solid #3a4a75;color:#c7d2f0;font-size:14px;font-weight:700;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.45);font-family:inherit;cursor:pointer";
    a.href = "#";
    a.onclick = function (e) {
      e.preventDefault();
      if (history.length > 1) history.back();
      else if (window.opener) window.close();
      else location.href = mobile ? "kugou.html" : (online ? "https://chenshiyu2014.github.io/gebhezi/" : "/");
    };
    document.body.appendChild(a);
  });
})();
