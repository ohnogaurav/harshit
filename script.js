/**
 * CBSE Class 12 Boards 2026-27 Study Roadmap - Application Controller
 * Handles Navigation Tabs, Priority Filters, Phase Jumpers, Search & Digital Study Notepad Modal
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

  // Notepad Modal References
  const notepadModal = document.getElementById("notepadModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalItemTitle = document.getElementById("modalItemTitle");
  const modalItemSub = document.getElementById("modalItemSub");
  const modalVideoLinks = document.getElementById("modalVideoLinks");
  const modalNotesLinks = document.getElementById("modalNotesLinks");
  const modalPracticeLinks = document.getElementById("modalPracticeLinks");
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

    // 8. Notepad Modal Event Listeners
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

    if (saveNotepadBtn) {
      saveNotepadBtn.addEventListener("click", saveCustomNotepad);
    }

    if (notepadTextarea) {
      notepadTextarea.addEventListener("input", () => {
        saveCustomNotepad(false);
      });
    }

    // Delegated listener for "View Links / Notepad" buttons
    document.addEventListener("click", (e) => {
      const linksBtn = e.target.closest(".view-links-btn");
      if (linksBtn) {
        e.stopPropagation();
        const itemId = linksBtn.getAttribute("data-item-id") || "";
        const title = linksBtn.getAttribute("data-title") || "Chapter Study Notepad";
        const sub = linksBtn.getAttribute("data-sub") || "Multi-Links & Custom Notes";
        const subject = linksBtn.getAttribute("data-subject") || "Mathematics";

        openNotepadModal(itemId, title, sub, subject);
      }
    });
  }

  // Open Digital Notepad Modal
  function openNotepadModal(itemId, title, sub, subjectName) {
    if (!notepadModal) return;

    activeNotepadItemId = itemId;
    modalItemTitle.textContent = title;
    modalItemSub.textContent = sub;

    // Retrieve Notepad Data from ROADMAP_DATA or build fallback
    let notepadData = getNotepadData(itemId, subjectName, title);

    // Render Video Links
    modalVideoLinks.innerHTML = renderMultiLinkList(notepadData.videos, "YouTube Video");
    
    // Render Notes Links
    modalNotesLinks.innerHTML = renderMultiLinkList(notepadData.notes, "Notes PDF");
    
    // Render Practice Links
    modalPracticeLinks.innerHTML = renderMultiLinkList(notepadData.practice, "Practice Set");

    // Load LocalStorage Custom Notes if present
    const savedNotes = localStorage.getItem(`cbse_notepad_${itemId}`);
    notepadTextarea.value = savedNotes !== null ? savedNotes : (notepadData.customNotes || "");

    notepadModal.classList.add("active");
  }

  function hideNotepadModal() {
    if (notepadModal) notepadModal.classList.remove("active");
  }

  // Save Custom Notepad Content to LocalStorage
  function saveCustomNotepad(showStatusText = true) {
    if (!activeNotepadItemId) return;
    const content = notepadTextarea.value;
    localStorage.setItem(`cbse_notepad_${activeNotepadItemId}`, content);

    if (showStatusText && saveStatusMsg) {
      saveStatusMsg.classList.add("show");
      setTimeout(() => saveStatusMsg.classList.remove("show"), 2000);
    }
  }

  // Retrieve or create Notepad data structure
  function getNotepadData(itemId, subjectName, title) {
    // Search in chapters
    if (ROADMAP_DATA && ROADMAP_DATA.chapters && ROADMAP_DATA.chapters[subjectName]) {
      const foundCh = ROADMAP_DATA.chapters[subjectName].find(ch => ch.id === itemId || ch.name === title);
      if (foundCh && foundCh.notepad) return foundCh.notepad;
    }

    // Search in weeks
    if (ROADMAP_DATA && ROADMAP_DATA.weeks) {
      const foundW = ROADMAP_DATA.weeks.find(w => `week-${w.weekNumber}` === itemId || w.title === title);
      if (foundW && foundW.notepad) return foundW.notepad;
    }

    // Fallback template
    return ROADMAP_DATA.createNotepad ? ROADMAP_DATA.createNotepad(title) : {
      videos: [{ label: `${title} - Video Lecture`, url: "" }],
      notes: [{ label: `${title} - Notes PDF`, url: "" }],
      practice: [{ label: `${title} - Practice Questions`, url: "" }],
      customNotes: `📌 [NOTEPAD - ${title.toUpperCase()}]\nAdd your custom notes, formulas, or links here...`
    };
  }

  // Render list of multiple links or empty placeholders
  function renderMultiLinkList(linkArray, defaultCategoryLabel) {
    if (!linkArray || linkArray.length === 0) {
      return `<div class="link-list-item">
        <span class="resource-label">🔗 ${defaultCategoryLabel}</span>
        <span class="resource-placeholder">[EMPTY PLACEHOLDER]</span>
      </div>`;
    }

    return linkArray.map(item => {
      const url = item.url ? item.url.trim() : "";
      const label = item.label || defaultCategoryLabel;

      if (url !== "") {
        return `
          <div class="link-list-item">
            <span class="resource-label">🔗 ${label}</span>
            <a href="${url}" target="_blank" class="resource-link-active">Open Link ↗</a>
          </div>
        `;
      } else {
        return `
          <div class="link-list-item">
            <span class="resource-label">🔗 ${label}</span>
            <span class="resource-placeholder">[EMPTY PLACEHOLDER]</span>
          </div>
        `;
      }
    }).join('');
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
              📝 Study Notepad & Links
            </button>
            <span class="accordion-icon">▼</span>
          </div>
        </div>
        
        <div class="week-card-body">
          <div class="daily-schedule-list">
            ${matchingDailyPlans.map(day => `
              <div class="daily-card subject-${day.subject.toLowerCase().replace(/\s+/g, '-')}">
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
                  <button class="view-links-btn" style="font-size: 0.75rem; padding: 0.25rem 0.55rem;"
                    data-item-id="week-${week.weekNumber}"
                    data-title="${day.chapter} (${day.subject})" 
                    data-sub="Study Notepad & Links"
                    data-subject="${day.subject}">
                    📝 View Notepad
                  </button>
                </div>
              </div>
            `).join('')}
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
              📝 Study Notepad & Links
            </button>
            <span class="accordion-icon">▼</span>
          </div>
        </div>

        <div class="chapter-card-body">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <h4 class="chapter-topics-title" style="margin-bottom:0;">Topics & NCERT Core Requirements</h4>
            <button class="view-links-btn" style="font-size: 0.78rem; padding: 0.35rem 0.75rem;"
              data-item-id="${ch.id}"
              data-title="${ch.name} (${subjectName})" 
              data-sub="${ch.prioritySymbol} ${ch.priority} Priority • ${ch.numberOfDays} Days"
              data-subject="${subjectName}">
              📝 Open Chapter Notepad
            </button>
          </div>
          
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
