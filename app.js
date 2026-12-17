(function () {
  "use strict";

  const STORAGE_KEYS = {
    SAVED: "lifebridge_saved_v1",
    GOALS: "lifebridge_goals_v1",
    THEME: "lifebridge_theme_v1"
  };

  const CATEGORY_META = {
    course: { label: "Bepul kurs", badgeClass: "badge-course", goalCategory: "Kurs" },
    grant: { label: "Grant / Stipendiya", badgeClass: "badge-grant", goalCategory: "Grant" },
    olympiad: { label: "Tanlov / Olimpiada", badgeClass: "badge-olympiad", goalCategory: "Olimpiada" }
  };

  const PRIORITY_META = {
    high: { label: "Yuqori muhimlik", className: "priority-high" },
    medium: { label: "O‘rta muhimlik", className: "priority-medium" },
    low: { label: "Past muhimlik", className: "priority-low" }
  };

  const STATUS_META = {
    planned: "Rejada",
    "in-progress": "Jarayonda",
    completed: "Bajarildi"
  };

  const data = window.LIFEBRIDGE_DATA || { opportunities: [], defaultGoals: [] };
  const opportunities = Array.isArray(data.opportunities) ? data.opportunities : [];

  const state = {
    section: "home", // home | courses | grants | olympiads | planner
    category: "all", // all | course | grant | olympiad
    field: "all",
    language: "all",
    sort: "featured",
    search: "",
    savedOnly: false,
    goalStatusFilter: "all",
    savedIds: [],
    goals: [],
    activeDetailId: null
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadStorage() {
    try {
      const savedRaw = localStorage.getItem(STORAGE_KEYS.SAVED);
      state.savedIds = savedRaw ? JSON.parse(savedRaw) : [];
      if (!Array.isArray(state.savedIds)) state.savedIds = [];
    } catch (_) {
      state.savedIds = [];
    }

    try {
      const goalsRaw = localStorage.getItem(STORAGE_KEYS.GOALS);
      if (goalsRaw === null) {
        state.goals = JSON.parse(JSON.stringify(data.defaultGoals || []));
        localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(state.goals));
      } else {
        const parsed = JSON.parse(goalsRaw);
        state.goals = Array.isArray(parsed) ? parsed : [];
      }
    } catch (_) {
      state.goals = [];
    }

    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "dark" || savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(state.savedIds));
    } catch (_) {}
  }

  function persistGoals() {
    try {
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(state.goals));
    } catch (_) {}
  }

  function showToast(message) {
    const container = $("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  function formatUzbekDate(isoDate) {
    if (!isoDate) return "Muddatsiz";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    const months = [
      "yanvar", "fevral", "mart", "aprel", "may", "iyun",
      "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"
    ];
    return `${parsed.getDate()}-${months[parsed.getMonth()]} ${parsed.getFullYear()}`;
  }

  function daysUntil(isoDate) {
    if (!isoDate) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(target.getTime())) return null;
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  }

  function getOpportunityById(id) {
    return opportunities.find((item) => item.id === id) || null;
  }

  // =========================================================================
  // Navigation & Sections
  // =========================================================================
  function navigateTo(sectionName, updateHash = true) {
    state.section = sectionName;

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionName);
    });

    // Close mobile nav if open
    $("navLinks").classList.remove("open");
    $("mobileMenuBtn").setAttribute("aria-expanded", "false");

    const heroSection = $("heroSection");
    const catalogSection = $("catalogSection");
    const plannerSection = $("plannerSection");

    if (sectionName === "planner") {
      heroSection.hidden = true;
      catalogSection.hidden = true;
      plannerSection.hidden = false;
      renderPlanner();
    } else {
      plannerSection.hidden = true;
      catalogSection.hidden = false;
      heroSection.hidden = sectionName !== "home";

      if (sectionName === "courses") {
        state.category = "course";
        $("catalogTitle").textContent = "Bepul kurslar";
        $("catalogSubtitle").textContent = "IT, tillar, fan va dizayn bo‘yicha sifatli bepul ta’lim resurslari";
      } else if (sectionName === "grants") {
        state.category = "grant";
        $("catalogTitle").textContent = "Grant va stipendiyalar";
        $("catalogSubtitle").textContent = "Mahalliy va xalqaro universitetlarda bepul o‘qish hamda almashinuv dasturlari";
      } else if (sectionName === "olympiads") {
        state.category = "olympiad";
        $("catalogTitle").textContent = "Tanlov va olimpiadalar";
        $("catalogSubtitle").textContent = "Bilim va loyihalaringizni sinab ko‘rish uchun hakaton va olimpiadalar";
      } else {
        if (state.search.trim() === "") {
          state.category = "all";
        }
        $("catalogTitle").textContent = "Barcha imkoniyatlar katalogi";
        $("catalogSubtitle").textContent = "Sizning rivojlanishingiz uchun saralangan dolzarb dasturlar";
      }

      syncFilterUI();
      renderCatalog();
    }

    if (updateHash) {
      try {
        history.replaceState(null, "", `#${sectionName}`);
      } catch (_) {}
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // Hero Stats & Upcoming Deadlines
  // =========================================================================
  function renderHeroStats() {
    const coursesCount = opportunities.filter((o) => o.category === "course").length;
    const grantsCount = opportunities.filter((o) => o.category === "grant").length;
    const olympiadsCount = opportunities.filter((o) => o.category === "olympiad").length;
    const activeGoalsCount = state.goals.filter((g) => g.status !== "completed").length;

    $("statCoursesCount").textContent = coursesCount;
    $("statGrantsCount").textContent = grantsCount;
    $("statOlympiadsCount").textContent = olympiadsCount;
    $("statGoalsCount").textContent = activeGoalsCount;
    $("navGoalCount").textContent = state.goals.length;
    $("savedBadgeCount").textContent = state.savedIds.length;

    const upcoming = opportunities
      .filter((o) => o.deadlineDate)
      .slice()
      .sort((a, b) => a.deadlineDate.localeCompare(b.deadlineDate))
      .slice(0, 3);

    const listEl = $("upcomingList");
    listEl.innerHTML = upcoming
      .map((item) => {
        const diff = daysUntil(item.deadlineDate);
        const dateBadge = diff !== null && diff >= 0 ? `${diff} kun qoldi` : formatUzbekDate(item.deadlineDate);
        return `
          <li class="upcoming-item" data-open-detail="${escapeHtml(item.id)}" tabindex="0" role="button">
            <span class="upcoming-item-title">${escapeHtml(item.title)}</span>
            <span class="upcoming-item-date">${escapeHtml(dateBadge)}</span>
          </li>
        `;
      })
      .join("");
  }

  // =========================================================================
  // Catalog Filtering & Rendering
  // =========================================================================
  function syncFilterUI() {
    document.querySelectorAll("#categoryTabs .filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === state.category);
    });
    $("fieldFilter").value = state.field;
    $("languageFilter").value = state.language;
    $("sortFilter").value = state.sort;
    $("showSavedOnlyBtn").classList.toggle("active", state.savedOnly);
    $("globalSearchInput").value = state.search;

    const hasActiveFilters =
      state.category !== "all" ||
      state.field !== "all" ||
      state.language !== "all" ||
      state.search.trim() !== "" ||
      state.savedOnly;
    $("resetFiltersBtn").hidden = !hasActiveFilters;
  }

  function getFilteredOpportunities() {
    const query = state.search.trim().toLowerCase();

    const filtered = opportunities.filter((item) => {
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.field !== "all" && item.field !== state.field) return false;
      if (state.language !== "all" && item.language !== state.language) return false;
      if (state.savedOnly && !state.savedIds.includes(item.id)) return false;

      if (query) {
        const haystack = [
          item.title,
          item.organizer,
          item.field,
          item.description,
          item.format,
          ...(item.tags || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "deadline") {
        if (!a.deadlineDate && !b.deadlineDate) return 0;
        if (!a.deadlineDate) return 1;
        if (!b.deadlineDate) return -1;
        return a.deadlineDate.localeCompare(b.deadlineDate);
      }
      if (state.sort === "title") {
        return a.title.localeCompare(b.title);
      }
      // featured
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });

    return filtered;
  }

  function renderCatalog() {
    const list = getFilteredOpportunities();
    const grid = $("opportunitiesGrid");
    const emptyState = $("catalogEmptyState");
    const meta = $("resultsMeta");

    $("savedBadgeCount").textContent = state.savedIds.length;

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      meta.textContent = "0 ta imkoniyat topildi";
      return;
    }

    emptyState.hidden = true;
    meta.textContent = `${list.length} ta imkoniyat ko‘rsatilmoqda`;

    grid.innerHTML = list
      .map((item) => {
        const cat = CATEGORY_META[item.category] || { label: item.category, badgeClass: "badge-neutral" };
        const isSaved = state.savedIds.includes(item.id);
        const diff = daysUntil(item.deadlineDate);
        const isUrgent = diff !== null && diff >= 0 && diff <= 45;
        const deadlineLabel = item.deadlineDate ? `Muddat: ${formatUzbekDate(item.deadlineDate)}` : item.deadline;

        const tagsHtml = (item.tags || [])
          .slice(0, 3)
          .map((t) => `<span class="opp-tag">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="opp-card">
            <div class="opp-card-top">
              <div class="badges-wrap">
                <span class="badge ${cat.badgeClass}">${escapeHtml(cat.label)}</span>
                <span class="badge badge-neutral">${escapeHtml(item.language)}</span>
              </div>
              <button
                class="bookmark-btn ${isSaved ? "saved" : ""}"
                data-toggle-save="${escapeHtml(item.id)}"
                type="button"
                title="${isSaved ? "Saqlanganlardan olib tashlash" : "Saqlash"}"
                aria-label="Saqlash"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>

            <div>
              <h3>${escapeHtml(item.title)}</h3>
              <div class="opp-organizer">${escapeHtml(item.organizer)}</div>
            </div>

            <p class="opp-desc">${escapeHtml(item.description)}</p>

            <div class="opp-tags">${tagsHtml}</div>

            <div class="opp-card-footer">
              <span class="opp-deadline ${isUrgent ? "urgent" : ""}">${escapeHtml(deadlineLabel)}</span>
              <div class="opp-card-actions">
                <button class="btn btn-ghost btn-sm" data-to-goal="${escapeHtml(item.id)}" type="button" title="Maqsadlar ro‘yxatiga qo‘shish">+ Maqsad</button>
                <button class="btn btn-outline btn-sm" data-open-detail="${escapeHtml(item.id)}" type="button">Batafsil</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetCatalogFilters() {
    state.category = "all";
    state.field = "all";
    state.language = "all";
    state.sort = "featured";
    state.search = "";
    state.savedOnly = false;
    if (state.section !== "home") {
      state.section = "home";
      document.querySelectorAll(".nav-link").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.section === "home");
      });
      $("heroSection").hidden = false;
      $("catalogTitle").textContent = "Barcha imkoniyatlar katalogi";
      $("catalogSubtitle").textContent = "Sizning rivojlanishingiz uchun saralangan dolzarb dasturlar";
    }
    syncFilterUI();
    renderCatalog();
  }

  // =========================================================================
  // Bookmarking & Detail Modal
  // =========================================================================
  function toggleBookmark(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx === -1) {
      state.savedIds.push(id);
      showToast("Imkoniyat saqlanganlarga qo‘shildi");
    } else {
      state.savedIds.splice(idx, 1);
      showToast("Saqlanganlardan olib tashlandi");
    }
    persistSaved();
    renderHeroStats();
    if (!($("catalogSection").hidden)) {
      renderCatalog();
    }
    if (!($("plannerSection").hidden)) {
      renderPlanner();
    }
    if (state.activeDetailId === id && !$("detailModal").hidden) {
      updateDetailBookmarkBtn(id);
    }
  }

  function updateDetailBookmarkBtn(id) {
    const isSaved = state.savedIds.includes(id);
    const btn = $("detailBookmarkBtn");
    btn.textContent = isSaved ? "✓ Saqlangan" : "Saqlash";
    btn.classList.toggle("active", isSaved);
  }

  function openDetailModal(id) {
    const item = getOpportunityById(id);
    if (!item) return;

    state.activeDetailId = id;
    const cat = CATEGORY_META[item.category] || { label: item.category, badgeClass: "badge-neutral" };

    $("detailModalBadges").innerHTML = `
      <span class="badge ${cat.badgeClass}">${escapeHtml(cat.label)}</span>
      <span class="badge badge-neutral">${escapeHtml(item.field)}</span>
      <span class="badge badge-neutral">${escapeHtml(item.language)}</span>
    `;
    $("detailModalTitle").textContent = item.title;
    $("detailModalOrganizer").textContent = item.organizer;
    $("detailModalDesc").textContent = item.description;

    const deadlineDisplay = item.deadlineDate
      ? `${formatUzbekDate(item.deadlineDate)}`
      : item.deadline;

    $("detailModalMeta").innerHTML = `
      <div class="detail-meta-item"><span>Format</span><strong>${escapeHtml(item.format)}</strong></div>
      <div class="detail-meta-item"><span>Kimlar uchun</span><strong>${escapeHtml(item.level)}</strong></div>
      <div class="detail-meta-item"><span>Oxirgi muddat</span><strong>${escapeHtml(deadlineDisplay)}</strong></div>
      <div class="detail-meta-item"><span>Til</span><strong>${escapeHtml(item.language)}</strong></div>
    `;

    $("detailModalBenefits").innerHTML = (item.benefits || [])
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");
    $("detailModalRequirements").innerHTML = (item.requirements || [])
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");

    $("detailOfficialLink").href = item.url || "#";
    updateDetailBookmarkBtn(id);

    $("detailModal").hidden = false;
  }

  function closeModal(modalId) {
    $(modalId).hidden = true;
    if (modalId === "detailModal") {
      state.activeDetailId = null;
    }
  }

  // =========================================================================
  // Goals & Planner
  // =========================================================================
  function openGoalModal(options = {}) {
    const { editGoalId = null, fromOpportunityId = null } = options;
    const form = $("goalForm");
    form.reset();

    if (editGoalId) {
      const goal = state.goals.find((g) => g.id === editGoalId);
      if (!goal) return;
      $("goalModalTitle").textContent = "Maqsadni tahrirlash";
      $("goalIdInput").value = goal.id;
      $("goalTitleInput").value = goal.title;
      $("goalCategoryInput").value = goal.category || "Shaxsiy";
      $("goalPriorityInput").value = goal.priority || "medium";
      $("goalDeadlineInput").value = goal.deadline || "";
      $("goalStatusInput").value = goal.status || "planned";
      $("goalNotesInput").value = goal.notes || "";
      $("goalStepsInput").value = (goal.steps || []).map((s) => s.text).join("\n");
    } else if (fromOpportunityId) {
      const opp = getOpportunityById(fromOpportunityId);
      if (!opp) return;
      const catMeta = CATEGORY_META[opp.category];
      $("goalModalTitle").textContent = "Imkoniyatdan maqsad yaratish";
      $("goalIdInput").value = "";
      $("goalTitleInput").value = opp.title;
      $("goalCategoryInput").value = catMeta ? catMeta.goalCategory : "Shaxsiy";
      $("goalPriorityInput").value = "high";
      $("goalDeadlineInput").value = opp.deadlineDate || "";
      $("goalStatusInput").value = "planned";
      $("goalNotesInput").value = `${opp.organizer} — ${opp.format}.`;
      $("goalStepsInput").value = (opp.suggestedSteps || []).join("\n");
    } else {
      $("goalModalTitle").textContent = "Yangi maqsad qo‘shish";
      $("goalIdInput").value = "";
      $("goalStatusInput").value = "planned";
      $("goalPriorityInput").value = "medium";
    }

    $("goalModal").hidden = false;
    $("goalTitleInput").focus();
  }

  function saveGoalFromForm(event) {
    event.preventDefault();

    const id = $("goalIdInput").value.trim();
    const title = $("goalTitleInput").value.trim();
    if (!title) return;

    const category = $("goalCategoryInput").value;
    const priority = $("goalPriorityInput").value;
    const deadline = $("goalDeadlineInput").value;
    const status = $("goalStatusInput").value;
    const notes = $("goalNotesInput").value.trim();
    const rawSteps = $("goalStepsInput").value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (id) {
      const existing = state.goals.find((g) => g.id === id);
      if (existing) {
        const oldDoneMap = new Map((existing.steps || []).map((s) => [s.text, Boolean(s.done)]));
        existing.title = title;
        existing.category = category;
        existing.priority = priority;
        existing.deadline = deadline;
        existing.status = status;
        existing.notes = notes;
        existing.steps = rawSteps.map((text) => ({
          text,
          done: oldDoneMap.get(text) || false
        }));
      }
      showToast("Maqsad yangilandi");
    } else {
      const newGoal = {
        id: "goal-" + Date.now(),
        title,
        category,
        priority,
        deadline,
        status,
        notes,
        steps: rawSteps.map((text) => ({ text, done: status === "completed" }))
      };
      state.goals.unshift(newGoal);
      showToast("Yangi maqsad saqlandi!");
    }

    persistGoals();
    closeModal("goalModal");
    renderHeroStats();
    if (!$("plannerSection").hidden) {
      renderPlanner();
    }
  }

  function toggleGoalStep(goalId, stepIndex) {
    const goal = state.goals.find((g) => g.id === goalId);
    if (!goal || !goal.steps || !goal.steps[stepIndex]) return;

    goal.steps[stepIndex].done = !goal.steps[stepIndex].done;

    const total = goal.steps.length;
    const doneCount = goal.steps.filter((s) => s.done).length;
    if (total > 0) {
      if (doneCount === total) {
        goal.status = "completed";
      } else if (doneCount > 0 && goal.status === "planned") {
        goal.status = "in-progress";
      } else if (doneCount < total && goal.status === "completed") {
        goal.status = "in-progress";
      }
    }

    persistGoals();
    renderHeroStats();
    renderPlanner();
  }

  function changeGoalStatus(goalId, newStatus) {
    const goal = state.goals.find((g) => g.id === goalId);
    if (!goal) return;
    goal.status = newStatus;
    if (newStatus === "completed" && Array.isArray(goal.steps)) {
      goal.steps.forEach((s) => {
        s.done = true;
      });
    }
    persistGoals();
    renderHeroStats();
    renderPlanner();
    showToast(`Holat o‘zgartirildi: ${STATUS_META[newStatus] || newStatus}`);
  }

  function deleteGoal(goalId) {
    state.goals = state.goals.filter((g) => g.id !== goalId);
    persistGoals();
    renderHeroStats();
    renderPlanner();
    showToast("Maqsad o‘chirildi");
  }

  function renderPlanner() {
    const total = state.goals.length;
    const inProgress = state.goals.filter((g) => g.status === "in-progress").length;
    const completed = state.goals.filter((g) => g.status === "completed").length;

    $("plannerTotalCount").textContent = total;
    $("plannerInProgressCount").textContent = inProgress;
    $("plannerDoneCount").textContent = completed;
    $("plannerSavedCount").textContent = state.savedIds.length;
    $("sidebarSavedCount").textContent = state.savedIds.length;

    document.querySelectorAll("#goalStatusTabs .filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.goalStatus === state.goalStatusFilter);
    });

    const filteredGoals = state.goals.filter((g) => {
      if (state.goalStatusFilter === "all") return true;
      return g.status === state.goalStatusFilter;
    });

    const listEl = $("goalsList");
    const emptyEl = $("goalsEmptyState");

    if (filteredGoals.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      listEl.innerHTML = filteredGoals
        .map((goal) => {
          const priority = PRIORITY_META[goal.priority] || PRIORITY_META.medium;
          const steps = Array.isArray(goal.steps) ? goal.steps : [];
          const doneSteps = steps.filter((s) => s.done).length;
          const progress =
            steps.length > 0
              ? Math.round((doneSteps / steps.length) * 100)
              : goal.status === "completed"
                ? 100
                : goal.status === "in-progress"
                  ? 50
                  : 0;

          const stepsHtml = steps.length
            ? `<ul class="goal-steps">
                ${steps
                  .map(
                    (step, idx) => `
                  <li class="goal-step-item ${step.done ? "done" : ""}">
                    <input type="checkbox" ${step.done ? "checked" : ""} data-toggle-step="${escapeHtml(goal.id)}" data-step-index="${idx}" />
                    <span>${escapeHtml(step.text)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>`
            : "";

          const deadlineText = goal.deadline
            ? `Muddat: ${formatUzbekDate(goal.deadline)}`
            : "Muddat belgilanmagan";

          return `
            <article class="goal-card ${goal.status === "completed" ? "completed" : ""}">
              <div class="goal-card-header">
                <div class="goal-title-row">
                  <h3>${escapeHtml(goal.title)}</h3>
                  <div class="goal-meta-badges">
                    <span class="badge badge-course">${escapeHtml(goal.category || "Shaxsiy")}</span>
                    <span class="badge ${priority.className}">${escapeHtml(priority.label)}</span>
                    <span class="badge badge-neutral">${escapeHtml(deadlineText)}</span>
                  </div>
                </div>

                <select class="select-control" data-goal-status-select="${escapeHtml(goal.id)}" aria-label="Maqsad holati">
                  <option value="planned" ${goal.status === "planned" ? "selected" : ""}>Rejada</option>
                  <option value="in-progress" ${goal.status === "in-progress" ? "selected" : ""}>Jarayonda</option>
                  <option value="completed" ${goal.status === "completed" ? "selected" : ""}>Bajarildi</option>
                </select>
              </div>

              ${goal.notes ? `<p class="goal-notes">${escapeHtml(goal.notes)}</p>` : ""}

              <div class="progress-row">
                <div class="progress-track">
                  <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <span class="progress-text">${progress}%</span>
              </div>

              ${stepsHtml}

              <div class="goal-card-footer">
                <span class="opp-deadline">${steps.length ? `${doneSteps}/${steps.length} vazifa bajarildi` : STATUS_META[goal.status] || ""}</span>
                <div class="goal-card-actions">
                  <button class="btn btn-outline btn-sm" data-edit-goal="${escapeHtml(goal.id)}" type="button">Tahrirlash</button>
                  <button class="btn btn-danger-ghost btn-sm" data-delete-goal="${escapeHtml(goal.id)}" type="button">O‘chirish</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Sidebar saved opportunities
    const savedContainer = $("savedMiniList");
    const savedItems = state.savedIds.map(getOpportunityById).filter(Boolean);
    if (savedItems.length === 0) {
      savedContainer.innerHTML = `<p class="sidebar-hint">Hali hech qanday imkoniyat saqlanmagan. Katalogdan “Saqlash” belgisini bosing.</p>`;
    } else {
      savedContainer.innerHTML = savedItems
        .map((item) => {
          const cat = CATEGORY_META[item.category] || { label: item.category };
          return `
            <div class="saved-mini-item">
              <h4>${escapeHtml(item.title)}</h4>
              <div class="saved-mini-meta">${escapeHtml(cat.label)} • ${escapeHtml(item.deadlineDate ? formatUzbekDate(item.deadlineDate) : item.deadline)}</div>
              <div class="saved-mini-actions">
                <button class="btn btn-primary btn-sm" data-to-goal="${escapeHtml(item.id)}" type="button">+ Maqsadga</button>
                <button class="btn btn-outline btn-sm" data-open-detail="${escapeHtml(item.id)}" type="button">Ko‘rish</button>
                <button class="btn btn-ghost btn-sm" data-toggle-save="${escapeHtml(item.id)}" type="button">Olib tashlash</button>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  // =========================================================================
  // Export / Import Backup
  // =========================================================================
  function exportPlannerData() {
    const payload = {
      app: "LifeBridge",
      exportedAt: new Date().toISOString(),
      savedIds: state.savedIds,
      goals: state.goals
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "lifebridge-rejam.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Ma’lumotlar faylga yuklab olindi");
  }

  function importPlannerData(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== "object") throw new Error("Noto‘g‘ri format");

        if (Array.isArray(parsed.savedIds)) {
          state.savedIds = parsed.savedIds.filter((id) => typeof id === "string");
          persistSaved();
        }
        if (Array.isArray(parsed.goals)) {
          state.goals = parsed.goals.filter((g) => g && typeof g.title === "string");
          persistGoals();
        }
        renderHeroStats();
        renderPlanner();
        showToast("Zaxira ma’lumotlari muvaffaqiyatli tiklandi!");
      } catch (_) {
        showToast("Xatolik: JSON fayl formati noto‘g‘ri");
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  function bindEvents() {
    // Navbar links & footer links
    document.querySelectorAll("[data-section]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(btn.dataset.section);
      });
    });

    // Brand click
    document.querySelector("[data-nav='home']").addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home");
    });

    // Stat cards & upcoming jump
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.jump));
    });

    // Mobile menu toggle
    $("mobileMenuBtn").addEventListener("click", () => {
      const nav = $("navLinks");
      const open = nav.classList.toggle("open");
      $("mobileMenuBtn").setAttribute("aria-expanded", String(open));
    });

    // Theme toggle
    $("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, next);
      } catch (_) {}
    });

    // Search
    const runSearch = () => {
      state.search = $("globalSearchInput").value;
      if (state.section === "planner") {
        navigateTo("home");
      } else {
        syncFilterUI();
        renderCatalog();
        $("catalogSection").scrollIntoView({ behavior: "smooth" });
      }
    };

    $("globalSearchBtn").addEventListener("click", runSearch);
    $("globalSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") runSearch();
    });
    $("globalSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      syncFilterUI();
      renderCatalog();
    });

    // Quick search chips
    document.querySelectorAll(".quick-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.search = chip.dataset.query || "";
        state.category = "all";
        syncFilterUI();
        renderCatalog();
        $("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Catalog filter tabs
    document.querySelectorAll("#categoryTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.category = tab.dataset.category;
        syncFilterUI();
        renderCatalog();
      });
    });

    $("fieldFilter").addEventListener("change", (e) => {
      state.field = e.target.value;
      syncFilterUI();
      renderCatalog();
    });

    $("languageFilter").addEventListener("change", (e) => {
      state.language = e.target.value;
      syncFilterUI();
      renderCatalog();
    });

    $("sortFilter").addEventListener("change", (e) => {
      state.sort = e.target.value;
      syncFilterUI();
      renderCatalog();
    });

    $("showSavedOnlyBtn").addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      syncFilterUI();
      renderCatalog();
    });

    $("resetFiltersBtn").addEventListener("click", resetCatalogFilters);
    $("emptyResetBtn").addEventListener("click", resetCatalogFilters);

    // Quick goal buttons
    $("quickAddGoalBtn").addEventListener("click", () => openGoalModal());
    $("addGoalBtn").addEventListener("click", () => openGoalModal());
    $("emptyAddGoalBtn").addEventListener("click", () => openGoalModal());

    // Goal status filter tabs
    document.querySelectorAll("#goalStatusTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.goalStatusFilter = tab.dataset.goalStatus;
        renderPlanner();
      });
    });

    // Goal form submit
    $("goalForm").addEventListener("submit", saveGoalFromForm);

    // Export / Import
    $("exportDataBtn").addEventListener("click", exportPlannerData);
    $("importDataInput").addEventListener("change", importPlannerData);

    // Detail modal buttons
    $("detailBookmarkBtn").addEventListener("click", () => {
      if (state.activeDetailId) toggleBookmark(state.activeDetailId);
    });

    $("detailToGoalBtn").addEventListener("click", () => {
      const id = state.activeDetailId;
      closeModal("detailModal");
      if (id) openGoalModal({ fromOpportunityId: id });
    });

    // Modal close buttons & backdrop clicks
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("detailModal").hidden) closeModal("detailModal");
        if (!$("goalModal").hidden) closeModal("goalModal");
      }
    });

    // Delegated clicks for cards, upcoming items, and planner items
    document.addEventListener("click", (e) => {
      const saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        toggleBookmark(saveBtn.dataset.toggleSave);
        return;
      }

      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        openDetailModal(detailBtn.dataset.openDetail);
        return;
      }

      const toGoalBtn = e.target.closest("[data-to-goal]");
      if (toGoalBtn) {
        openGoalModal({ fromOpportunityId: toGoalBtn.dataset.toGoal });
        return;
      }

      const editGoalBtn = e.target.closest("[data-edit-goal]");
      if (editGoalBtn) {
        openGoalModal({ editGoalId: editGoalBtn.dataset.editGoal });
        return;
      }

      const deleteGoalBtn = e.target.closest("[data-delete-goal]");
      if (deleteGoalBtn) {
        deleteGoal(deleteGoalBtn.dataset.deleteGoal);
      }
    });

    document.addEventListener("change", (e) => {
      const stepCheckbox = e.target.closest("[data-toggle-step]");
      if (stepCheckbox) {
        toggleGoalStep(
          stepCheckbox.dataset.toggleStep,
          Number(stepCheckbox.dataset.stepIndex)
        );
        return;
      }

      const statusSelect = e.target.closest("[data-goal-status-select]");
      if (statusSelect) {
        changeGoalStatus(statusSelect.dataset.goalStatusSelect, statusSelect.value);
      }
    });
  }

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    loadStorage();
    bindEvents();
    renderHeroStats();

    const yearEl = $("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const hash = (window.location.hash || "").replace("#", "");
    const validSections = ["home", "courses", "grants", "olympiads", "planner"];
    if (validSections.includes(hash)) {
      navigateTo(hash, false);
    } else {
      syncFilterUI();
      renderCatalog();
    }
  }

  init();
})();
