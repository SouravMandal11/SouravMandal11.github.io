(() => {
  "use strict";
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  const icon = theme.querySelector(".theme-icon");
  function updateTheme() {
    const dark = root.dataset.theme === "dark";
    theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    theme.title = dark ? "Switch to light mode" : "Switch to dark mode";
    icon.textContent = dark ? "☀" : "☾";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#141624" : "#eeedf5";
  }
  updateTheme();
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("sm-theme", root.dataset.theme); } catch (_) {}
    updateTheme();
  });
  const menu = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  const closeMenu = () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  };
  menu.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  window.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  const expand = document.querySelector(".expand-projects");
  const projects = [...document.querySelectorAll(".project-card details")];
  function updateExpand() {
    expand.textContent = projects.every(item => item.open) ? "Collapse all projects ↑" : "Expand all projects ↓";
  }
  expand.addEventListener("click", () => {
    const open = !projects.every(item => item.open);
    projects.forEach(item => { item.open = open; });
    updateExpand();
  });
  projects.forEach(item => item.addEventListener("toggle", updateExpand));

  const dialog = document.querySelector("#lightbox");
  let lastButton = null;
  document.querySelectorAll(".shot").forEach(figure => {
    const img = figure.querySelector("img");
    const preview = figure.querySelector("button");
    const placeholder = figure.querySelector(".shot-placeholder");
    // Files are optional. Missing screenshots intentionally keep the labelled placeholder.
    img.addEventListener("load", () => {
      img.hidden = false;
      placeholder.hidden = true;
      preview.disabled = false;
    });
    img.addEventListener("error", () => {
      img.hidden = true;
      placeholder.hidden = false;
      preview.disabled = true;
    });
    img.src = figure.dataset.shot;
    preview.addEventListener("click", () => {
      if (preview.disabled) return;
      lastButton = preview;
      dialog.querySelector("img").src = img.src;
      dialog.querySelector("img").alt = img.alt;
      dialog.querySelector("p").textContent = figure.querySelector("figcaption").textContent;
      dialog.showModal();
    });
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (lastButton) lastButton.focus(); });

  // Only show the download when the owner has added the actual PDF.
  if (location.protocol === "http:" || location.protocol === "https:") {
    fetch("assets/resume.pdf", { method: "HEAD" }).then(response => {
      if (response.ok && (response.headers.get("content-type") || "").includes("pdf")) {
        document.querySelectorAll(".resume-link").forEach(a => { a.hidden = false; a.download = "Sourav_Mandal_Product_Manager_Resume.pdf"; });
      }
    }).catch(() => {});
  }
  document.querySelector("#year").textContent = new Date().getFullYear();
  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main > section");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    sections.forEach(section => observer.observe(section));
  }
})();
