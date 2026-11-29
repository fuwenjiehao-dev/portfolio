(() => {
  "use strict";

  const courseCopy = {
    agent: "打开课伴保存的两页 NIST 技术报告，检查模型怎样按课程词表翻译，再跟随小课伴的跨页引用回到 PDF 的具体段落。",
    product: "读到「95% 包含区间」时，点译段就能找到 PDF 上的那几行。再问小课伴它是否一定对称，沿两条出处读前后页的解释。"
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
        <div class="actions"><a class="project-link primary" href="${href}">免登录试读两页 <span aria-hidden="true">→</span></a><a class="text-link" href="https://coursecompanion.org/">课伴官网</a></div>
      </div>
      <figure class="course-visual"><a href="${href}" aria-label="进入课伴双语试读"><img src="./media/course-public.png" width="1440" height="900" alt="课伴双页读窗，左侧为 NIST 报告原页，右侧为课伴保存的中文译文，同号段落同步高亮" fetchpriority="high"></a></figure>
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
      <div class="row-copy"><p class="category">游戏交互与反馈</p><h2 lang="en">FIELDWORK</h2><p>看一轮 24 个信号的完整实机演示。圆环提示响应，叉号提示停手；结算分别记录正确判断、误触和遗漏。</p><a class="project-link arrow-link" href="./fieldwork/">观看实机演示与本轮结算 <span aria-hidden="true">→</span></a></div>
      <figure class="row-visual"><video controls playsinline preload="none" poster="./fieldwork/media/signal.png" width="1440" height="900" aria-label="FIELDWORK 实机录屏，约 41 秒"><source src="./fieldwork/media/signal-run.mp4" type="video/mp4"><track kind="captions" label="中文画面说明" srclang="zh" src="./fieldwork/media/signal-run.zh.vtt"><a href="./fieldwork/media/signal-run.mp4">打开实机视频</a></video></figure>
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
