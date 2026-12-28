// ChampLens Interactive Showcase Controller (Zero Dependencies)
// Strictly original abstract strategy unit/skill/item data — zero third-party IP.
(function () {
  var state = {
    mode: "android",
    scarf: false,
    tailwind: false,
    trickroom: false,
    selectedFoeId: "drake",
    selectedMoveIdx: 0,
    scrcpyConnected: false
  };

  var ALLY_ACTIVE = { id: "wyvern", nameKey: "unit.wyvern", baseSpd: 167 };

  var MOVES = [
    { id: "m1", nameKey: "move.m1", prio: false },
    { id: "m2", nameKey: "move.m2", prio: false },
    { id: "m3", nameKey: "move.m3", prio: false },
    { id: "m4", nameKey: "move.m4", prio: true }
  ];

  var FOES = [
    {
      id: "drake",
      idx: "01",
      nameKey: "foe.drake",
      statusKey: "desk.stActive",
      statusCls: "onfield",
      baseSpd: 155,
      mults: [
        { k: "mult.rock4x", c: "mult-4x" },
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.elec2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" }
      ],
      rolls: [
        { range: "79–94%", koKey: "roll.ko2", noteKey: "rec.drakeM1" },
        { range: "0%", koKey: "roll.imm", noteKey: "rec.immNote" },
        { range: "44–52%", koKey: "roll.ko3", noteKey: "rec.neutralNote" },
        { range: "21–25%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.regen", pct: "58.2%", w: 58 },
        { k: "item.vest", pct: "23.3%", w: 23 },
        { k: "item.berry", pct: "7.3%", w: 10 }
      ],
      spreadKey: "inf.drakeSpread",
      eotKey: "eot.drake"
    },
    {
      id: "owl",
      idx: "02",
      nameKey: "foe.owl",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 134,
      mults: [
        { k: "mult.rock4x", c: "mult-4x" },
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.steel2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" }
      ],
      rolls: [
        { range: "106–125%", koKey: "roll.ko1", noteKey: "rec.owlM1" },
        { range: "0%", koKey: "roll.imm", noteKey: "rec.immNote" },
        { range: "52–61%", koKey: "roll.ko2", noteKey: "rec.neutralNote" },
        { range: "28–34%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.boots", pct: "64.0%", w: 64 },
        { k: "item.sash", pct: "21.5%", w: 22 },
        { k: "item.berry", pct: "9.1%", w: 11 }
      ],
      spreadKey: "inf.owlSpread",
      eotKey: "eot.neutral"
    },
    {
      id: "fox",
      idx: "03",
      nameKey: "foe.foxVerify",
      cleanNameKey: "foe.fox",
      statusKey: "desk.stVerify",
      statusCls: "",
      verify: true,
      baseSpd: 172,
      mults: [
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.fire05", c: "mult-res" }
      ],
      rolls: [
        { range: "34–41%", koKey: "roll.ko3", noteKey: "rec.neutralNote" },
        { range: "88–104%", koKey: "roll.ko1r", noteKey: "rec.foxM2" },
        { range: "62–73%", koKey: "roll.ko2", noteKey: "rec.neutralNote" },
        { range: "31–37%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.sash", pct: "51.4%", w: 51 },
        { k: "item.orb", pct: "29.8%", w: 30 },
        { k: "item.boots", pct: "12.0%", w: 14 }
      ],
      spreadKey: "inf.foxSpread",
      eotKey: "eot.neutral"
    },
    {
      id: "golem",
      idx: "04",
      nameKey: "foe.golem",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 92,
      mults: [
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.elec0", c: "mult-imm" }
      ],
      rolls: [
        { range: "68–81%", koKey: "roll.ko2", noteKey: "rec.golemM1" },
        { range: "74–88%", koKey: "roll.ko2", noteKey: "rec.golemM1" },
        { range: "22–27%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "12–15%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.regen", pct: "61.7%", w: 62 },
        { k: "item.vest", pct: "24.9%", w: 25 },
        { k: "item.helm", pct: "8.4%", w: 11 }
      ],
      spreadKey: "inf.golemSpread",
      eotKey: "eot.drake"
    },
    {
      id: "serpent",
      idx: "05",
      nameKey: "foe.serpent",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 121,
      mults: [
        { k: "mult.elec2x", c: "mult-2x" },
        { k: "mult.grass2x", c: "mult-2x" },
        { k: "mult.fire05", c: "mult-res" },
        { k: "mult.water05", c: "mult-res" }
      ],
      rolls: [
        { range: "29–35%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "54–64%", koKey: "roll.ko2", noteKey: "rec.serpentM2" },
        { range: "58–69%", koKey: "roll.ko2", noteKey: "rec.serpentM2" },
        { range: "14–17%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.regen", pct: "54.6%", w: 55 },
        { k: "item.berry", pct: "27.1%", w: 27 },
        { k: "item.helm", pct: "11.8%", w: 14 }
      ],
      spreadKey: "inf.serpentSpread",
      eotKey: "eot.drake"
    },
    {
      id: "raven",
      idx: "06",
      nameKey: "foe.raven",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 184,
      mults: [
        { k: "mult.ice2x", c: "mult-2x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" },
        { k: "mult.steel05", c: "mult-res" }
      ],
      rolls: [
        { range: "86–101%", koKey: "roll.ko1r", noteKey: "rec.ravenM1" },
        { range: "0%", koKey: "roll.imm", noteKey: "rec.immNote" },
        { range: "39–46%", koKey: "roll.ko3", noteKey: "rec.neutralNote" },
        { range: "48–57%", koKey: "roll.prio2", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.orb", pct: "46.5%", w: 47 },
        { k: "item.boots", pct: "33.2%", w: 33 },
        { k: "item.sash", pct: "14.1%", w: 16 }
      ],
      spreadKey: "inf.ravenSpread",
      eotKey: "eot.neutral"
    }
  ];

  function t(key, fallback) {
    if (window.CHAMPLENS_T && window.CHAMPLENS_T[key] !== undefined) {
      return window.CHAMPLENS_T[key];
    }
    return fallback;
  }

  function calcAllySpeed(baseSpd) {
    var spd = baseSpd;
    if (state.scarf) spd = Math.floor(spd * 1.5);
    if (state.tailwind) spd = spd * 2;
    return spd;
  }

  function renderAndroidOverlay() {
    var overlaySlots = [
      { id: "slot1", base: 155 },
      { id: "slot2", base: 134 },
      { id: "slot3", base: 121 }
    ];
    var refSpd = calcAllySpeed(152);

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
    var foe = FOES.find(function (f) { return f.id === state.selectedFoeId; }) || FOES[0];
    var foeCleanName = t(foe.cleanNameKey || foe.nameKey, foe.id);

    // 1. Update 6-slot opponent deck list active state
    document.querySelectorAll(".foe-slot-btn[data-foe]").forEach(function (btn) {
      btn.classList.toggle("selected", btn.getAttribute("data-foe") === foe.id);
    });

    // 2. Update 2x2 Move Trial cards
    MOVES.forEach(function (mv, idx) {
      var card = document.querySelector('.move-card[data-move-idx="' + idx + '"]');
      var rollData = foe.rolls[idx] || foe.rolls[0];
      if (card) {
        card.classList.toggle("selected", idx === state.selectedMoveIdx);
        var rollEl = card.querySelector(".move-roll");
        if (rollEl) {
          rollEl.textContent = rollData.range + " · " + t(rollData.koKey, "");
        }
      }
    });

    // 3. Update Center Target Banner & Right Build Inference
    var targetBanner = document.getElementById("ck-vs-target");
    if (targetBanner) targetBanner.textContent = foeCleanName + " (SPD " + foe.baseSpd + ")";

    var inspName = document.getElementById("insp-name");
    if (inspName) inspName.textContent = foeCleanName;

    var multsEl = document.getElementById("insp-mults");
    if (multsEl) {
      multsEl.innerHTML = foe.mults.map(function (m) {
        return '<span class="mult-chip ' + m.c + '">' + t(m.k, m.k) + "</span>";
      }).join("");
    }

    var itemsEl = document.getElementById("insp-items");
    if (itemsEl) {
      itemsEl.innerHTML = foe.items.map(function (it) {
        return (
          '<div class="infer-row">' +
          '<div class="infer-row-top"><span>' + t(it.k, it.k) + '</span><span class="infer-pct">' + it.pct + "</span></div>" +
          '<div class="infer-track"><div class="infer-fill" style="width:' + it.w + '%"></div></div>' +
          "</div>"
        );
      }).join("");
    }

    var spreadEl = document.getElementById("insp-spread");
    if (spreadEl) spreadEl.textContent = t(foe.spreadKey, "");

    // 4. Update Left Column Turn Simulation & Speed Line
    var chosenMove = MOVES[state.selectedMoveIdx] || MOVES[0];
    var chosenRoll = foe.rolls[state.selectedMoveIdx] || foe.rolls[0];

    var recMoveEl = document.getElementById("ck-rec-move");
    var recDmgEl = document.getElementById("ck-rec-dmg");
    var recNoteEl = document.getElementById("ck-rec-note");
    if (recMoveEl) recMoveEl.textContent = t(chosenMove.nameKey, chosenMove.id);
    if (recDmgEl) recDmgEl.textContent = chosenRoll.range + " · " + t(chosenRoll.koKey, "");
    if (recNoteEl) recNoteEl.textContent = t(chosenRoll.noteKey, "");

    var allySpd = calcAllySpeed(ALLY_ACTIVE.baseSpd);
    var foeSpd = foe.baseSpd;
    var allyFirst = chosenMove.prio ? true : (state.trickroom ? allySpd < foeSpd : allySpd > foeSpd);
    var isTie = !chosenMove.prio && allySpd === foeSpd;

    var spdLineEl = document.getElementById("ck-spd-line");
    if (spdLineEl) {
      var orderText = isTie
        ? t("dyn.spdTie", "50% Speed Tie")
        : (allyFirst ? t("dyn.allyFirst", "Ally Moves 1st (100%)") : t("dyn.foeFirst", "Opp Moves 1st"));
      spdLineEl.textContent =
        t("dyn.ally", "ALLY") + " " + allySpd + " vs " +
        t("dyn.foe", "OPP") + " " + foeSpd + " · " + orderText;
    }

    var eotEl = document.getElementById("ck-eot-val");
    if (eotEl) eotEl.textContent = t(foe.eotKey, "");

    // 5. Update scrcpy button state
    var scrcpyBtn = document.getElementById("scrcpy-demo-btn");
    if (scrcpyBtn) {
      scrcpyBtn.classList.toggle("connected", state.scrcpyConnected);
      scrcpyBtn.textContent = state.scrcpyConnected
        ? t("desk.scrcpyDocked", "scrcpy Auto-Docked ✓")
        : t("desk.scrcpyBtn", "Launch scrcpy");
    }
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
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-mode"));
      });
    });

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

    document.querySelectorAll(".foe-slot-btn[data-foe]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.selectedFoeId = btn.getAttribute("data-foe");
        // Pick optimal default move against this target
        state.selectedMoveIdx = (state.selectedFoeId === "fox" || state.selectedFoeId === "serpent") ? 1 : 0;
        renderDesktopCompanion();
      });
    });

    document.querySelectorAll(".move-card[data-move-idx]").forEach(function (card) {
      card.addEventListener("click", function () {
        state.selectedMoveIdx = parseInt(card.getAttribute("data-move-idx"), 10) || 0;
        renderDesktopCompanion();
      });
    });

    var scrcpyBtn = document.getElementById("scrcpy-demo-btn");
    if (scrcpyBtn) {
      scrcpyBtn.addEventListener("click", function () {
        state.scrcpyConnected = !state.scrcpyConnected;
        renderDesktopCompanion();
      });
    }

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

    window.CHAMPLENS_ON_LANG_CHANGE = function () {
      renderAll();
    };

    // Live Desktop Screenshots Lightbox
    var lightbox = document.getElementById("shot-lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbCaption = document.getElementById("lb-caption");
    var lbCounter = document.getElementById("lb-counter");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    var shotCards = Array.prototype.slice.call(document.querySelectorAll(".shot-card"));
    var activeShotIdx = -1;

    function showShot(idx) {
      if (!lightbox || !shotCards.length) return;
      activeShotIdx = (idx + shotCards.length) % shotCards.length;
      var card = shotCards[activeShotIdx];
      var img = card.querySelector("img");
      var h3 = card.querySelector("h3");
      var p = card.querySelector("p");
      if (lbImg && img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
      }
      if (lbTitle) lbTitle.textContent = h3 ? h3.textContent : "";
      if (lbCaption) lbCaption.textContent = p ? p.textContent : "";
      if (lbCounter) lbCounter.textContent = (activeShotIdx + 1) + " / " + shotCards.length;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      activeShotIdx = -1;
      document.body.style.overflow = "";
    }

    if (lightbox && shotCards.length) {
      document.querySelectorAll("[data-shot-index]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          showShot(parseInt(btn.getAttribute("data-shot-index"), 10) || 0);
        });
      });
      lightbox.querySelectorAll("[data-lb-close]").forEach(function (el) {
        el.addEventListener("click", closeLightbox);
      });
      if (lbPrev) lbPrev.addEventListener("click", function () { showShot(activeShotIdx - 1); });
      if (lbNext) lbNext.addEventListener("click", function () { showShot(activeShotIdx + 1); });
      document.addEventListener("keydown", function (e) {
        if (lightbox.hidden) return;
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") showShot(activeShotIdx - 1);
        else if (e.key === "ArrowRight") showShot(activeShotIdx + 1);
      });
    }

    renderAll();
  });
})();
