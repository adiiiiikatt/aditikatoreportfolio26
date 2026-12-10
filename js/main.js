(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  let activeFilter = data.categories[0] || "All Projects";
  let workScrollCleanup = null;

  function createArrowIcon(direction) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    if (direction === "down") {
      path.setAttribute("d", "M12 5v14M5 12l7 7 7-7");
    } else {
      path.setAttribute("d", "M7 17 17 7M7 7h10v10");
    }
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function createNeutralPlaceholder(project) {
    const box = document.createElement("div");
    box.className = "project-card__placeholder";

    const label = document.createElement("span");
    label.textContent = project.category;

    const title = document.createElement("strong");
    title.textContent = project.title;

    const note = document.createElement("span");
    note.textContent = "Behance cover unavailable — open project";

    box.appendChild(label);
    box.appendChild(title);
    box.appendChild(note);
    return box;
  }

  /**
   * 01 — HERO (Single Portrait + Multilingual Rotating Text Animation)
   */
  function initHero() {
    const heroImg = document.getElementById("hero-portrait-img");
    const capLeft = document.getElementById("hero-caption-left");
    const capRight = document.getElementById("hero-caption-right");
    if (heroImg && data.heroPortrait) {
      heroImg.src = data.heroPortrait.src;
      heroImg.alt = data.heroPortrait.alt;
      heroImg.style.objectPosition = data.heroPortrait.objectPosition || "50% 22%";
    }
    if (capLeft && data.heroPortrait?.captionLeft) {
      capLeft.textContent = data.heroPortrait.captionLeft;
    }
    if (capRight && data.heroPortrait?.captionRight) {
      capRight.textContent = data.heroPortrait.captionRight;
    }

    const track = document.getElementById("hero-rotator-track");
    const langLabel = document.getElementById("hero-lang-label");
    const languages = data.heroLanguages || [];
    if (!track || languages.length === 0) return;

    track.innerHTML = "";
    const lines = languages.map((item, idx) => {
      const line = document.createElement("span");
      line.className = idx === 0 ? "hero-rotator__line is-active" : "hero-rotator__line";
      line.dataset.latin = item.isLatin === false ? "false" : "true";

      const first = document.createElement("span");
      first.className = "hero-word-first";
      first.textContent = item.first;

      const last = document.createElement("span");
      last.className = "hero-word-last";
      last.textContent = item.last;

      line.appendChild(first);
      line.appendChild(last);
      track.appendChild(line);
      return line;
    });

    if (langLabel) {
      langLabel.textContent = `${languages[0].code} · ${languages[0].lang}`;
    }

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || lines.length < 2) {
      return;
    }

    let currentIndex = 0;
    window.setInterval(() => {
      const prevLine = lines[currentIndex];
      currentIndex = (currentIndex + 1) % lines.length;
      const nextLine = lines[currentIndex];
      const nextMeta = languages[currentIndex];

      prevLine.classList.remove("is-active");
      prevLine.classList.add("is-exit");
      window.setTimeout(() => {
        prevLine.classList.remove("is-exit");
      }, 650);

      nextLine.classList.remove("is-exit");
      // Force layout reflow so entry animation triggers reliably on loop
      void nextLine.offsetWidth;
      nextLine.classList.add("is-active");

      if (langLabel && nextMeta) {
        langLabel.textContent = `${nextMeta.code} · ${nextMeta.lang}`;
      }
    }, 2600);
  }

  /**
   * 02 — WORK THAT CONNECTS (All 12 Real Behance Projects in One Section)
   */
  function projectMatchesFilter(project, filter) {
    if (filter === "All Projects") return true;
    return Array.isArray(project.categories) && project.categories.includes(filter);
  }

  function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;

    container.innerHTML = "";
    data.categories.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-filter";
      button.textContent = category;
      button.setAttribute("aria-pressed", String(activeFilter === category));
      button.addEventListener("click", () => {
        if (activeFilter === category) return;
        activeFilter = category;
        renderCategoryFilters();
        renderUnifiedWork();
      });
      container.appendChild(button);
    });
  }

  function renderUnifiedWork() {
    const stack = document.getElementById("work-projects-stack");
    const countEl = document.getElementById("work-count");
    const emptyEl = document.getElementById("empty-projects-state");
    const emptyText = document.getElementById("empty-projects-text");
    if (!stack) return;

    if (workScrollCleanup) {
      workScrollCleanup();
      workScrollCleanup = null;
    }

    const visible = data.projects.filter((project) => projectMatchesFilter(project, activeFilter));
    stack.innerHTML = "";

    if (countEl) {
      const padded = String(visible.length).padStart(2, "0");
      countEl.textContent = `${padded} ${visible.length === 1 ? "project" : "projects"}`;
    }

    if (visible.length === 0) {
      stack.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      if (emptyText) emptyText.textContent = `No ${activeFilter} projects found yet.`;
      return;
    }

    stack.hidden = false;
    if (emptyEl) emptyEl.hidden = true;

    visible.forEach((project, idx) => {
      const article = document.createElement("article");
      article.className = "wkc";
      article.dataset.tone = project.tone || (idx % 3 === 1 ? "ink" : idx % 3 === 2 ? "stone" : "light");

      const inner = document.createElement("div");
      inner.className = "wkc-in";

      const tx = document.createElement("div");
      tx.className = "wkc-tx";

      const top = document.createElement("div");
      top.className = "wkc-top wkc-stagger wkc-stagger--1";

      const idxSpan = document.createElement("span");
      idxSpan.className = "wkc-top__index";
      idxSpan.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`;

      const catSpan = document.createElement("span");
      catSpan.className = "wkc-top__category";
      catSpan.textContent = project.category;

      top.appendChild(idxSpan);
      top.appendChild(catSpan);

      const main = document.createElement("div");
      main.className = "wkc-main";

      const title = document.createElement("h3");
      title.className = "wkc-stagger wkc-stagger--1";
      title.textContent = project.title;

      const sub = document.createElement("p");
      sub.className = "wkc-sub wkc-stagger wkc-stagger--2";
      sub.textContent = project.subtitle || project.category;

      const desc = document.createElement("p");
      desc.className = "wkc-desc wkc-stagger wkc-stagger--2";
      desc.textContent = project.description;

      const tagsList = document.createElement("ul");
      tagsList.className = "wkc-tags wkc-stagger wkc-stagger--3";
      (project.tags || project.categories || []).forEach((tagText) => {
        const li = document.createElement("li");
        li.textContent = tagText;
        tagsList.appendChild(li);
      });

      main.appendChild(title);
      main.appendChild(sub);
      main.appendChild(desc);
      main.appendChild(tagsList);

      const bot = document.createElement("div");
      bot.className = "wkc-bot wkc-stagger wkc-stagger--4";

      const meta = document.createElement("div");
      meta.className = "wkc-meta";

      const metaBig = document.createElement("b");
      metaBig.textContent = project.metaHighlight || project.category;

      const metaSub = document.createElement("span");
      metaSub.textContent = project.metaSub || "Behance Case Study";

      meta.appendChild(metaBig);
      meta.appendChild(metaSub);

      const cta = document.createElement("a");
      cta.className = "wkc-btn";
      cta.href = project.href;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.setAttribute("aria-label", `View ${project.title} on Behance`);

      const ctaText = document.createElement("span");
      ctaText.textContent = "View on Behance";
      cta.appendChild(ctaText);
      cta.appendChild(createArrowIcon("up-right"));

      bot.appendChild(meta);
      bot.appendChild(cta);

      tx.appendChild(top);
      tx.appendChild(main);
      tx.appendChild(bot);

      const imgWrap = document.createElement("a");
      imgWrap.className = "wkc-img";
      imgWrap.href = project.href;
      imgWrap.target = "_blank";
      imgWrap.rel = "noopener noreferrer";
      imgWrap.tabIndex = -1;
      imgWrap.setAttribute("aria-hidden", "true");

      if (project.cover) {
        const img = document.createElement("img");
        img.src = project.cover;
        img.alt = `${project.title} Behance cover`;
        img.loading = idx < 2 ? "eager" : "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => {
          if (img.parentNode === imgWrap) {
            imgWrap.replaceChild(createNeutralPlaceholder(project), img);
          }
        });
        imgWrap.appendChild(img);
      } else {
        imgWrap.appendChild(createNeutralPlaceholder(project));
      }

      const dim = document.createElement("span");
      dim.className = "wkc-dim";
      dim.setAttribute("aria-hidden", "true");

      inner.appendChild(tx);
      inner.appendChild(imgWrap);
      inner.appendChild(dim);
      article.appendChild(inner);
      stack.appendChild(article);
    });

    workScrollCleanup = initWorkScrollAnimations();
  }

  function initWorkScrollAnimations() {
    const cards = Array.from(document.querySelectorAll("#work-projects-stack .wkc"));
    if (cards.length === 0) return () => {};

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (motionQuery?.matches) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return () => {};
    }

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -10px 0px" },
      );

      cards.forEach((card) => observer.observe(card));
    } else {
      cards.forEach((card) => card.classList.add("is-visible"));
    }

    let rafPending = false;

    function updateStackTransforms() {
      rafPending = false;
      const reduced = motionQuery ? motionQuery.matches : false;

      if (reduced) {
        cards.forEach((card) => {
          const inner = card.querySelector(".wkc-in");
          const dim = card.querySelector(".wkc-dim");
          if (inner) inner.style.transform = "";
          if (dim) dim.style.opacity = "0";
        });
        return;
      }

      const vh = window.innerHeight || 900;
      const stickyTop = parseFloat(window.getComputedStyle(cards[0]).top) || 18;
      const travel = Math.max(1, vh - stickyTop);

      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const nextCard = cards[i + 1];
        const inner = card.querySelector(".wkc-in");
        const dim = card.querySelector(".wkc-dim");
        if (!inner || !dim) continue;

        if (!nextCard) {
          inner.style.transform = "";
          dim.style.opacity = "0";
          continue;
        }

        const nextRect = nextCard.getBoundingClientRect();
        const rawProgress = (vh - nextRect.top) / travel;
        const progress = Math.max(0, Math.min(1, rawProgress));
        const scale = 1 - progress * 0.07;

        inner.style.transform = `scale(${scale.toFixed(4)})`;
        dim.style.opacity = (progress * 0.48).toFixed(3);
      }
    }

    function onScrollOrResize() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateStackTransforms);
      }
    }

    updateStackTransforms();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }

  /**
   * 03 — ABOUT (Cursor-Hover Photo Trail Inspired by Ashish Tewari)
   */
  function renderAbout() {
    const copyContainer = document.getElementById("about-copy");
    if (copyContainer && Array.isArray(data.about?.paragraphs)) {
      copyContainer.innerHTML = "";
      data.about.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        copyContainer.appendChild(p);
      });
    }
  }

  function initAboutCursorTrail() {
    const aboutSection = document.getElementById("about");
    const trailLayer = document.getElementById("about-photo-trail");
    const photos = data.about?.photos || [];
    if (!aboutSection || !trailLayer || photos.length === 0) return;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const canRun = () => !(motionQuery && motionQuery.matches);

    let cleanupCurrent = null;

    function mountTrail() {
      trailLayer.innerHTML = "";

      const pool = photos.map((photo) => {
        const card = document.createElement("div");
        card.className = "about-trail-card";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.style.objectPosition = photo.objectPosition || "50% 35%";

        card.appendChild(img);
        trailLayer.appendChild(card);
        return { el: card, anim: null };
      });

      let spawnCounter = 0;
      let lastX = -9999;
      let lastY = -9999;
      let touchDownX = 0;
      let touchDownY = 0;
      let touchTracking = false;
      const SPAWN_DISTANCE_PX = 100;

      function spawnPhotoAt(localX, localY) {
        const item = pool[spawnCounter % pool.length];
        spawnCounter += 1;

        const el = item.el;
        const w = el.offsetWidth || 180;
        const h = el.offsetHeight || 225;
        const x = localX - w / 2;
        const y = localY - h / 2;
        const angle = (Math.random() * 16 - 8).toFixed(2);

        if (item.anim) {
          item.anim.cancel();
          item.anim = null;
        }

        el.style.zIndex = String(spawnCounter);

        if (typeof el.animate === "function") {
          item.anim = el.animate(
            [
              {
                opacity: 0,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(0.6)`,
                offset: 0,
              },
              {
                opacity: 0.9,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(1)`,
                offset: 0.36,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              },
              {
                opacity: 0.9,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(1)`,
                offset: 0.54,
              },
              {
                opacity: 0,
                transform: `translate3d(${x}px, ${y + 40}px, 0) rotate(${angle}deg) scale(0.85)`,
                offset: 1,
                easing: "cubic-bezier(0.5, 0, 0.75, 0)",
              },
            ],
            {
              duration: 1250,
              fill: "forwards",
            },
          );
        } else {
          el.style.opacity = "0.9";
          el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(1)`;
        }
      }

      function onPointerMove(event) {
        if (event.pointerType === "touch") return;
        const rect = aboutSection.getBoundingClientRect();
        const localX = event.clientX - rect.left;
        const localY = event.clientY - rect.top;

        if (Math.hypot(localX - lastX, localY - lastY) < SPAWN_DISTANCE_PX) {
          return;
        }

        lastX = localX;
        lastY = localY;
        spawnPhotoAt(localX, localY);
      }

      function onPointerDown(event) {
        if (event.pointerType !== "touch") return;
        touchDownX = event.clientX;
        touchDownY = event.clientY;
        touchTracking = true;
      }

      function onPointerUp(event) {
        if (!touchTracking || event.pointerType !== "touch") return;
        touchTracking = false;

        if (Math.hypot(event.clientX - touchDownX, event.clientY - touchDownY) > 14) {
          return;
        }

        const target = event.target;
        if (target && typeof target.closest === "function" && target.closest("a, button")) {
          return;
        }

        const rect = aboutSection.getBoundingClientRect();
        const localX = event.clientX - rect.left;
        const localY = event.clientY - rect.top;
        spawnPhotoAt(localX, localY);
      }

      function onPointerLeave() {
        lastX = -9999;
        lastY = -9999;
        touchTracking = false;
      }

      aboutSection.addEventListener("pointermove", onPointerMove, { passive: true });
      aboutSection.addEventListener("pointerdown", onPointerDown, { passive: true });
      aboutSection.addEventListener("pointerup", onPointerUp, { passive: true });
      aboutSection.addEventListener("pointerleave", onPointerLeave, { passive: true });

      return () => {
        aboutSection.removeEventListener("pointermove", onPointerMove);
        aboutSection.removeEventListener("pointerdown", onPointerDown);
        aboutSection.removeEventListener("pointerup", onPointerUp);
        aboutSection.removeEventListener("pointerleave", onPointerLeave);
        pool.forEach((item) => {
          if (item.anim) item.anim.cancel();
        });
        trailLayer.innerHTML = "";
      };
    }

    function sync() {
      if (cleanupCurrent) {
        cleanupCurrent();
        cleanupCurrent = null;
      }
      if (canRun()) {
        cleanupCurrent = mountTrail();
      }
    }

    sync();
    if (motionQuery) {
      motionQuery.addEventListener("change", sync);
    }
  }

  /**
   * 04 — MY RESUME
   */
  function renderResume() {
    const container = document.getElementById("resume-container");
    const resume = data.resume;
    if (!container || !resume) return;

    container.innerHTML = "";

    const card = document.createElement("aside");
    card.className = "cv-card";

    const topBlock = document.createElement("div");
    const eyebrow = document.createElement("p");
    eyebrow.className = "cv-card__eyebrow";
    eyebrow.textContent = data.identity.professionalTitle;

    const name = document.createElement("h3");
    name.className = "cv-card__name";
    name.textContent = data.identity.name;

    const summary = document.createElement("p");
    summary.className = "cv-card__role";
    summary.textContent = resume.summary;

    topBlock.appendChild(eyebrow);
    topBlock.appendChild(name);
    topBlock.appendChild(summary);

    const actions = document.createElement("div");
    actions.className = "cv-actions";

    const downloadBtn = document.createElement("a");
    downloadBtn.className = "cv-download-btn";
    downloadBtn.href = resume.pdfUrl;
    downloadBtn.download = resume.downloadFilename;

    const dlText = document.createElement("span");
    dlText.textContent = "Download CV";
    downloadBtn.appendChild(dlText);
    downloadBtn.appendChild(createArrowIcon("down"));

    const viewLink = document.createElement("a");
    viewLink.className = "cv-view-link";
    viewLink.href = resume.pdfUrl;
    viewLink.target = "_blank";
    viewLink.rel = "noopener noreferrer";

    const viewText = document.createElement("span");
    viewText.textContent = "View Resume";
    viewLink.appendChild(viewText);
    viewLink.appendChild(createArrowIcon("up-right"));

    actions.appendChild(downloadBtn);
    actions.appendChild(viewLink);

    const meta = document.createElement("p");
    meta.className = "cv-meta";
    meta.textContent = `${resume.meta} · Languages: ${resume.languages}`;

    card.appendChild(topBlock);
    card.appendChild(actions);
    card.appendChild(meta);

    const list = document.createElement("dl");
    list.className = "cv-list";

    const expRow = document.createElement("div");
    expRow.className = "cv-row";
    const expDt = document.createElement("dt");
    expDt.textContent = "Experience";
    const expDd = document.createElement("dd");

    resume.experience.forEach((item) => {
      const entry = document.createElement("div");
      entry.className = "cv-entry";

      const role = document.createElement("b");
      role.textContent = item.role;

      const period = document.createElement("span");
      period.className = "cv-entry__period";
      period.textContent = item.period;

      const loc = document.createElement("span");
      loc.className = "cv-entry__loc";
      loc.textContent = `${item.label} · ${item.location}`;

      const details = document.createElement("p");
      details.textContent = item.details;

      entry.appendChild(role);
      entry.appendChild(period);
      entry.appendChild(loc);
      entry.appendChild(details);
      expDd.appendChild(entry);
    });

    expRow.appendChild(expDt);
    expRow.appendChild(expDd);
    list.appendChild(expRow);

    const eduRow = document.createElement("div");
    eduRow.className = "cv-row";
    const eduDt = document.createElement("dt");
    eduDt.textContent = "Education";
    const eduDd = document.createElement("dd");

    const eduEntry = document.createElement("div");
    eduEntry.className = "cv-entry";

    const degree = document.createElement("b");
    degree.textContent = resume.education.degree;

    const eduPeriod = document.createElement("span");
    eduPeriod.className = "cv-entry__period";
    eduPeriod.textContent = resume.education.period;

    const inst = document.createElement("p");
    inst.textContent = resume.education.institution;

    eduEntry.appendChild(degree);
    eduEntry.appendChild(eduPeriod);
    eduEntry.appendChild(inst);
    eduDd.appendChild(eduEntry);
    eduRow.appendChild(eduDt);
    eduRow.appendChild(eduDd);
    list.appendChild(eduRow);

    const skillsRow = document.createElement("div");
    skillsRow.className = "cv-row";
    const skillsDt = document.createElement("dt");
    skillsDt.textContent = "Skills";
    const skillsDd = document.createElement("dd");
    const skillsChips = document.createElement("ul");
    skillsChips.className = "cv-chips";
    resume.skills.forEach((skill) => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillsChips.appendChild(li);
    });
    skillsDd.appendChild(skillsChips);
    skillsRow.appendChild(skillsDt);
    skillsRow.appendChild(skillsDd);
    list.appendChild(skillsRow);

    const toolsRow = document.createElement("div");
    toolsRow.className = "cv-row";
    const toolsDt = document.createElement("dt");
    toolsDt.textContent = "Design Tools";
    const toolsDd = document.createElement("dd");
    const toolsChips = document.createElement("ul");
    toolsChips.className = "cv-chips";
    resume.tools.forEach((tool) => {
      const li = document.createElement("li");
      li.textContent = tool;
      toolsChips.appendChild(li);
    });
    toolsDd.appendChild(toolsChips);
    toolsRow.appendChild(toolsDt);
    toolsRow.appendChild(toolsDd);
    list.appendChild(toolsRow);

    container.appendChild(card);
    container.appendChild(list);
  }

  initHero();
  renderCategoryFilters();
  renderUnifiedWork();
  renderAbout();
  initAboutCursorTrail();
  renderResume();
})();
