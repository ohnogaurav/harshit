/**
 * CBSE Class 12 Boards 2026-27 Study Roadmap - Application Controller
 * Handles Navigation Tabs, Priority Filters, Phase Jumpers, Search & Subject-Isolated Study Links Modal
 */

document.addEventListener("DOMContentLoaded", () => {
  // UI Element References
  const mainNavTabs = document.querySelectorAll(".nav-tab");
  const tabPages = document.querySelectorAll(".tab-page");
  
  const searchInput = document.getElementById("searchInput");
  const weekSelect = document.getElementById("weekSelect");
  const prioritySelect = document.getElementById("prioritySelect");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const toggleAccordionsBtn = document.getElementById("toggleAccordionsBtn");
  const phaseJumpBtns = document.querySelectorAll(".phase-jump-btn");

  const weeklyContainer = document.getElementById("weeklyPlanContainer");
  const mathContainer = document.getElementById("mathChaptersContainer");
  const physicsContainer = document.getElementById("physicsChaptersContainer");
  const chemContainer = document.getElementById("chemistryChaptersContainer");

  // Dynamic Links & Notes Modal References
  const notepadModal = document.getElementById("notepadModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalItemTitle = document.getElementById("modalItemTitle");
  const modalItemSub = document.getElementById("modalItemSub");
  const dynamicLinksContainer = document.getElementById("dynamicLinksContainer");
  const linkCountTag = document.getElementById("linkCountTag");
  const notepadTextarea = document.getElementById("notepadTextarea");
  const saveNotepadBtn = document.getElementById("saveNotepadBtn");
  const saveStatusMsg = document.getElementById("saveStatusMsg");

  // Application State
  let currentActiveTab = "dashboard-section";
  let currentSubjectFilter = "all";
  let currentWeekFilter = "all";
  let currentPriorityFilter = "all";
  let currentPhaseFilter = "all";
  let currentSearchQuery = "";
  let areAllAccordionsExpanded = false;
  
  let activeNotepadItemId = "";
  let activeItemLinks = [];

  // Initialize Application
  initApp();

  function initApp() {
    populateWeekSelectOptions();
    renderWeeklyRoadmap();
    renderSubjectChapters("Mathematics", mathContainer);
    renderSubjectChapters("Physics", physicsContainer);
    renderSubjectChapters("Chemistry", chemContainer);
    setupEventListeners();
  }

  // Populate Week Dropdown Filter
  function populateWeekSelectOptions() {
    if (!ROADMAP_DATA || !ROADMAP_DATA.weeks) return;
    
    weekSelect.innerHTML = `<option value="all">All Weeks (Aug - Feb)</option>`;
    
    ROADMAP_DATA.weeks.forEach(week => {
      const option = document.createElement("option");
      option.value = week.weekNumber;
      option.textContent = `Week ${week.weekNumber} (${week.dateRange})`;
      weekSelect.appendChild(option);
    });
  }

  // Event Listeners Setup
  function setupEventListeners() {
    // 1. Tab Navigation
    mainNavTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const targetSectionId = tab.getAttribute("data-target");
        switchTab(targetSectionId);
      });
    });

    // 2. Week Select Filter
    weekSelect.addEventListener("change", (e) => {
      currentWeekFilter = e.target.value;
      applyFiltersAndSearch();
    });

    // 3. Priority Select Filter
    prioritySelect.addEventListener("change", (e) => {
      currentPriorityFilter = e.target.value;
      applyFiltersAndSearch();
    });

    // 4. Subject Filter Buttons
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentSubjectFilter = btn.getAttribute("data-subject");
        applyFiltersAndSearch();
      });
    });

    // 5. Search Input Filter
    searchInput.addEventListener("input", (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      applyFiltersAndSearch();
    });

    // 6. Expand/Collapse Accordion Toggle
    toggleAccordionsBtn.addEventListener("click", () => {
      areAllAccordionsExpanded = !areAllAccordionsExpanded;
      toggleAllAccordions(areAllAccordionsExpanded);
      toggleAccordionsBtn.innerHTML = areAllAccordionsExpanded
        ? `<span class="btn-icon">↕️</span> Collapse All`
        : `<span class="btn-icon">↕️</span> Expand All`;
    });

    // 7. Phase Filter Buttons
    phaseJumpBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        phaseJumpBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentPhaseFilter = btn.getAttribute("data-phase");
        applyFiltersAndSearch();
      });
    });

    // 8. Modal Event Listeners
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", hideNotepadModal);
    }
    if (notepadModal) {
      notepadModal.addEventListener("click", (e) => {
        if (e.target === notepadModal) hideNotepadModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && notepadModal && notepadModal.classList.contains("active")) {
        hideNotepadModal();
      }
    });

    // Save Notes Listener
    if (saveNotepadBtn) {
      saveNotepadBtn.addEventListener("click", () => saveCustomNotepad(true));
    }

    if (notepadTextarea) {
      notepadTextarea.addEventListener("input", () => {
        saveCustomNotepad(false);
      });
    }

    // Delegated listener for "View Links" buttons
    document.addEventListener("click", (e) => {
      const linksBtn = e.target.closest(".view-links-btn");
      if (linksBtn) {
        e.stopPropagation();
        const itemId = linksBtn.getAttribute("data-item-id") || "";
        const title = linksBtn.getAttribute("data-title") || "Study Links & Notes";
        const sub = linksBtn.getAttribute("data-sub") || "View & Save Links";
        const subject = linksBtn.getAttribute("data-subject") || "Mathematics";

        openNotepadModal(itemId, title, sub, subject);
      }
    });
  }

  // Open Subject-Isolated Links & Notes Modal
  function openNotepadModal(itemId, title, sub, subjectName) {
    if (!notepadModal) return;

    activeNotepadItemId = itemId;
    modalItemTitle.textContent = title;
    modalItemSub.textContent = sub;

    // 1. Load Links configured in Backend/Dataset for this specific item ID & subject
    activeItemLinks = loadBackendLinksForItem(itemId, subjectName, title);
    renderDynamicLinksList();

    // 2. Load Custom Notes text saved strictly for this subject/item ID from LocalStorage
    const savedNotes = localStorage.getItem(`cbse_notepad_${itemId}`);
    if (savedNotes !== null) {
      notepadTextarea.value = savedNotes;
    } else {
      const initialData = getInitialNotepadData(itemId, subjectName, title);
      notepadTextarea.value = initialData.customNotes || "";
    }

    notepadModal.classList.add("active");
  }

  function hideNotepadModal() {
    if (notepadModal) notepadModal.classList.remove("active");
  }

  // Render Dynamic Links List (Backend Links)
  function renderDynamicLinksList() {
    if (!dynamicLinksContainer) return;

    if (linkCountTag) {
      linkCountTag.textContent = activeItemLinks.length;
    }

    if (!activeItemLinks || activeItemLinks.length === 0) {
      dynamicLinksContainer.innerHTML = `
        <div class="empty-links-state">
          <span class="empty-icon">🔗</span>
          <p>No study links attached to this topic yet.</p>
          <span class="empty-sub">Links added in backend dataset will appear here.</span>
        </div>
      `;
      return;
    }

    dynamicLinksContainer.innerHTML = activeItemLinks.map((item) => {
      const hasUrl = item.url && item.url.trim() !== "";
      return `
        <div class="dynamic-link-card">
          <div class="link-card-info">
            <span class="link-card-icon">🔗</span>
            <div class="link-text-wrap">
              <span class="link-card-label">${escapeHtml(item.label || 'Study Link')}</span>
              ${hasUrl ? `<span class="link-card-url">${escapeHtml(item.url)}</span>` : ''}
            </div>
          </div>
          <div class="link-card-actions">
            ${hasUrl 
              ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="open-link-btn">Open Link ↗</a>` 
              : `<span class="empty-link-pill">Link Pending</span>`
            }
          </div>
        </div>
      `;
    }).join('');
  }

  // Load links from ROADMAP_DATA (Backend Dataset) strictly isolated by subject/item
  function loadBackendLinksForItem(itemId, subjectName, title) {
    if (!ROADMAP_DATA || !ROADMAP_DATA.chapters) return [];

    // 1. Match Chapter by ID or Title (search requested subject first, then all subjects)
    const subjectsToSearch = [subjectName, "Mathematics", "Physics", "Chemistry"];
    for (const subj of subjectsToSearch) {
      if (subj && ROADMAP_DATA.chapters[subj]) {
        const foundCh = ROADMAP_DATA.chapters[subj].find(ch => 
          ch.id === itemId || 
          ch.name === title || 
          title.includes(ch.name) || 
          ch.name.includes(title)
        );
        if (foundCh) {
          if (Array.isArray(foundCh.links) && foundCh.links.length > 0) return foundCh.links;
          if (foundCh.notepad) {
            const extracted = extractLinksFromNotepadObj(foundCh.notepad);
            if (extracted.length > 0) return extracted;
          }
        }
      }
    }

    // 2. Check weeks in dataset
    if (ROADMAP_DATA.weeks) {
      const foundW = ROADMAP_DATA.weeks.find(w => `week-${w.weekNumber}` === itemId || w.title === title);
      if (foundW) {
        if (Array.isArray(foundW.links) && foundW.links.length > 0) return foundW.links;
        if (foundW.notepad) {
          const extracted = extractLinksFromNotepadObj(foundW.notepad);
          if (extracted.length > 0) return extracted;
        }
      }
    }

    return [];
  }

  // Helper to extract valid non-empty links array from object
  function extractLinksFromNotepadObj(notepadObj) {
    if (!notepadObj) return [];
    if (Array.isArray(notepadObj.links)) {
      return notepadObj.links.filter(item => item && item.url && item.url.trim() !== "");
    }

    const list = [];
    ["videos", "notes", "practice"].forEach(cat => {
      if (Array.isArray(notepadObj[cat])) {
        notepadObj[cat].forEach(item => {
          if (item && item.url && item.url.trim() !== "") {
            list.push({ label: item.label, url: item.url.trim() });
          }
        });
      }
    });
    return list;
  }

  // Retrieve initial notes text structure from ROADMAP_DATA
  function getInitialNotepadData(itemId, subjectName, title) {
    if (ROADMAP_DATA && ROADMAP_DATA.chapters && ROADMAP_DATA.chapters[subjectName]) {
      const foundCh = ROADMAP_DATA.chapters[subjectName].find(ch => ch.id === itemId || ch.name === title);
      if (foundCh && foundCh.notepad) return foundCh.notepad;
    }

    if (ROADMAP_DATA && ROADMAP_DATA.weeks) {
      const foundW = ROADMAP_DATA.weeks.find(w => `week-${w.weekNumber}` === itemId || w.title === title);
      if (foundW && foundW.notepad) return foundW.notepad;
    }

    return ROADMAP_DATA.createNotepad ? ROADMAP_DATA.createNotepad(title) : {
      customNotes: `📌 [NOTES - ${title.toUpperCase()}]\nWrite your formulas, key concepts, or reminders here...`
    };
  }

  // Save Custom Notepad Content to LocalStorage strictly isolated by activeNotepadItemId
  function saveCustomNotepad(showStatusText = true) {
    if (!activeNotepadItemId) return;
    const content = notepadTextarea ? notepadTextarea.value : "";
    localStorage.setItem(`cbse_notepad_${activeNotepadItemId}`, content);

    if (showStatusText && saveStatusMsg) {
      saveStatusMsg.classList.add("show");
      setTimeout(() => saveStatusMsg.classList.remove("show"), 2000);
    }
  }

  // Helper function to prevent XSS in rendered HTML
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Tab Switcher
  function switchTab(targetSectionId) {
    currentActiveTab = targetSectionId;

    mainNavTabs.forEach(t => {
      t.classList.toggle("active", t.getAttribute("data-target") === targetSectionId);
    });

    tabPages.forEach(page => {
      page.classList.toggle("active-page", page.id === targetSectionId);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Filter & Search Master Function
  function applyFiltersAndSearch() {
    renderWeeklyRoadmap();
    renderSubjectChapters("Mathematics", mathContainer);
    renderSubjectChapters("Physics", physicsContainer);
    renderSubjectChapters("Chemistry", chemContainer);
  }

  // ----------------------------------------------------
  // RENDER FUNCTION: WEEKLY ROADMAP SECTION
  // ----------------------------------------------------
  function renderWeeklyRoadmap() {
    weeklyContainer.innerHTML = "";

    if (!ROADMAP_DATA || !ROADMAP_DATA.weeks) return;

    let filteredWeeks = ROADMAP_DATA.weeks;

    if (currentWeekFilter !== "all") {
      filteredWeeks = filteredWeeks.filter(w => w.weekNumber == currentWeekFilter);
    }

    if (currentPhaseFilter !== "all") {
      filteredWeeks = filteredWeeks.filter(w => w.phaseId == currentPhaseFilter);
    }

    let renderedCount = 0;

    filteredWeeks.forEach(week => {
      let matchingDailyPlans = week.dailyPlan.filter(day => {
        const matchesSubject = (currentSubjectFilter === "all") ||
          (day.subject.toLowerCase() === currentSubjectFilter.toLowerCase()) ||
          (day.subject === "All Subjects");

        const matchesSearch = !currentSearchQuery ||
          day.chapter.toLowerCase().includes(currentSearchQuery) ||
          day.topicsToCover.toLowerCase().includes(currentSearchQuery) ||
          day.subject.toLowerCase().includes(currentSearchQuery);

        return matchesSubject && matchesSearch;
      });

      if (matchingDailyPlans.length === 0) return;

      renderedCount++;

      const isCollapsed = !areAllAccordionsExpanded && (currentSearchQuery === "");

      const weekCard = document.createElement("div");
      weekCard.className = `week-card ${isCollapsed ? "collapsed" : ""}`;
      weekCard.id = `week-card-${week.weekNumber}`;

      weekCard.innerHTML = `
        <div class="week-card-header" onclick="this.parentElement.classList.toggle('collapsed')">
          <div class="week-title-wrap">
            <span class="week-number-pill">Week ${week.weekNumber}</span>
            <div>
              <h3 class="week-card-title">${week.title}</h3>
              <span class="week-phase-badge">📌 ${week.phaseName}</span>
              <div class="week-date-badge">📅 ${week.dateRange}</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <button class="view-links-btn" 
              data-item-id="week-${week.weekNumber}"
              data-title="${week.title} (${week.dateRange})" 
              data-sub="${week.phaseName}">
              🔗 View Links
            </button>
            <span class="accordion-icon">▼</span>
          </div>
        </div>
        
        <div class="week-card-body">
          <div class="daily-schedule-list">
            ${matchingDailyPlans.map(day => {
              const subjSlug = day.subject.toLowerCase().replace(/\s+/g, '-');
              const dailyItemId = `week-${week.weekNumber}-${subjSlug}`;

              return `
                <div class="daily-card subject-${subjSlug}">
                  <div>
                    <div class="day-header">
                      <span class="day-tag">${day.days}</span>
                      <span class="subject-badge">${day.subject}</span>
                    </div>
                    <h4 class="chapter-name">${day.chapter}</h4>
                    <p class="topics-covered">${day.topicsToCover}</p>
                  </div>
                  <div class="day-footer">
                    <span class="hours-tag">⏱️ Target: ${day.estimatedHours} Hours</span>
                    <button class="view-links-btn" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;"
                      data-item-id="${dailyItemId}"
                      data-title="${day.chapter} (${day.subject})" 
                      data-sub="${day.days} • ${day.subject}"
                      data-subject="${day.subject}">
                      🔗 View Links
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      weeklyContainer.appendChild(weekCard);
    });

    if (renderedCount === 0) {
      weeklyContainer.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>No matching schedule found</h3>
          <p>Try clearing your search query or subject/phase filters.</p>
        </div>
      `;
    }
  }

  // ----------------------------------------------------
  // RENDER FUNCTION: SUBJECT CHAPTERS SECTION
  // ----------------------------------------------------
  function renderSubjectChapters(subjectName, containerElement) {
    if (!containerElement || !ROADMAP_DATA || !ROADMAP_DATA.chapters) return;

    containerElement.innerHTML = "";

    const chapterList = ROADMAP_DATA.chapters[subjectName] || [];

    const filteredChapters = chapterList.filter(ch => {
      const matchesPriority = (currentPriorityFilter === "all") || (ch.priority === currentPriorityFilter);
      
      const matchesSearch = !currentSearchQuery ||
        ch.name.toLowerCase().includes(currentSearchQuery) ||
        ch.priority.toLowerCase().includes(currentSearchQuery) ||
        ch.topics.some(t => t.toLowerCase().includes(currentSearchQuery));

      return matchesPriority && matchesSearch;
    });

    if (filteredChapters.length === 0) {
      containerElement.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>No ${subjectName} chapters found</h3>
          <p>Try matching priority or chapter name.</p>
        </div>
      `;
      return;
    }

    filteredChapters.forEach(ch => {
      const isCollapsed = !areAllAccordionsExpanded && (currentSearchQuery === "");
      const priorityClass = `priority-${ch.priority.toLowerCase()}`;

      const chapterCard = document.createElement("div");
      chapterCard.className = `chapter-card ${isCollapsed ? "collapsed" : ""}`;

      chapterCard.innerHTML = `
        <div class="chapter-card-header" onclick="this.parentElement.classList.toggle('collapsed')">
          <div class="chapter-info-wrap">
            <div class="chapter-badge-num">${ch.number}</div>
            <div class="chapter-title-wrap">
              <div class="chapter-title-row">
                <h3 class="chapter-title-text">${ch.name}</h3>
                <span class="priority-badge ${priorityClass}">${ch.prioritySymbol} ${ch.priority}</span>
              </div>
              <div class="chapter-meta-line">
                <span>📅 ${ch.startDate} – ${ch.endDate}</span>
                <span class="duration-days-badge">⏳ ${ch.numberOfDays} Days</span>
                <span class="hours-tag">⏱️ ${ch.studyHours} Hours</span>
                <span class="revision-badge">🔄 ${ch.revisionFrequency}</span>
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <button class="view-links-btn" 
              data-item-id="${ch.id}"
              data-title="${ch.name} (${subjectName})" 
              data-sub="${ch.startDate} – ${ch.endDate}"
              data-subject="${subjectName}">
              🔗 View Links
            </button>
            <span class="accordion-icon">▼</span>
          </div>
        </div>

        <div class="chapter-card-body">
          <h4 class="chapter-topics-title">Topics & NCERT Core Requirements</h4>
          <ul class="topics-list">
            ${ch.topics.map(topic => `<li>${topic}</li>`).join('')}
          </ul>
        </div>
      `;

      containerElement.appendChild(chapterCard);
    });
  }

  // Expand or Collapse All Accordions
  function toggleAllAccordions(expand) {
    const allCards = document.querySelectorAll(".week-card, .chapter-card");
    allCards.forEach(card => {
      if (expand) {
        card.classList.remove("collapsed");
      } else {
        card.classList.add("collapsed");
      }
    });
  }
});
