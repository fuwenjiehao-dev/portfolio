(() => {
  "use strict";

  const TRIAL = "https://coursecompanion.org/static/try/index.html?role=";
  const INSIGHT = "https://fuwenjiehao-dev.github.io/insightdesk-portfolio/?role=";
  const roleName = {agent: "Agent 开发", product: "AI 产品经理"};
  const descriptions = {
    agent: "郝富文杰的 Agent 开发作品。免登录试读课伴的英文 PDF 双语读窗，再看析证如何查定义、复算一份电商月报。",
    product: "郝富文杰的 AI 产品作品。试读课伴、查看析证的复核底稿，播放 FIELDWORK 的实机录像与结算。"
  };
  const root = document.documentElement;
  const main = document.getElementById("main");
  let currentRole;

  function render() {
    const route = /^#(agent|product)(?:\/(course|insight|fieldwork))?$/.exec(location.hash);
    const role = route ? route[1] : currentRole || "agent";
    if (role !== currentRole) {
      currentRole = role;
      root.dataset.role = role;
      for (const link of document.querySelectorAll("[data-jump]")) link.href = "#" + role + "/" + link.dataset.jump;
      for (const link of document.querySelectorAll("[data-trial]")) link.href = TRIAL + role;
      for (const link of document.querySelectorAll("[data-insight]")) link.href = INSIGHT + role;
      if (role !== "product") {
        const video = document.getElementById("field-video");
        if (video && !video.paused) video.pause();
      }
      document.title = "郝富文杰 · 作品集 · " + roleName[role];
      document.querySelector('meta[name="description"]').content = descriptions[role];
    }
    const target = route && route[2] && document.getElementById(route[2]);
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
      target.scrollIntoView({block: "start"});
    }
  }

  // FIELDWORK 片段按钮：跳到录像的对应秒数并播放
  const video = document.getElementById("field-video");
  for (const button of document.querySelectorAll("[data-seek]")) {
    button.addEventListener("click", () => {
      const t = Number(button.dataset.seek);
      const go = () => { video.currentTime = t; video.play().catch(() => {}); };
      if (video.readyState >= 1) go();
      else {
        video.preload = "auto";
        video.addEventListener("loadedmetadata", go, {once: true});
        video.load();
      }
    });
  }

  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus({preventScroll: true});
    main.scrollIntoView();
  });
  window.addEventListener("hashchange", render);
  render();
})();
