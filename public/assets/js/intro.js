(() => {
  "use strict";
  const intro = document.querySelector(".susa-opening");
  if (!intro) return;

  try {
    if (sessionStorage.getItem("susa-opening-seen") === "1") {
      intro.remove();
      return;
    }
  } catch {
    // Continue normally when browser storage is restricted.
  }

  let finished = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finish = () => {
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem("susa-opening-seen", "1"); } catch {}
    intro.classList.add("is-done");
    window.setTimeout(() => intro.remove(), reducedMotion ? 150 : 700);
  };

  intro.addEventListener("click", finish);
  intro.querySelector(".susa-opening__skip")?.addEventListener("click", (event) => {
    event.stopPropagation();
    finish();
  });
  window.setTimeout(finish, reducedMotion ? 650 : 2200);
})();
