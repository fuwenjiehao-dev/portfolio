(() => {
  "use strict";
  const choices = Array.from(document.querySelectorAll(".stage-links a"));
  const stages = Array.from(document.querySelectorAll(".stage"));
  const frames = document.querySelector(".frames");
  function select() {
    const linkedStage = stages.find(stage => "#" + stage.id === location.hash);
    if (linkedStage) frames.open = true;
    const active = linkedStage || stages[0];
    for (const stage of stages) stage.hidden = stage !== active;
    for (const choice of choices) {
      if (choice.hash === "#" + active.id) choice.setAttribute("aria-current", "true");
      else choice.removeAttribute("aria-current");
    }
  }
  for (const choice of choices) {
    choice.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== choice.hash) history.pushState(null, "", choice.hash);
      select();
    });
  }
  window.addEventListener("popstate", select);
  window.addEventListener("hashchange", select);
  select();
})();
