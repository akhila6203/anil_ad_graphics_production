"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.querySelector("[data-admin-videos]");
  if (!grid) return;

  try {
    const response = await fetch("api/videos.php?public=1", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Unable to load videos");
    const payload = await response.json();
    const videos = Array.isArray(payload) ? payload : (payload.videos || []);

    if (videos.length === 0) return;

    grid.innerHTML = videos.map((video) => `
      <article class="card video-card video-card--managed reveal">
        <div class="video-embed-wrap">
          ${video.embed_url ? `<iframe src="${escapeHtml(video.embed_url)}" title="${escapeHtml(video.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>` : `<img src="${escapeHtml(video.thumbnail || 'assets/images/video-ads.jpg')}" alt="${escapeHtml(video.title)}">`}
        </div>
        <div class="card__body">
          <h3>${escapeHtml(video.title)}</h3>
          ${video.description ? `<p>${escapeHtml(video.description)}</p>` : ""}
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".reveal").forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 60, 300)}ms`;
      requestAnimationFrame(() => item.classList.add("is-visible"));
    });
  } catch (error) {
    /* Keep the existing static cards as a graceful fallback. */
  }
});

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
