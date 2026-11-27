document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  markEndedEvents();
});

// 比對 [data-event-end] 的結束時間與目前時間，
// 若已過結束時間，加上「已結束」標籤並調淡樣式。
// 日後新增活動消息或活動文章頁，只要在元素上加 data-event-end 即可自動套用。
function markEndedEvents() {
  const now = new Date();
  document.querySelectorAll("[data-event-end]").forEach((el) => {
    const end = new Date(el.getAttribute("data-event-end"));
    if (isNaN(end.getTime()) || end.getTime() > now.getTime()) {
      return;
    }

    el.classList.add("event-ended");

    const heading = el.querySelector("h1, h2, h3");
    if (heading && !heading.querySelector(".badge-ended")) {
      const label =
        el.getAttribute("data-ended-label") ||
        (el.classList.contains("page-hero") ? "本活動已結束" : "已結束");
      const badge = document.createElement("span");
      badge.className = "badge-ended";
      badge.textContent = label;
      heading.appendChild(document.createTextNode(" "));
      heading.appendChild(badge);
    }
  });
}
