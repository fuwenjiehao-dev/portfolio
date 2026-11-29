(() => {
  "use strict";

  const courseCopy = {
    agent: "我让多模态模型按页读取 PDF，把译段和原页位置一起保存。提问时，小课伴会结合选中的段落和相关页面，回答中的引用可以点回原文。",
    product: "翻译里的术语和老师用的不一样时，读者需要看到原句。我把中英文放在同一读窗，让读者点一下就能固定对应段落，再决定要不要追问。"
  };
  const insightCopy = {
    agent: "我用 LangGraph 串起定义检索、只读查询和人工澄清。原稿只写「本月」时，先保存已核完的结果，等运营补充月份后再接着核。",
    product: "我把确认统计口径留给写月报的人。遇到两种退款算法，析证把两套结果都摆出来；遇到「销售下降是因为广告减少」这样的归因，会指出还缺什么依据。"
  };
  const descriptions = {
    agent: "郝富文杰的 Agent 开发作品。试读课伴的英文 PDF，再看析证如何查定义、复算一份电商月报。",
    product: "郝富文杰的 AI 产品作品。试读课伴、查看析证的复核底稿，观看 FIELDWORK 的游戏反馈与结算。"
  };
  const main = document.getElementById("main");
  const extra = document.getElementById("product-extra");
  const jumpLinks = document.querySelectorAll("[data-jump]");
  const roleLinks = document.querySelectorAll("nav.roles [data-role]");
  let currentRole;

  function render() {
    const route = /^#(agent|product)(?:\/(course|insight|fieldwork))?$/.exec(location.hash);
    const role = route?.[1] || currentRole || "agent";
    if (role !== currentRole) {
      currentRole = role;
      document.documentElement.dataset.role = role;
      for (const link of roleLinks) {
        if (link.dataset.role === role) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      for (const link of jumpLinks) {
        link.hidden = link.dataset.jump === "fieldwork" && role !== "product";
        link.href = "#" + role + "/" + link.dataset.jump;
      }
      for (const link of document.querySelectorAll("[data-trial]")) {
        link.href = "https://coursecompanion.org/static/try/index.html?role=" + role;
      }
      document.querySelector("[data-insight]").href = "https://fuwenjiehao-dev.github.io/insightdesk-portfolio/?role=" + role;
      document.querySelector('[data-copy="course"]').textContent = courseCopy[role];
      document.querySelector('[data-copy="insight"]').textContent = insightCopy[role];
      if (role === "product") extra.append(document.getElementById("fieldwork-template").content.cloneNode(true));
      else extra.replaceChildren();
      document.title = "郝富文杰的作品集 · " + (role === "agent" ? "Agent 开发" : "AI 产品经理");
      document.querySelector('meta[name="description"]').content = descriptions[role];
    }
    const target = route?.[2] && document.getElementById(route[2]);
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:"start"});
    }
  }
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus({preventScroll:true});
    main.scrollIntoView();
  });
  window.addEventListener("hashchange", render);
  render();
})();
