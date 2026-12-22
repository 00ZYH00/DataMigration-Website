"use strict";
const shots = [
  { file: "1.webp", title: "软件主界面" },
  { file: "2.webp", title: "平铺迁移清单" },
  { file: "3.webp", title: "详细信息浏览" },
  { file: "4.webp", title: "迁移进度监控" },
  { file: "5.webp", title: "硬盘 SMART 健康检测" },
  { file: "6.webp", title: "运行日志目录" },
  { file: "7.webp", title: "迁移结果与速度曲线" },
  { file: "8.webp", title: "HTML 迁移报告", kind: "report" },
  { file: "9.webp", title: "后台迁移悬浮球", kind: "ball" }
];
const base = "assets/screenshots/";
const gallery = document.getElementById("gallery-grid");
const dialog = document.getElementById("lightbox");
const image = document.getElementById("lightbox-img");
let current = 0;
let opener = null;
shots.forEach((shot, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gallery-card";
  button.dataset.shot = String(index);
  button.setAttribute("aria-label", "放大" + shot.title);
  const thumb = document.createElement("span");
  thumb.className = "thumb" + (shot.kind ? " " + shot.kind : "");
  const img = document.createElement("img");
  img.src = base + shot.file;
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  thumb.append(img);
  const caption = document.createElement("span");
  caption.className = "card-text";
  const number = document.createElement("span");
  number.className = "card-index";
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = shot.title;
  caption.append(number, title);
  button.append(thumb, caption);
  gallery.append(button);
});
function showShot(index) {
  current = (index + shots.length) % shots.length;
  const shot = shots[current];
  image.src = base + shot.file;
  image.alt = shot.title;
  document.getElementById("lightbox-title").textContent = shot.title;
  document.getElementById("shot-count").textContent = (current + 1) + " / " + shots.length;
}
document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-shot]");
  if (!trigger) return;
  opener = trigger;
  showShot(Number(trigger.dataset.shot));
  dialog.showModal();
});
document.getElementById("close-lightbox").addEventListener("click", () => dialog.close());
document.getElementById("prev-shot").addEventListener("click", () => showShot(current - 1));
document.getElementById("next-shot").addEventListener("click", () => showShot(current + 1));
dialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") { event.preventDefault(); showShot(current - 1); }
  if (event.key === "ArrowRight") { event.preventDefault(); showShot(current + 1); }
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => { if (opener) opener.focus(); });
