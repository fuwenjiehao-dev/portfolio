(() => {
  "use strict";

  const courseCopy = {
    agent: "多模态模型按页翻译英文 PDF。跨页提问时，课伴组织相关页面的上下文，让读者沿答案引用回到原文。",
    product: "读英文课件时，译文、公式和插图需要一起看。课伴把中英文放在同一读窗，跨页追问后也能点回依据。"
  };
  const insightCopy = {
    agent: "按原句调用核验工具，以只读查询复算金额。月份缺失时保留进度，补齐口径后继续；发布前重新检查证据。",
    product: "在 1,108 笔合成订单中，九月净销售额相差 581.37 元。运营可以对照原稿与复算值，查看退款按不同月份归属时，差额如何变化。"
  };
  const list = document.querySelector(".project-list");
  const roles = Array.from(document.querySelectorAll(".roles a"));

  function course(role) {
    const href = `https://coursecompanion.org/static/try/index.html?role=${role}`;
    return `<article class="feature" data-project="course">
      <div class="feature-copy">
        <h2>课伴</h2><p class="purpose">英文 PDF 双语读窗</p>
        <p class="description">${courseCopy[role]}</p>
        <div class="actions"><a class="project-link primary" href="${href}">免登录试读两页讲义 <span aria-hidden="true">→</span></a><a class="text-link" href="https://coursecompanion.org/">课伴官网</a></div>
      </div>
      <figure class="course-visual"><img src="./media/course-public.png" width="1082" height="880" alt="课伴的折射讲义样张，将光路和法线图与中英文说明放在一起" fetchpriority="high"></figure>
    </article>`;
  }

  function insight(role) {
    return `<article class="project-row" data-project="insight">
      <div class="row-copy"><p class="category">电商月报复核</p><h2>析证 <span lang="en">InsightDesk</span></h2><p>${insightCopy[role]}</p><a class="project-link arrow-link" href="https://fuwenjiehao-dev.github.io/insightdesk-portfolio/">观看演示与项目简报 <span aria-hidden="true">→</span></a></div>
      <figure class="row-visual"><img src="./media/insight-workbench.png" width="1440" height="830" alt="析证在同一页展示待复核原稿和当月订单数据底账" loading="lazy"></figure>
    </article>`;
  }

  function fieldwork() {
    return `<article class="project-row" data-project="fieldwork">
      <div class="row-copy"><p class="category">游戏交互与反馈</p><h2 lang="en">FIELDWORK</h2><p>离线 FPS 练习器把一次信号判断拆成响应、停手、误触与遗漏。结算时，玩家可以看到哪些选择影响了这轮表现。</p><a class="project-link arrow-link" href="./fieldwork/">查看信号判断与结算 <span aria-hidden="true">→</span></a></div>
      <figure class="row-visual"><img src="./fieldwork/media/signal.png" width="1440" height="900" alt="FIELDWORK 的信号判断画面，蓝绿色圆环出现在场景目标上方" loading="lazy"></figure>
    </article>`;
  }

  let renderedRole;
  function render() {
    const role = location.hash === "#product" ? "product" : "agent";
    if (role === renderedRole) return;
    renderedRole = role;
    for (const link of roles) {
      if (link.dataset.role === role) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    list.innerHTML = course(role) + insight(role) + (role === "product" ? fieldwork() : "");
    const title = role === "product" ? "AI 产品经理" : "Agent 开发";
    document.title = `郝富文杰 · ${title}作品集`;
    document.querySelector('meta[name="description"]').content = role === "product"
      ? "课伴、析证和 FIELDWORK 的产品体验、决策与运行样例。"
      : "课伴与析证的试读体验、工具调用与可复核结果。";
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("pageshow", render);
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    document.querySelector("main").focus();
    document.querySelector("main").scrollIntoView();
  });
  render();
})();
