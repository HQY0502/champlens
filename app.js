// ChampLens Interactive Showcase Controller (Zero Dependencies)
(function () {
  var state = {
    mode: "android",
    scarf: false,
    tailwind: false,
    trickroom: false,
    selectedFoeId: "drake"
  };

  // Strictly original abstract strategy unit data (no third-party IP)
  var ALLIES = [
    { id: "wyvern", nameKey: "unit.wyvern", baseSpd: 167, side: "ally" },
    { id: "lynx", nameKey: "unit.lynx", baseSpd: 148, side: "ally" },
    { id: "stag", nameKey: "unit.stag", baseSpd: 152, side: "ally" }
  ];

  var FOES = [
    {
      id: "drake",
      nameKey: "foe.drake",
      baseSpd: 155,
      types: [{ k: "tag.fire", c: "tag-fire" }, { k: "tag.wind", c: "tag-wind" }],
      mults: [
        { k: "mult.rock4x", c: "mult-4x" },
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.elec2x", c: "mult-2x" },
        { k: "mult.grass025", c: "mult-res" },
        { k: "mult.ground0", c: "mult-imm" }
      ],
      koPct: 84,
      koRange: "79.4% – 93.8%",
      koNoteKey: "ko.drakeNote"
    },
    {
      id: "owl",
      nameKey: "foe.owl",
      baseSpd: 134,
      types: [{ k: "tag.ice", c: "tag-ice" }, { k: "tag.wind", c: "tag-wind" }],
      mults: [
        { k: "mult.rock4x", c: "mult-4x" },
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.steel2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" }
      ],
      koPct: 100,
      koRange: "106.2% – 125.0%",
      koNoteKey: "ko.owlNote"
    },
    {
      id: "fox",
      nameKey: "foe.fox",
      baseSpd: 172,
      types: [{ k: "tag.fire", c: "tag-fire" }, { k: "tag.dark", c: "tag-dark" }],
      mults: [
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.fire05", c: "mult-res" }
      ],
      koPct: 68,
      koRange: "62.5% – 73.6%",
      koNoteKey: "ko.foxNote"
    },
    {
      id: "golem",
      nameKey: "foe.golem",
      baseSpd: 92,
      types: [{ k: "tag.steel", c: "tag-steel" }, { k: "tag.terra", c: "tag-terra" }],
      mults: [
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.elec0", c: "mult-imm" }
      ],
      koPct: 54,
      koRange: "48.1% – 57.2%",
      koNoteKey: "ko.golemNote"
    },
    {
      id: "serpent",
      nameKey: "foe.serpent",
      baseSpd: 121,
      types: [{ k: "tag.water", c: "tag-water" }],
      mults: [
        { k: "mult.elec2x", c: "mult-2x" },
        { k: "mult.grass2x", c: "mult-2x" },
        { k: "mult.fire05", c: "mult-res" },
        { k: "mult.water05", c: "mult-res" }
      ],
      koPct: 76,
      koRange: "71.8% – 84.5%",
      koNoteKey: "ko.serpentNote"
    },
    {
      id: "raven",
      nameKey: "foe.raven",
      baseSpd: 184,
      types: [{ k: "tag.elec", c: "tag-elec" }, { k: "tag.wind", c: "tag-wind" }],
      mults: [
        { k: "mult.ice2x", c: "mult-2x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" },
        { k: "mult.steel05", c: "mult-res" }
      ],
      koPct: 91,
      koRange: "86.0% – 101.2%",
      koNoteKey: "ko.ravenNote"
    }
  ];

  function t(key, fallback) {
    if (window.CHAMPLENS_T && window.CHAMPLENS_T[key] !== undefined) {
      return window.CHAMPLENS_T[key];
    }
    return fallback;
  }

  function calcEffectiveSpeed(unit) {
    var spd = unit.baseSpd;
    // Apply field toggles to Ally side for speed-control comparison demo
    if (unit.side === "ally") {
      if (state.scarf) spd = Math.floor(spd * 1.5);
      if (state.tailwind) spd = spd * 2;
    }
    return spd;
  }

  function renderAndroidOverlay() {
    var overlaySlots = [
      { id: "slot1", base: 155, weakKey: "mock.weak1", cls: "spd-fast" },
      { id: "slot2", base: 134, weakKey: "mock.weak2", cls: "spd-warn" },
      { id: "slot3", base: 121, weakKey: "mock.weak3", cls: "spd-fast" }
    ];
    // Compare against Ally reference speed 152 (Tidal Stag)
    var refBase = 152;
    var refSpd = refBase;
    if (state.scarf) refSpd = Math.floor(refSpd * 1.5);
    if (state.tailwind) refSpd = refSpd * 2;

    overlaySlots.forEach(function (slot) {
      var spdEl = document.getElementById("and-" + slot.id + "-spd");
      if (!spdEl) return;

      var foeSpd = slot.base;
      var diff = refSpd - foeSpd;
      var allyMovesFirst = state.trickroom ? refSpd < foeSpd : refSpd > foeSpd;
      var isTie = refSpd === foeSpd;

      var statusText;
      if (isTie) {
        statusText = t("dyn.tie", "Tie");
        spdEl.className = "os-spd spd-warn";
      } else if (allyMovesFirst) {
        statusText = t("dyn.outspeed", "You 1st");
        spdEl.className = "os-spd spd-fast";
      } else {
        statusText = t("dyn.slower", "Opp 1st");
        spdEl.className = "os-spd spd-slow";
      }
      var sign = diff > 0 ? "+" : "";
      spdEl.textContent = "SPD " + foeSpd + " (" + statusText + " · " + sign + diff + ")";
    });

    var badge = document.getElementById("android-field-state");
    if (badge) {
      var active = [];
      if (state.scarf) active.push(t("field.scarfShort", "Scarf 1.5×"));
      if (state.tailwind) active.push(t("field.twShort", "Tailwind 2×"));
      if (state.trickroom) active.push(t("field.trShort", "Trick Room"));
      badge.textContent = active.length ? active.join(" · ") : t("field.baseShort", "Base Speeds");
    }
  }

  function renderDesktopCompanion() {
    // 1. Update ROI selected state
    document.querySelectorAll(".roi-cell[data-foe]").forEach(function (cell) {
      var id = cell.getAttribute("data-foe");
      cell.classList.toggle("selected", id === state.selectedFoeId);
    });

    // 2. Render selected foe inspector
    var foe = FOES.find(function (f) { return f.id === state.selectedFoeId; }) || FOES[0];
    var nameEl = document.getElementById("insp-name");
    var typesEl = document.getElementById("insp-types");
    var multsEl = document.getElementById("insp-mults");
    var spdEl = document.getElementById("insp-spd");
    var koFill = document.getElementById("ko-bar-fill");
    var koRange = document.getElementById("ko-range");
    var koNote = document.getElementById("ko-note");
    var koTarget = document.getElementById("ko-target");

    if (nameEl) nameEl.textContent = t(foe.nameKey, foe.id);
    if (spdEl) spdEl.textContent = "SPD " + foe.baseSpd;
    if (typesEl) {
      typesEl.innerHTML = foe.types.map(function (tp) {
        return '<span class="tag ' + tp.c + '">' + t(tp.k, tp.k) + "</span>";
      }).join("");
    }
    if (multsEl) {
      multsEl.innerHTML = foe.mults.map(function (m) {
        return '<span class="mult-chip ' + m.c + '">' + t(m.k, m.k) + "</span>";
      }).join("");
    }
    if (koFill) koFill.style.width = Math.min(100, foe.koPct) + "%";
    if (koRange) koRange.textContent = foe.koRange;
    if (koNote) koNote.textContent = t(foe.koNoteKey, "Estimated roll");
    if (koTarget) koTarget.textContent = t(foe.nameKey, foe.id);

    // 3. Render live sorted speed ladder (Top 6 combined)
    var ladderEl = document.getElementById("speed-ladder");
    if (!ladderEl) return;

    var combined = [];
    ALLIES.forEach(function (a) {
      combined.push({
        name: t(a.nameKey, a.id),
        side: "ally",
        spd: calcEffectiveSpeed(a)
      });
    });
    FOES.slice(0, 3).forEach(function (f) {
      combined.push({
        name: t(f.nameKey, f.id),
        side: "foe",
        spd: f.baseSpd
      });
    });

    combined.sort(function (a, b) {
      return state.trickroom ? a.spd - b.spd : b.spd - a.spd;
    });

    var allyLabel = t("dyn.ally", "ALLY");
    var foeLabel = t("dyn.foe", "OPP");

    ladderEl.innerHTML = combined.map(function (row, idx) {
      return (
        '<div class="ladder-row ' + row.side + '">' +
        '<span class="ladder-rank">#' + (idx + 1) + "</span>" +
        '<span class="ladder-name">' + row.name + "</span>" +
        '<span class="ladder-side ' + row.side + '">' + (row.side === "ally" ? allyLabel : foeLabel) + "</span>" +
        '<span class="ladder-spd">' + row.spd + "</span>" +
        "</div>"
      );
    }).join("");
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      var active = btn.getAttribute("data-mode") === nextMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.getAttribute("data-panel") === nextMode);
    });
    document.querySelectorAll(".platform-mini-card[data-jump-mode]").forEach(function (card) {
      card.classList.toggle("active", card.getAttribute("data-jump-mode") === nextMode);
    });
  }

  function syncFieldButtons() {
    document.querySelectorAll(".field-btn[data-field]").forEach(function (btn) {
      var f = btn.getAttribute("data-field");
      if (f === "base") {
        var noneActive = !state.scarf && !state.tailwind && !state.trickroom;
        btn.classList.toggle("active", noneActive);
      } else {
        btn.classList.toggle("active", Boolean(state[f]));
      }
    });
  }

  function renderAll() {
    syncFieldButtons();
    renderAndroidOverlay();
    renderDesktopCompanion();
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Mode tab buttons
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-mode"));
      });
    });

    // Hero mini-cards switch mode & smoothly scroll to workbench
    document.querySelectorAll(".platform-mini-card[data-jump-mode]").forEach(function (card) {
      card.addEventListener("click", function () {
        var targetMode = card.getAttribute("data-jump-mode");
        setMode(targetMode);
        var eco = document.getElementById("ecosystem");
        if (eco) {
          eco.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Field condition toggles (Base / Scarf / Tailwind / Trick Room)
    document.querySelectorAll(".field-btn[data-field]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-field");
        if (f === "base") {
          state.scarf = false;
          state.tailwind = false;
          state.trickroom = false;
        } else {
          state[f] = !state[f];
        }
        renderAll();
      });
    });

    // Clickable 6v6 opponent roster in Desktop Companion preview
    document.querySelectorAll(".roi-cell[data-foe]").forEach(function (cell) {
      cell.addEventListener("click", function () {
        state.selectedFoeId = cell.getAttribute("data-foe");
        renderDesktopCompanion();
      });
    });

    // Mobile nav toggle
    var menuBtn = document.getElementById("menu-toggle");
    var mobileMenu = document.getElementById("mobile-menu");
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", function () {
        var isOpen = mobileMenu.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      mobileMenu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileMenu.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Hook for i18n language switches
    window.CHAMPLENS_ON_LANG_CHANGE = function () {
      renderAll();
    };

    renderAll();
  });
})();
