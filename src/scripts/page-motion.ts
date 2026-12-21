/** Scroll reveals (content is never trapped invisible) and the reading progress bar. */
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

if (!reduced.matches && !document.documentElement.dataset.desktopReader) {
  initReveals();
  initReadingProgress();
}

function initReveals() {
  const targets = [
    ...document.querySelectorAll<HTMLElement>(
      ".article-card, .project-card, .macro, .timeline li, .log-card, .path-card, .lab-entry, .now-grid > *",
    ),
  ];
  if (!targets.length || !("IntersectionObserver" in window)) return;

  const thresholdY = (window.innerHeight || 900) * 0.92;
  // Batch all geometry reads before mutating attributes to avoid forced reflows.
  const pending: HTMLElement[] = [];
  for (let i = 0; i < targets.length; i++) {
    const el = targets[i];
    if (el.getBoundingClientRect().top >= thresholdY) {
      pending.push(el);
    }
  }
  if (!pending.length) return;

  for (let i = 0; i < pending.length; i++) {
    pending[i].dataset.reveal = "pending";
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(batch * 65, 260)}ms`);
        el.dataset.reveal = "visible";
        observer.unobserve(el);
        batch++;
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
  );

  for (let i = 0; i < pending.length; i++) observer.observe(pending[i]);

  document.addEventListener("grid:updated", (event) => {
    const scope =
      event.target instanceof Element ? event.target : document;
    const limitY = (window.innerHeight || 900) * 1.1;
    const candidates = scope.querySelectorAll<HTMLElement>(
      '[data-reveal="pending"]',
    );
    const toReveal: HTMLElement[] = [];
    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if ((rect.height > 0 || rect.width > 0) && rect.top < limitY) {
        toReveal.push(el);
      }
    }
    for (let i = 0; i < toReveal.length; i++) {
      const el = toReveal[i];
      el.style.setProperty("--reveal-delay", `${Math.min(i * 28, 160)}ms`);
      el.dataset.reveal = "visible";
      observer.unobserve(el);
    }
  });
}

function initReadingProgress() {
  const article = document.querySelector<HTMLElement>(".article-content");
  if (!article) return;

  const bar = document.createElement("div");
  bar.className = "reading-progress-ribbon";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);

  let rafId = 0;
  let articleHeight = article.offsetHeight;
  let viewportHeight = window.innerHeight;

  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      articleHeight = article.offsetHeight;
      viewportHeight = window.innerHeight;
    }).observe(article);
  }
  window.addEventListener(
    "resize",
    () => {
      viewportHeight = window.innerHeight;
      articleHeight = article.offsetHeight;
    },
    { passive: true },
  );

  const update = () => {
    rafId = 0;
    const rect = article.getBoundingClientRect();
    const total = Math.max(1, articleHeight - viewportHeight * 0.6);
    const traveled = Math.min(
      Math.max(-rect.top + viewportHeight * 0.2, 0),
      total,
    );
    const pct = traveled / total;
    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    bar.style.opacity = pct > 0.01 && pct < 0.995 ? "1" : "0";
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
