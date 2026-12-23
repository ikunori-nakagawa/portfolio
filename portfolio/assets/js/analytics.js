(() => {
  "use strict";

  // 同じファイルが複数回読み込まれても1回だけ登録
  if (window.__portfolioAnalyticsInstalled) return;
  window.__portfolioAnalyticsInstalled = true;

  const text = (node) => node?.textContent.trim() || "";

  function send(id, title, category, series, action) {
    if (!id || !title) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "portfolio_click",
      work_id: id,
      work_title: title,
      work_category: category || "未分類",
      work_series: series || "unknown",
      work_action: action
    });
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    // 09・10：実際に拡大するバナーリンクのみ計測する
    const banner = event.target.closest("#works .bd-card > a[data-work-id]");
    if (banner) {
      const d = banner.dataset;
      send(d.workId, d.workTitle, d.workCategory, d.workSeries, "banner_zoom");
      return;
    }

    // 01〜08：既存の制作実績一覧からの選択、画像・掲載URLのクリック
    const indexLink = event.target.closest('#works .work-index a[href^="#"]');
    const workLink = event.target.closest(
      "#works .project:not(.bd-project) a.visual, " +
      "#works .project:not(.bd-project) .gallery-grid a, " +
      "#works .project:not(.bd-project) a.text-link"
    );
    let project, action;
    if (indexLink) {
      project = document.getElementById(indexLink.hash.slice(1));
      action = "project_select";
    } else if (workLink) {
      project = workLink.closest(".project");
      action = workLink.matches(".text-link") ? "project_link" : "project_image";
    } else {
      return;
    }

    if (!project?.matches("#works .project:not(.bd-project)[id]")) return;
    send(
      project.id,
      text(project.querySelector(".project-intro h3")),
      text(project.querySelector(".project-intro .tag")),
      "project",
      action
    );
  }, true);
})();
