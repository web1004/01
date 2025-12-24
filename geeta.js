(() => {
  function onClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.getAttribute("data-action");
    if (action === "login") {
      window.alert("LOG IN 클릭 (데모)");
      return;
    }
    if (action === "register") {
      window.alert("REGISTER 클릭 (데모)");
      return;
    }
  }

  document.addEventListener("click", onClick);
})();

