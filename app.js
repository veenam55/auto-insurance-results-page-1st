(function () {
  const journey = document.querySelector(".journey");
  const version = journey && journey.dataset.version === "b" ? "b" : "a";

  if (journey) journey.dataset.version = version;
  document.querySelectorAll("[data-show-version]").forEach((panel) => {
    panel.hidden = true;
  });
  const ctaLabel = version === "b" ? "Get my quote" : "Continue";
  document.querySelectorAll(".journey-offer-cta-label").forEach((label) => {
    label.textContent = ctaLabel;
  });
  document.querySelectorAll("[data-cta-copy]").forEach((copy) => {
    copy.textContent =
      version === "b"
        ? "Click Get my quote to view your personalized rates."
        : "Click continue to view your personalized rates.";
  });

  const match = document.getElementById("match-screen");
  const handoff = document.getElementById("handoff-screen");
  const offers = document.getElementById("offers");
  const dialog = document.getElementById("coverage-dialog");
  let handoffTimer = 0;

  function setFold(id, open) {
    document.querySelectorAll(".journey-offer-toggle").forEach((button) => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const isOpen = button.getAttribute("aria-controls") === id && open;
      button.setAttribute("aria-expanded", String(isOpen));
      if (panel) panel.hidden = !isOpen;
    });
  }

  function showMatch() {
    clearTimeout(handoffTimer);
    match.hidden = false;
    match.classList.add("is-in");
    handoff.hidden = true;
    handoff.classList.remove("is-in");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function showHandoff() {
    match.hidden = true;
    match.classList.remove("is-in");
    handoff.hidden = false;
    handoff.classList.remove("is-in");
    void handoff.offsetWidth;
    handoff.classList.add("is-in");
    handoff.scrollIntoView({ behavior: "smooth", block: "start" });
    clearTimeout(handoffTimer);
    handoffTimer = setTimeout(showMatch, 1600);
  }

  function openCoverage() {
    dialog.showModal();
  }

  const openCoverageBtn = document.getElementById("open-coverage");
  if (openCoverageBtn) openCoverageBtn.addEventListener("click", openCoverage);

  document.querySelectorAll("[data-open-coverage]").forEach((button) => {
    button.addEventListener("click", openCoverage);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelectorAll("[data-close-coverage]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });

  document.querySelectorAll(".journey-offer-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("aria-controls");
      const open = button.getAttribute("aria-expanded") !== "true";
      setFold(id, open);
    });
  });

  document.querySelectorAll(".journey-offers-how").forEach((button) => {
    const wrap = button.closest(".journey-offers-how-wrap");
    button.addEventListener("click", () => {
      if (wrap.hasAttribute("data-open")) wrap.removeAttribute("data-open");
      else wrap.setAttribute("data-open", "");
    });
    button.addEventListener("blur", () => wrap.removeAttribute("data-open"));
  });

  const whatHappens = document.getElementById("what-happens");
  if (whatHappens) {
    whatHappens.addEventListener("click", () => {
      const article = offers.querySelector("article");
      if (!article) return;
      const button = article.querySelector(".journey-offer-toggle");
      if (button) setFold(button.getAttribute("aria-controls"), true);
      article.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  document.querySelectorAll("[data-quote]").forEach((button) => {
    button.addEventListener("click", showHandoff);
  });

  document.querySelector(".journey-wordmark").addEventListener("click", () => {
    if (!handoff.hidden) showMatch();
  });

  document.querySelector(".journey-wordmark").style.cursor = "pointer";

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });

  showMatch();
})();
