(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "sjkccc_ict_theme_v1",
    inventory: "sjkccc_ict_inventory_v1",
    logs: "sjkccc_ict_logs_v1",
    photos: "sjkccc_ict_photos_v1"
  };

  /* Data jadual sebenar daripada fail ICT 2026 dan ICT SJKCCC/2025 */
  const SCHEDULES = {
    mei2026: {
      id: "mei2026",
      title: "Jadual Mei 2026",
      effective: "11 Mei 2026",
      sourceFile: "(Mei 2026) ICT时间表 .docx / JADUAL ICT MEI 2026.pdf",
      summaryNote: "Disahkan oleh Guru Besar (Tan Lee Fong). Mengandungi 12 blok berkembar (24 slot × 30 minit = 720 minit/minggu) untuk BM dan BC. Kotak ringkasan fail asal menulis 12 waktu (12 sesi 60 minit) / 720 minit.",
      subjectsLabel: "BM, BC",
      days: [
        { day: "Isnin", slots: ["PERH", "", "", "", "BM-6", "BM-6", "", "", "BC-4", "BC-4"] },
        { day: "Selasa", slots: ["", "BC-3", "BC-3", "", "BM-2", "BM-2", "", "", "", ""] },
        { day: "Rabu", slots: ["", "", "BM-5", "BM-5", "BC-2", "BC-2", "", "", "BC-6", "BC-6"] },
        { day: "Khamis", slots: ["", "", "BC-1", "BC-1", "BM-3", "BM-3", "", "", "BC-5", "BC-5"] },
        { day: "Jumaat", slots: ["", "", "BM-1", "BM-1", "", "", "", "", "BM-4", "BM-4"] }
      ]
    },
    jan2026: {
      id: "jan2026",
      title: "Jadual Jan 2026",
      effective: "20 Jan 2026",
      sourceFile: "(Jan 2026) ICT时间表 .docx",
      summaryNote: "Mengandungi 12 blok berkembar (24 slot × 30 minit = 720 minit/minggu) untuk BM dan BC. Kotak ringkasan fail asal menulis 12 waktu (12 sesi 60 minit) / 720 minit.",
      subjectsLabel: "BM, BC",
      days: [
        { day: "Isnin", slots: ["PERH", "", "BC-3", "BC-3", "BC-2", "BC-2", "", "", "", ""] },
        { day: "Selasa", slots: ["", "", "", "", "", "BM-2", "BM-2", "", "BC-4", "BC-4"] },
        { day: "Rabu", slots: ["", "", "BM-4", "BM-4", "BM-3", "BM-3", "", "BC-5", "BC-5", ""] },
        { day: "Khamis", slots: ["", "BC-1", "BC-1", "", "", "", "BM-5", "BM-5", "", ""] },
        { day: "Jumaat", slots: ["", "", "BM-1", "BM-1", "BM-6", "BM-6", "", "", "BC-6", "BC-6"] }
      ]
    },
    okt2025: {
      id: "okt2025",
      title: "Jadual Okt 2025",
      effective: "1 Okt 2025",
      sourceFile: "ICT SJKCCC/2025/(latest) ICT时间表 .docx",
      summaryNote: "Grid jadual mempunyai 36 slot terisi (32 slot subjek teras + 4 slot ICT = 1,080 minit/minggu). Nota: kotak ringkasan fail asal menulis 30 waktu / 900 minit (BM 6, BI 6, BC 6, MT 7, SC 5), tidak termasuk 2 slot BC tambahan dan 4 slot ICT pada grid.",
      subjectsLabel: "BM, BI, BC, MT, SC, ICT",
      days: [
        { day: "Isnin", slots: ["BC-5", "BC-5", "PERH", "", "BC-1", "BC-1", "", "", "BC-4", "BC-4"] },
        { day: "Selasa", slots: ["SC-5", "", "BI-3", "BI-3", "BI-2", "BI-2", "", "BM-4", "BM-4", ""] },
        { day: "Rabu", slots: ["MT-4", "", "BI-6", "BI-6", "BC-3", "BC-3", "ICT", "ICT", "BM-2", "BM-2"] },
        { day: "Khamis", slots: ["SC-6", "", "", "SC-2", "MT-1", "MT-1", "", "", "BM-6", "BM-6"] },
        { day: "Jumaat", slots: ["ICT", "ICT", "MT-5", "MT-5", "MT-3", "MT-3", "", "", "SC-1", "SC-1"] }
      ]
    }
  };

  /* Inventori sebenar daripada Senarai Alatan ICT 2025.docx & Kod Perolehan */
  const DEFAULT_INVENTORY = [
    {
      id: "dell-laptop",
      name: "Laptop Dell",
      category: "computer",
      location: "Bilik Komputer",
      owner: "Hak milik kerajaan",
      total: 21,
      working: 21,
      note: "DK/KPM/NB/2022/BBC5027/01 hingga 21. Semua berfungsi."
    },
    {
      id: "dell-desktop-lab",
      name: "Komputer meja Dell (Bilik Komputer)",
      category: "computer",
      location: "Bilik Komputer",
      owner: "Sumbangan syarikat",
      total: 6,
      working: 6,
      note: "BBC5027/KOM/2026/4 hingga 9. Monitor ViewSonic (3), NCU (3). Terima 31 Mac 2026, pasang 7 April 2026."
    },
    {
      id: "dell-desktop-office",
      name: "Komputer meja Dell (Pejabat)",
      category: "computer",
      location: "Pejabat",
      owner: "Sumbangan syarikat",
      total: 3,
      working: 3,
      note: "BBC5027/KOM/2026/1 hingga 3. Monitor Philips. Pasang 7 April 2026."
    },
    {
      id: "dell-desktop-pemulihan",
      name: "Komputer meja Dell (Bilik Pemulihan)",
      category: "computer",
      location: "Bilik Pemulihan",
      owner: "Sumbangan syarikat",
      total: 1,
      working: 1,
      note: "BBC5027/KOM/2026/10. Pasang 7 April 2026."
    },
    {
      id: "acer-pibg",
      name: "Laptop Acer (Sumbangan PIBG)",
      category: "computer",
      location: "Bilik Komputer",
      owner: "Sumbangan PIBG",
      total: 5,
      working: 5,
      note: "BBC5027/2026/LA/1 hingga 5. LA/4 untuk Sistem Jadual (PK1), LA/5 digunakan GB."
    },
    {
      id: "acer-lps",
      name: "Laptop Acer Pentadbir",
      category: "computer",
      location: "Pejabat",
      owner: "Sumbangan LPS",
      total: 4,
      working: 4,
      note: "Kod perolehan menyenaraikan 4 unit (fail 2025 mencatat 3). LA/PENTADBIR/3 perlu disambung elektrik; LA/PENTADBIR/4 (terima 7 April 2026) untuk PSS."
    },
    {
      id: "lenovo-guru",
      name: "Laptop Lenovo Guru",
      category: "computer",
      location: "Bilik Komputer",
      owner: "Sewa milik KPM (hingga 2027)",
      total: 3,
      working: 3,
      note: "BBC5027/LL/GURU/1 hingga 3. Lokasi berbeza dengan fail 2025 (Bilik Penolong Kanan)."
    },
    {
      id: "hp-guru",
      name: "Laptop HP Guru",
      category: "computer",
      location: "Bilik Komputer",
      owner: "Sewa milik KPM (hingga 2031)",
      total: 3,
      working: 3,
      note: "BBC5027/LHP/GURU/1 hingga 3. Semua berfungsi."
    },
    {
      id: "samsung-tab",
      name: "Tablet Samsung Galaxy Tab S6 Lite",
      category: "tablet",
      location: "Bilik Komputer",
      owner: "Hak milik kerajaan",
      total: 20,
      working: 18,
      note: "No. siri 059 ditanda tiada. Fail kod perolehan mengulang no. siri 072 dan 073 (perlu semakan fizikal)."
    },
    {
      id: "chromebook",
      name: "Chromebook",
      category: "chromebook",
      location: "Belum direkod",
      owner: "Tiada rekod dalam folder",
      total: 0,
      working: 0,
      note: "Tiada senarai Chromebook ditemui dalam folder ICT 2026. Kemas kini jika sekolah menerima peranti ini."
    },
    {
      id: "ipad",
      name: "iPad",
      category: "ipad",
      location: "Belum direkod",
      owner: "Belum dinyatakan",
      total: null,
      working: null,
      note: "Tiada kiraan unit dalam inventori asal walaupun program Jom Belajar Guna iPad berjalan (Feb-Nov 2026)."
    }
  ];

  /* Bukti program sebenar daripada OPR & folder ICT 2026 */
  const EVIDENCE_PROGRAMS = [
    {
      date: "14 Nov 2025 (7.30 pagi - 12.30 tgh)",
      title: "Program Pemantapan Kemahiran Komputer (Murid)",
      detail: "Bilik Komputer. Penglibatan: Tahun 4, 5 & 6 secara berperingkat (teks OCR turut menyebut 19 murid pemulihan khas Tahun 2-4).",
      source: "OPR PROGRAM PEMANTAPAN KEMAHIRAN MURID 2025.pdf"
    },
    {
      date: "Feb - Nov 2026 (Semasa PdPc)",
      title: "Jom Belajar Guna iPad",
      detail: "SJK(C) Choong Chee mengikut kesesuaian. Fokus kepada murid sekolah khususnya Pemulihan Khas. Kekangan peranti & internet direkodkan.",
      source: "OPR JOM BELAJAR GUNA IPAD.pdf"
    },
    {
      date: "31 Mac 2026 (2.00 - 5.00 ptg)",
      title: "Program Guru Celik Digital: Gemini for Educator",
      detail: "Bilik Komputer. Penglibatan: semua guru SJK(C) Choong Chee.",
      source: "OPR PROGRAM GURU CELIK DIGITAL (GEMINI).pdf"
    },
    {
      date: "2 - 3 April 2026 (7.15 pagi - 12.35 tgh)",
      title: "Keyboard Warrior Anti Dadah Challenge",
      detail: "Bilik Komputer (kerjasama Unit ICT & Unit PPDa). Penglibatan: semua murid Tahun 1-6.",
      source: "OPR KEYBOARD WARRIOR.pdf"
    },
    {
      date: "Tarikh/jam tidak dinyatakan dalam OPR",
      title: "Aktiviti tambahan lain yang mempunyai folder/fail",
      detail: "Bengkel Pembugaran DELIMa 2026, Bengkel NotebookLM, Program DELIMa Cilik Prasekolah, Choong Chee Digital Tales Competition 2026, DCS Tahun 6 2026, dan MLBB 2026.",
      source: "Subfolder dalam Desktop/ICT 2026"
    }
  ];

  const PHOTO_SLOTS = [
    { id: "slot-1", title: "1. Pandangan hadapan makmal komputer", hint: "Paparkan ruang keseluruhan, papan putih dan susunan meja." },
    { id: "slot-2", title: "2. Susunan komputer / laptop murid", hint: "Paparkan Laptop Dell dan Komputer Meja Dell di Bilik Komputer." },
    { id: "slot-3", title: "3. Sesi PdP atau aktiviti ICT", hint: "Paparkan suasana sebenar penggunaan bilik semasa kelas." },
    { id: "slot-4", title: "4. Storan tablet / sudut peranti", hint: "Paparkan penyimpanan Tablet Samsung, iPad, atau sudut teknikal." }
  ];

  const SUBJECT_NAMES = {
    BM: "Bahasa Melayu",
    BC: "Bahasa Cina",
    BI: "Bahasa Inggeris",
    MT: "Matematik",
    SC: "Sains",
    ICT: "ICT"
  };

  let state = {
    scheduleId: "mei2026",
    denom: 50,
    locFilter: "semua",
    invSearch: "",
    inventory: loadJSON(STORAGE_KEYS.inventory, DEFAULT_INVENTORY),
    logs: loadJSON(STORAGE_KEYS.logs, []),
    photos: loadJSON(STORAGE_KEYS.photos, {})
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone(fallback);
      return JSON.parse(raw);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getSubjectCode(cell) {
    if (!cell || cell === "PERH") return cell;
    return cell.split("-")[0];
  }

  function computeScheduleStats(sched) {
    let totalSlots = 0;
    const byDay = [];
    const bySubject = {};

    for (const row of sched.days) {
      let dayCount = 0;
      for (const cell of row.slots) {
        if (!cell || cell === "PERH") continue;
        dayCount += 1;
        totalSlots += 1;
        const code = getSubjectCode(cell);
        bySubject[code] = (bySubject[code] || 0) + 1;
      }
      byDay.push({ day: row.day, count: dayCount });
    }

    return { totalSlots, minutes: totalSlots * 30, byDay, bySubject };
  }

  function formatPct(slots, denom) {
    return ((slots / denom) * 100).toFixed(1) + "%";
  }

  /* Theme toggle */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const theme = saved === "dark" ? "dark" : "light";
    applyTheme(theme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const btn = document.getElementById("theme-toggle");
    const isDark = theme === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Tukar ke mod cerah" : "Tukar ke mod gelap");
    btn.textContent = isDark ? "Mod cerah" : "Mod gelap";
  }

  /* Mobile menu toggle */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const list = document.getElementById("primary-nav-list");

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      list.classList.toggle("is-open", !expanded);
    });

    list.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        btn.setAttribute("aria-expanded", "false");
        list.classList.remove("is-open");
      });
    });
  }

  /* Schedule rendering */
  function renderScheduleSection() {
    const sched = SCHEDULES[state.scheduleId];
    const stats = computeScheduleStats(sched);
    const pct = formatPct(stats.totalSlots, state.denom);

    /* Update hero focal metric based on selected schedule & denom */
    document.getElementById("hero-pct").textContent = pct;
    document.getElementById("hero-slots").textContent = `${stats.totalSlots} / ${state.denom} slot waktu`;
    document.getElementById("hero-label").textContent = `${sched.title} (${stats.minutes} minit/minggu)`;

    const oktStats = computeScheduleStats(SCHEDULES.okt2025);
    const meiStats = computeScheduleStats(SCHEDULES.mei2026);
    const heroComp = document.getElementById("hero-comparison");
    if (state.scheduleId === "okt2025") {
      heroComp.innerHTML = `Perbandingan dengan Mei 2026: <strong>${formatPct(meiStats.totalSlots, state.denom)}</strong> (${meiStats.totalSlots} / ${state.denom} slot tetap BM &amp; BC).`;
    } else {
      heroComp.innerHTML = `Perbandingan jadual tetap Okt 2025: <strong>${formatPct(oktStats.totalSlots, state.denom)}</strong> (${oktStats.totalSlots} / ${state.denom} slot grid termasuk 4 slot ICT).`;
    }

    /* Update tabs */
    document.querySelectorAll("[data-schedule]").forEach((btn) => {
      const active = btn.dataset.schedule === state.scheduleId;
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        document.getElementById("panel-jadual").setAttribute("aria-labelledby", btn.id);
      }
    });

    /* Meta strip */
    document.getElementById("sched-effective").textContent = sched.effective;
    document.getElementById("sched-slots").textContent = `${stats.totalSlots} / ${state.denom} slot`;
    document.getElementById("sched-minutes").textContent = `${stats.minutes} minit / minggu`;
    document.getElementById("sched-pct").textContent = pct;
    document.getElementById("sched-note").textContent = `Sumber: ${sched.sourceFile}. ${sched.summaryNote}`;

    /* Daily bars */
    const maxCount = Math.max(...stats.byDay.map((d) => d.count));
    const barsEl = document.getElementById("day-bars");
    barsEl.innerHTML = stats.byDay
      .map((d) => {
        const dayPct = (d.count / 10) * 100;
        const isPeak = d.count === maxCount;
        return `
          <div class="day-bar-row">
            <span class="day-name">${escapeHTML(d.day)}</span>
            <div class="bar-track" role="img" aria-label="${escapeHTML(d.day)}: ${d.count} daripada 10 slot (${dayPct.toFixed(0)}%)">
              <div class="bar-fill ${isPeak ? "is-peak" : ""}" style="width:${dayPct}%"></div>
            </div>
            <span class="day-value">${d.count}/10 (${dayPct.toFixed(0)}%)</span>
          </div>
        `;
      })
      .join("");

    /* Subjects breakdown */
    const subjRows = Object.entries(stats.bySubject)
      .sort((a, b) => b[1] - a[1])
      .map(([code, cnt]) => {
        const share = ((cnt / stats.totalSlots) * 100).toFixed(1);
        const cls = `subj-${code.toLowerCase()}`;
        return `
          <tr>
            <td><span class="subj-tag ${cls}">${escapeHTML(code)}</span> ${escapeHTML(SUBJECT_NAMES[code] || code)}</td>
            <td class="num">${cnt}</td>
            <td class="num">${cnt * 30}</td>
            <td class="num">${share}%</td>
          </tr>
        `;
      })
      .join("");
    document.getElementById("subject-tbody").innerHTML = subjRows;

    /* Weekly timetable grid */
    const rehatLetters = ["R", "E", "H", "A", "T"];
    const gridRows = sched.days
      .map((row, idx) => {
        const first4 = row.slots.slice(0, 4).map(renderGridCell).join("");
        const last6 = row.slots.slice(4, 10).map(renderGridCell).join("");
        const count = stats.byDay[idx].count;
        return `
          <tr>
            <th scope="row" class="sticky-col">${escapeHTML(row.day)}</th>
            ${first4}
            <td class="rehat-cell">${rehatLetters[idx]}</td>
            ${last6}
            <td class="num"><strong>${count}</strong></td>
          </tr>
        `;
      })
      .join("");
    document.getElementById("timetable-tbody").innerHTML = gridRows;

    /* Comparison table */
    const compRows = ["okt2025", "jan2026", "mei2026"]
      .map((id) => {
        const s = SCHEDULES[id];
        const st = computeScheduleStats(s);
        return `
          <tr>
            <td><strong>${escapeHTML(s.title)}</strong> (${escapeHTML(s.effective)})</td>
            <td>${escapeHTML(s.subjectsLabel)}</td>
            <td class="num">${st.totalSlots} / ${state.denom}</td>
            <td class="num">${st.minutes}</td>
            <td class="num"><strong>${formatPct(st.totalSlots, state.denom)}</strong></td>
            <td><code>${escapeHTML(s.sourceFile)}</code></td>
          </tr>
        `;
      })
      .join("");
    document.getElementById("comparison-tbody").innerHTML = compRows;
  }

  function renderGridCell(cell) {
    if (!cell) return `<td class="slot-empty">-</td>`;
    if (cell === "PERH") return `<td class="subj-perh">PERH</td>`;
    const code = getSubjectCode(cell).toLowerCase();
    return `<td class="slot-filled subj-${escapeHTML(code)}">${escapeHTML(cell)}</td>`;
  }

  /* Inventory rendering & CRUD */
  function renderInventorySummary() {
    let compWorking = 0;
    let tabWorking = 0;
    let tabTotal = 0;
    let cbTotal = 0;
    let cbWorking = 0;
    let ipadRecorded = false;
    let ipadTotal = 0;
    let ipadWorking = 0;

    for (const item of state.inventory) {
      const cat = item.category || inferCategory(item.name);
      if (cat === "computer") compWorking += Number(item.working || 0);
      if (cat === "tablet") {
        tabTotal += Number(item.total || 0);
        tabWorking += Number(item.working || 0);
      }
      if (cat === "chromebook") {
        cbTotal += Number(item.total || 0);
        cbWorking += Number(item.working || 0);
      }
      if (cat === "ipad" && item.total !== null && item.total !== "") {
        ipadRecorded = true;
        ipadTotal += Number(item.total || 0);
        ipadWorking += Number(item.working || 0);
      }
    }

    document.getElementById("summary-computers").textContent = `${compWorking} berfungsi`;
    document.getElementById("summary-tablets").textContent = `${tabWorking} / ${tabTotal} berfungsi`;
    document.getElementById("summary-chromebook").textContent = cbTotal > 0 ? `${cbWorking} / ${cbTotal} berfungsi` : "0 (tiada rekod)";
    document.getElementById("summary-ipad").textContent = ipadRecorded ? `${ipadWorking} / ${ipadTotal} berfungsi` : "Belum direkod";
  }

  function inferCategory(name) {
    const n = String(name).toLowerCase();
    if (n.includes("chromebook")) return "chromebook";
    if (n.includes("ipad")) return "ipad";
    if (n.includes("tablet") || n.includes("galaxy tab")) return "tablet";
    return "computer";
  }

  function renderInventoryTable() {
    renderInventorySummary();
    const q = state.invSearch.trim().toLowerCase();
    const filtered = state.inventory.filter((item) => {
      const matchLoc = state.locFilter === "semua" || item.location === state.locFilter;
      const hay = `${item.name} ${item.location} ${item.owner} ${item.note}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      return matchLoc && matchQ;
    });

    const tbody = document.getElementById("inv-tbody");
    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7">Tiada peranti sepadan dengan tapisan semasa. Kosongkan carian atau tukar lokasi ke "Semua".</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((item) => {
        const hasTotal = item.total !== null && item.total !== undefined && item.total !== "";
        const totalText = hasTotal ? String(item.total) : "Belum direkod";
        const workingText = hasTotal ? String(item.working ?? 0) : "Belum direkod";

        let statusHtml = "";
        if (!hasTotal) {
          statusHtml = `<span class="status-label status-warn">Belum direkod</span>`;
        } else if (Number(item.total) === 0) {
          statusHtml = `<span class="status-label status-warn">Tiada rekod</span>`;
        } else if (Number(item.working) < Number(item.total)) {
          statusHtml = `<span class="status-label status-missing">${Number(item.total) - Number(item.working)} tidak berfungsi/tiada</span>`;
        } else {
          statusHtml = `<span class="status-label status-ok">Semua berfungsi</span>`;
        }

        return `
          <tr>
            <td><strong>${escapeHTML(item.name)}</strong></td>
            <td>${escapeHTML(item.location)}</td>
            <td>${escapeHTML(item.owner || "-")}</td>
            <td class="num">${escapeHTML(totalText)}</td>
            <td class="num">${escapeHTML(workingText)}</td>
            <td>
              ${statusHtml}
              ${item.note ? `<span class="row-note">${escapeHTML(item.note)}</span>` : ""}
            </td>
            <td>
              <button type="button" class="btn btn-secondary btn-small" data-edit-dev="${escapeHTML(item.id)}">Kemas kini</button>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-edit-dev]").forEach((btn) => {
      btn.addEventListener("click", () => openDeviceDialog(btn.dataset.editDev));
    });
  }

  function showBanner(id, message, isError = false) {
    const el = document.getElementById(id);
    el.textContent = message;
    el.classList.toggle("is-error", isError);
    el.hidden = false;
  }

  /* Device Dialog */
  const deviceDialog = document.getElementById("device-dialog");
  let lastDeviceTrigger = null;

  function openDeviceDialog(id = "") {
    lastDeviceTrigger = document.activeElement;
    const errEl = document.getElementById("dev-error");
    errEl.hidden = true;

    const existing = state.inventory.find((x) => x.id === id);
    document.getElementById("device-dialog-title").textContent = existing ? "Kemas kini peranti" : "Tambah peranti baharu";
    document.getElementById("dev-id").value = existing ? existing.id : "";
    document.getElementById("dev-name").value = existing ? existing.name : "";
    document.getElementById("dev-location").value = existing ? existing.location : "Bilik Komputer";
    document.getElementById("dev-owner").value = existing ? existing.owner : "";
    document.getElementById("dev-total").value = existing && existing.total !== null ? existing.total : "";
    document.getElementById("dev-working").value = existing && existing.working !== null ? existing.working : "";
    document.getElementById("dev-note").value = existing ? existing.note : "";

    deviceDialog.showModal();
  }

  function closeDeviceDialog() {
    deviceDialog.close();
    if (lastDeviceTrigger && typeof lastDeviceTrigger.focus === "function") {
      lastDeviceTrigger.focus();
    }
  }

  function initDeviceDialog() {
    document.getElementById("add-device-btn").addEventListener("click", () => openDeviceDialog(""));
    document.getElementById("close-device-dialog").addEventListener("click", closeDeviceDialog);
    document.getElementById("cancel-device-btn").addEventListener("click", closeDeviceDialog);

    deviceDialog.addEventListener("cancel", () => {
      setTimeout(() => {
        if (lastDeviceTrigger && typeof lastDeviceTrigger.focus === "function") {
          lastDeviceTrigger.focus();
        }
      }, 0);
    });

    document.getElementById("device-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const errEl = document.getElementById("dev-error");
      const name = document.getElementById("dev-name").value.trim();
      const location = document.getElementById("dev-location").value;
      const owner = document.getElementById("dev-owner").value.trim();
      const totalRaw = document.getElementById("dev-total").value.trim();
      const workingRaw = document.getElementById("dev-working").value.trim();
      const note = document.getElementById("dev-note").value.trim();

      if (!name) {
        errEl.textContent = "Sila masukkan nama peranti.";
        errEl.hidden = false;
        document.getElementById("dev-name").focus();
        return;
      }

      const total = totalRaw === "" ? null : Number(totalRaw);
      const working = workingRaw === "" ? (total === null ? null : 0) : Number(workingRaw);

      if (total !== null && (Number.isNaN(total) || total < 0)) {
        errEl.textContent = "Jumlah direkod mesti 0 atau nombor positif.";
        errEl.hidden = false;
        return;
      }
      if (working !== null && (Number.isNaN(working) || working < 0)) {
        errEl.textContent = "Jumlah berfungsi mesti 0 atau nombor positif.";
        errEl.hidden = false;
        return;
      }
      if (total !== null && working !== null && working > total) {
        errEl.textContent = "Jumlah berfungsi tidak boleh melebihi jumlah direkod.";
        errEl.hidden = false;
        return;
      }

      const id = document.getElementById("dev-id").value || `dev-${Date.now()}`;
      const existingIdx = state.inventory.findIndex((x) => x.id === id);
      const record = {
        id,
        name,
        category: existingIdx >= 0 ? state.inventory[existingIdx].category : inferCategory(name),
        location,
        owner: owner || "Belum dinyatakan",
        total,
        working,
        note
      };

      if (existingIdx >= 0) {
        state.inventory[existingIdx] = record;
      } else {
        state.inventory.push(record);
      }

      const saved = saveJSON(STORAGE_KEYS.inventory, state.inventory);
      renderInventoryTable();
      closeDeviceDialog();
      showBanner(
        "inv-feedback",
        saved
          ? `Peranti "${name}" disimpan.`
          : `Peranti "${name}" dikemas kini untuk sesi ini, tetapi gagal disimpan ke storan pelayar.`,
        !saved
      );
    });
  }

  /* Evidence programs list */
  function renderEvidencePrograms() {
    document.getElementById("evidence-list").innerHTML = EVIDENCE_PROGRAMS.map(
      (p) => `
        <li class="evidence-item">
          <div class="evidence-date">${escapeHTML(p.date)}</div>
          <div class="evidence-title">${escapeHTML(p.title)}</div>
          <div class="evidence-meta">${escapeHTML(p.detail)}</div>
          <div class="evidence-meta">Sumber: <code>${escapeHTML(p.source)}</code></div>
        </li>
      `
    ).join("");
  }

  /* Manual usage logs */
  function renderLogs() {
    const count = state.logs.length;
    const totalSlots = state.logs.reduce((acc, row) => acc + Number(row.slots || 0), 0);

    document.getElementById("log-count").textContent = String(count);
    document.getElementById("log-total-slots").textContent = `Jumlah: ${totalSlots} slot (${totalSlots * 30} minit)`;
    document.getElementById("extra-log-summary").textContent = `Log tambahan manual: ${totalSlots} slot`;

    const emptyEl = document.getElementById("log-empty");
    const scrollEl = document.getElementById("log-table-scroll");
    const tbody = document.getElementById("log-tbody");

    if (count === 0) {
      emptyEl.hidden = false;
      scrollEl.hidden = true;
      tbody.innerHTML = "";
      return;
    }

    emptyEl.hidden = true;
    scrollEl.hidden = false;

    const sorted = [...state.logs].sort((a, b) => b.date.localeCompare(a.date));
    tbody.innerHTML = sorted
      .map(
        (row) => `
          <tr>
            <td>${escapeHTML(row.date)}</td>
            <td>
              <strong>${escapeHTML(row.activity)}</strong>
              ${row.note ? `<span class="row-note">${escapeHTML(row.note)}</span>` : ""}
            </td>
            <td>${escapeHTML(row.teacher)}</td>
            <td class="num">${escapeHTML(row.slots)}</td>
            <td>
              <button type="button" class="btn-danger-link" data-del-log="${escapeHTML(row.id)}" aria-label="Padam rekod ${escapeHTML(row.activity)}">Padam</button>
            </td>
          </tr>
        `
      )
      .join("");

    tbody.querySelectorAll("[data-del-log]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.logs = state.logs.filter((x) => x.id !== btn.dataset.delLog);
        saveJSON(STORAGE_KEYS.logs, state.logs);
        renderLogs();
      });
    });
  }

  function initLogForm() {
    document.getElementById("log-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const errEl = document.getElementById("log-error");
      errEl.hidden = true;

      const date = document.getElementById("log-date").value;
      const slots = Number(document.getElementById("log-slots").value);
      const activity = document.getElementById("log-activity").value.trim();
      const teacher = document.getElementById("log-teacher").value.trim();
      const note = document.getElementById("log-note").value.trim();

      if (!date || !activity || !teacher || !Number.isInteger(slots) || slots < 1 || slots > 10) {
        errEl.textContent = "Sila lengkapkan tarikh, bilangan slot (1 hingga 10), aktiviti, dan nama guru.";
        errEl.hidden = false;
        return;
      }

      state.logs.push({
        id: `log-${Date.now()}`,
        date,
        slots,
        activity,
        teacher,
        note
      });

      const saved = saveJSON(STORAGE_KEYS.logs, state.logs);
      if (!saved) {
        errEl.textContent = "Gagal menyimpan ke storan pelayar. Sila muat turun CSV sebagai sandaran.";
        errEl.hidden = false;
      }

      e.target.reset();
      renderLogs();
    });
  }

  /* Photo Gallery (4 uploadable slots) */
  const lightboxDialog = document.getElementById("lightbox-dialog");
  let lastLightboxTrigger = null;

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    let uploadedCount = 0;

    grid.innerHTML = PHOTO_SLOTS.map((slot) => {
      const photo = state.photos[slot.id];
      if (photo && photo.dataUrl) uploadedCount += 1;

      const frameContent = photo && photo.dataUrl
        ? `<img src="${escapeHTML(photo.dataUrl)}" alt="${escapeHTML(photo.caption || slot.title)}" width="640" height="400">`
        : `<div class="photo-placeholder"><strong>Belum ada gambar dimuat naik</strong>${escapeHTML(slot.hint)}</div>`;

      return `
        <article class="photo-slot" data-slot="${escapeHTML(slot.id)}">
          <div class="photo-frame">${frameContent}</div>
          <div class="photo-body">
            <h3 class="photo-slot-title">${escapeHTML(slot.title)}</h3>
            <div class="field">
              <label for="cap-${escapeHTML(slot.id)}">Kapsyen &amp; tarikh gambar</label>
              <input type="text" id="cap-${escapeHTML(slot.id)}" value="${escapeHTML(photo ? photo.caption || "" : "")}" placeholder="Contoh: Sudut hadapan Bilik Komputer, Dis 2026">
            </div>
            <div class="photo-actions">
              <label class="file-label" for="file-${escapeHTML(slot.id)}">
                ${photo && photo.dataUrl ? "Tukar gambar" : "Muat naik gambar"}
                <input class="visually-hidden" type="file" accept="image/*" id="file-${escapeHTML(slot.id)}" data-upload-slot="${escapeHTML(slot.id)}">
              </label>
              ${photo && photo.dataUrl ? `<button type="button" class="btn btn-secondary btn-small" data-view-slot="${escapeHTML(slot.id)}">Lihat besar</button>` : ""}
              ${photo && photo.dataUrl ? `<button type="button" class="btn-danger-link" data-remove-slot="${escapeHTML(slot.id)}">Buang</button>` : ""}
            </div>
          </div>
        </article>
      `;
    }).join("");

    document.getElementById("photo-count").textContent = `${uploadedCount} / 4 gambar dimuat naik`;

    grid.querySelectorAll("[data-upload-slot]").forEach((input) => {
      input.addEventListener("change", (e) => handlePhotoUpload(input.dataset.uploadSlot, e.target.files[0]));
    });

    grid.querySelectorAll("[data-view-slot]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(btn.dataset.viewSlot, btn));
    });

    grid.querySelectorAll("[data-remove-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.photos[btn.dataset.removeSlot];
        saveJSON(STORAGE_KEYS.photos, state.photos);
        renderGallery();
        showBanner("gallery-feedback", "Gambar telah dibuang daripada slot ini.");
      });
    });

    PHOTO_SLOTS.forEach((slot) => {
      const capInput = document.getElementById(`cap-${slot.id}`);
      capInput.addEventListener("change", () => {
        state.photos[slot.id] = {
          ...(state.photos[slot.id] || {}),
          caption: capInput.value.trim()
        };
        saveJSON(STORAGE_KEYS.photos, state.photos);
      });
    });
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) {
        reject(new Error("Sila pilih fail gambar sahaja (JPG, PNG, WebP)."));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Fail gambar gagal dibaca."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Format gambar tidak dapat dipaparkan oleh pelayar."));
        img.onload = () => {
          const maxW = 1100;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoUpload(slotId, file) {
    if (!file) return;
    showBanner("gallery-feedback", `Sedang memproses gambar "${file.name}"...`);

    try {
      const dataUrl = await compressImage(file);
      const captionInput = document.getElementById(`cap-${slotId}`);
      const prevCaption = captionInput ? captionInput.value.trim() : "";
      const nextPhotos = {
        ...state.photos,
        [slotId]: {
          dataUrl,
          caption: prevCaption,
          fileName: file.name,
          updatedAt: new Date().toISOString().slice(0, 10)
        }
      };

      const saved = saveJSON(STORAGE_KEYS.photos, nextPhotos);
      if (!saved) {
        showBanner(
          "gallery-feedback",
          "Ruang storan pelayar penuh untuk menyimpan semua gambar secara kekal. Cuba gambar beresolusi lebih kecil atau buang gambar lama.",
          true
        );
        return;
      }

      state.photos = nextPhotos;
      renderGallery();
      showBanner("gallery-feedback", `Gambar "${file.name}" berjaya dimuat naik dan disimpan.`);
    } catch (err) {
      showBanner("gallery-feedback", err.message || "Gagal memuat naik gambar.", true);
    }
  }

  function openLightbox(slotId, trigger) {
    const photo = state.photos[slotId];
    const slot = PHOTO_SLOTS.find((s) => s.id === slotId);
    if (!photo || !photo.dataUrl) return;

    lastLightboxTrigger = trigger;
    document.getElementById("lightbox-title").textContent = slot ? slot.title : "Pratonton gambar";
    const img = document.getElementById("lightbox-img");
    img.src = photo.dataUrl;
    img.alt = photo.caption || (slot ? slot.title : "Gambar makmal komputer");
    document.getElementById("lightbox-caption").textContent = photo.caption || "Tiada kapsyen dimasukkan.";
    lightboxDialog.showModal();
  }

  function initLightbox() {
    document.getElementById("close-lightbox-dialog").addEventListener("click", () => {
      lightboxDialog.close();
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus();
      }
    });
    lightboxDialog.addEventListener("cancel", () => {
      setTimeout(() => {
        if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
          lastLightboxTrigger.focus();
        }
      }, 0);
    });
  }

  /* Export & Download helpers (real file downloads) */
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function csvCell(val) {
    const s = String(val ?? "");
    return `"${s.replaceAll('"', '""')}"`;
  }

  function initExports() {
    document.getElementById("print-btn").addEventListener("click", () => window.print());

    document.getElementById("export-json-btn").addEventListener("click", () => {
      const payload = {
        sekolah: "SJK(C) Choong Chee",
        kodSekolah: "BBC5027",
        dijanaPada: new Date().toISOString(),
        inventori: state.inventory,
        logTambahan: state.logs,
        bilanganGambarDimuatNaik: Object.values(state.photos).filter((p) => p && p.dataUrl).length
      };
      downloadFile("sandaran-ict-sjkccc-2025-2026.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
    });

    document.getElementById("export-inv-csv-btn").addEventListener("click", () => {
      const header = ["Peranti", "Lokasi", "Sumber/Pemilikan", "Direkod", "Berfungsi", "Catatan"];
      const rows = state.inventory.map((i) => [
        i.name,
        i.location,
        i.owner,
        i.total === null ? "Belum direkod" : i.total,
        i.working === null ? "Belum direkod" : i.working,
        i.note
      ]);
      const csv = [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
      downloadFile("inventori-ict-sjkccc-2026.csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
    });

    document.getElementById("export-log-csv-btn").addEventListener("click", () => {
      if (state.logs.length === 0) {
        const errEl = document.getElementById("log-error");
        errEl.textContent = "Tiada rekod log untuk dimuat turun lagi.";
        errEl.hidden = false;
        return;
      }
      const header = ["Tarikh", "Aktiviti", "Guru", "Slot (30 min)", "Minit", "Catatan"];
      const rows = state.logs.map((l) => [l.date, l.activity, l.teacher, l.slots, l.slots * 30, l.note]);
      const csv = [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
      downloadFile("log-penggunaan-tambahan-bilik-ict.csv", "\uFEFF" + csv, "text/csv;charset=utf-8");
    });
  }

  /* Bind controls */
  function initControls() {
    document.querySelectorAll("[data-schedule]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scheduleId = btn.dataset.schedule;
        renderScheduleSection();
      });
    });

    document.getElementById("denom-select").addEventListener("change", (e) => {
      state.denom = Number(e.target.value);
      renderScheduleSection();
    });

    document.querySelectorAll(".filter-loc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.locFilter = btn.dataset.loc;
        document.querySelectorAll(".filter-loc-btn").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderInventoryTable();
      });
    });

    document.getElementById("inv-search").addEventListener("input", (e) => {
      state.invSearch = e.target.value;
      renderInventoryTable();
    });

    document.getElementById("reset-inv-btn").addEventListener("click", () => {
      state.inventory = structuredClone(DEFAULT_INVENTORY);
      saveJSON(STORAGE_KEYS.inventory, state.inventory);
      state.locFilter = "semua";
      state.invSearch = "";
      document.getElementById("inv-search").value = "";
      document.querySelectorAll(".filter-loc-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.loc === "semua"));
      });
      renderInventoryTable();
      showBanner("inv-feedback", "Inventori dikembalikan kepada data asal folder ICT 2026.");
    });
  }

  /* Boot */
  initTheme();
  initMobileNav();
  initControls();
  initDeviceDialog();
  initLogForm();
  initLightbox();
  initExports();
  renderScheduleSection();
  renderInventoryTable();
  renderEvidencePrograms();
  renderLogs();
  renderGallery();
})();
