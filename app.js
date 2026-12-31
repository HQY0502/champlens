// ChampLens Interactive Showcase Controller (Zero Dependencies)
// Authentic Lv.50 0–32 SP matchup, speed-tier, and 4-move damage rolls matching real ChampLens captures.
(function () {
  var state = {
    mode: "desktop",
    scarf: false,
    tailwind: false,
    trickroom: false,
    selectedFoeId: "metagross",
    selectedMoveIdx: 0,
    scrcpyConnected: false
  };

  // Active Ally: Mamoswine (Adamant 2/32/0/0/0/32 -> 187 HP, 200 Atk, 132 Spe at Lv.50)
  var ALLY_ACTIVE = { id: "mamoswine", nameKey: "unit.mamoswine", baseSpd: 132 };

  var MOVES = [
    { id: "m1", nameKey: "move.m1", prio: false }, // Earthquake
    { id: "m2", nameKey: "move.m2", prio: false }, // Icicle Crash
    { id: "m3", nameKey: "move.m3", prio: false }, // Rock Slide
    { id: "m4", nameKey: "move.m4", prio: true }   // Ice Shard (+1)
  ];

  var FOES = [
    {
      id: "metagross",
      idx: "01",
      nameKey: "foe.metagross",
      statusKey: "desk.stActive",
      statusCls: "onfield",
      baseSpd: 178,
      mults: [
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.ghost2x", c: "mult-2x" },
        { k: "mult.dark2x", c: "mult-2x" }
      ],
      rolls: [
        { range: "85–101%", koKey: "roll.ko1r6", noteKey: "rec.metaM1" },
        { range: "18–22%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "11–14%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "8–10%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.metagrossite", pct: "62.4%", w: 62 },
        { k: "item.weakpolicy", pct: "21.8%", w: 22 },
        { k: "item.vest", pct: "11.5%", w: 12 }
      ],
      spreadKey: "inf.metaSpread",
      eotKey: "eot.neutral"
    },
    {
      id: "salamence",
      idx: "02",
      nameKey: "foe.salamence",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 167,
      mults: [
        { k: "mult.ice4x", c: "mult-4x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.fairy2x", c: "mult-2x" },
        { k: "mult.ground0", c: "mult-imm" }
      ],
      rolls: [
        { range: "0%", koKey: "roll.imm", noteKey: "rec.immNote" },
        { range: "168–198%", koKey: "roll.ko1", noteKey: "rec.salaM2" },
        { range: "64–76%", koKey: "roll.ko2", noteKey: "rec.neutralNote" },
        { range: "84–100%", koKey: "roll.prio1r", noteKey: "rec.salaM4" }
      ],
      items: [
        { k: "item.boots", pct: "44.0%", w: 44 },
        { k: "item.orb", pct: "28.4%", w: 28 },
        { k: "item.sitrus", pct: "16.2%", w: 16 }
      ],
      spreadKey: "inf.salaSpread",
      eotKey: "eot.neutral"
    },
    {
      id: "gholdengo",
      idx: "03",
      nameKey: "foe.gholdengoVerify",
      cleanNameKey: "foe.gholdengo",
      statusKey: "desk.stVerify",
      statusCls: "",
      verify: true,
      baseSpd: 149,
      mults: [
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.fire2x", c: "mult-2x" },
        { k: "mult.dark2x", c: "mult-2x" },
        { k: "mult.normal0", c: "mult-imm" }
      ],
      rolls: [
        { range: "98–116%", koKey: "roll.ko1r87", noteKey: "rec.gholdM1" },
        { range: "26–31%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "16–19%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "12–15%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.scarf", pct: "41.5%", w: 42 },
        { k: "item.leftovers", pct: "30.2%", w: 30 },
        { k: "item.balloon", pct: "19.8%", w: 20 }
      ],
      spreadKey: "inf.gholdSpread",
      eotKey: "eot.leftovers"
    },
    {
      id: "hippowdon",
      idx: "04",
      nameKey: "foe.hippowdon",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 67,
      mults: [
        { k: "mult.ice2x", c: "mult-2x" },
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.grass2x", c: "mult-2x" },
        { k: "mult.elec0", c: "mult-imm" }
      ],
      rolls: [
        { range: "36–43%", koKey: "roll.ko3", noteKey: "rec.neutralNote" },
        { range: "62–74%", koKey: "roll.ko2", noteKey: "rec.hippoM2" },
        { range: "14–17%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "29–35%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.sitrus", pct: "56.4%", w: 56 },
        { k: "item.helmet", pct: "28.1%", w: 28 },
        { k: "item.leftovers", pct: "11.2%", w: 12 }
      ],
      spreadKey: "inf.hippoSpread",
      eotKey: "eot.sand"
    },
    {
      id: "primarina",
      idx: "05",
      nameKey: "foe.primarina",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 82,
      mults: [
        { k: "mult.elec2x", c: "mult-2x" },
        { k: "mult.grass2x", c: "mult-2x" },
        { k: "mult.poison2x", c: "mult-2x" },
        { k: "mult.dragon0", c: "mult-imm" }
      ],
      rolls: [
        { range: "58–69%", koKey: "roll.ko2", noteKey: "rec.primaM1" },
        { range: "25–30%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "29–35%", koKey: "roll.ko3", noteKey: "rec.neutralNote" },
        { range: "12–15%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.vest", pct: "47.8%", w: 48 },
        { k: "item.sitrus", pct: "29.5%", w: 30 },
        { k: "item.leftovers", pct: "14.1%", w: 15 }
      ],
      spreadKey: "inf.primaSpread",
      eotKey: "eot.neutral"
    },
    {
      id: "cinderace",
      idx: "06",
      nameKey: "foe.cinderace",
      statusKey: "desk.stUnseen",
      statusCls: "",
      baseSpd: 188,
      mults: [
        { k: "mult.water2x", c: "mult-2x" },
        { k: "mult.ground2x", c: "mult-2x" },
        { k: "mult.rock2x", c: "mult-2x" },
        { k: "mult.fire05", c: "mult-res" }
      ],
      rolls: [
        { range: "112–132%", koKey: "roll.ko1", noteKey: "rec.cinderM1" },
        { range: "38–45%", koKey: "roll.res", noteKey: "rec.neutralNote" },
        { range: "74–88%", koKey: "roll.ko2", noteKey: "rec.neutralNote" },
        { range: "18–22%", koKey: "roll.prio", noteKey: "rec.prioNote" }
      ],
      items: [
        { k: "item.sash", pct: "48.5%", w: 49 },
        { k: "item.boots", pct: "31.2%", w: 31 },
        { k: "item.orb", pct: "14.6%", w: 15 }
      ],
      spreadKey: "inf.cinderSpread",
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
      { id: "slot1", base: 167 }, // Salamence
      { id: "slot2", base: 149 }, // Gholdengo
      { id: "slot3", base: 82 }   // Primarina
    ];
    // Reference Ally: Charizard (Neutral 32 SP -> SPD 152)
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
        // Pick optimal super-effective default move against each Pokémon
        state.selectedMoveIdx = (state.selectedFoeId === "salamence" || state.selectedFoeId === "hippowdon") ? 1 : 0;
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
      if (qrModal && !qrModal.hidden && activeQrType) {
        openQrModal(activeQrType);
      }
    };

    // QR Code Modal (WeChat Appreciation Code / QQ Group)
    var qrModal = document.getElementById("qr-modal");
    var qrImg = document.getElementById("qr-modal-img");
    var qrTitle = document.getElementById("qr-modal-title");
    var qrDesc = document.getElementById("qr-modal-desc");
    var qrQqRow = document.getElementById("qr-qq-copy-row");
    var qrQqNumText = document.getElementById("qr-qq-num-text");
    var qrCopyBtn = document.getElementById("qr-copy-btn");
    var activeQrType = "";
    var copyResetTimer = null;

    function openQrModal(type) {
      if (!qrModal || !qrImg || !qrTitle || !qrDesc) return;
      var cfg = window.CHAMPLENS_CONFIG || {};
      activeQrType = type === "qq" ? "qq" : "wechat";

      if (activeQrType === "qq") {
        var qqNum = (cfg.qqGroupNumber || "1139679839").trim();
        qrImg.src = cfg.qqQrImage || "assets/brand/qq-group-qr.png?v=20261230b";
        qrImg.alt = t("modal.qqTitle", "ChampLens QQ Group");
        qrTitle.textContent = t("modal.qqTitle", "ChampLens QQ Group");
        qrDesc.textContent = t("modal.qqDesc", "Scan with QQ to join, or copy the Group ID above to search in QQ.");
        if (qrQqNumText) qrQqNumText.textContent = qqNum;
        if (qrQqRow) qrQqRow.hidden = !qqNum;
        if (qrCopyBtn) {
          qrCopyBtn.classList.remove("copied");
          qrCopyBtn.textContent = t("modal.copyQq", "Copy Group ID");
        }
      } else {
        qrImg.src = cfg.wechatQrImage || "assets/brand/wechat-reward-qr.png?v=20261230b";
        qrImg.alt = t("modal.wechatTitle", "WeChat Appreciation Code");
        qrTitle.textContent = t("modal.wechatTitle", "WeChat Appreciation Code");
        qrDesc.textContent = t("modal.wechatDesc", "Open WeChat \"Scan\" and scan the code above. Thank you for supporting ChampLens!");
        if (qrQqRow) qrQqRow.hidden = true;
      }

      qrModal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeQrModal() {
      if (!qrModal) return;
      qrModal.hidden = true;
      activeQrType = "";
      document.body.style.overflow = "";
    }

    if (qrModal) {
      document.addEventListener("click", function (e) {
        var trigger = e.target.closest("[data-open-modal]");
        if (!trigger) return;
        var mType = trigger.getAttribute("data-open-modal");
        if (mType === "wechat" || mType === "qq") {
          e.preventDefault();
          openQrModal(mType);
        }
      });

      qrModal.querySelectorAll("[data-qr-close]").forEach(function (el) {
        el.addEventListener("click", closeQrModal);
      });

      if (qrCopyBtn) {
        qrCopyBtn.addEventListener("click", function () {
          var cfg = window.CHAMPLENS_CONFIG || {};
          var qqNum = (cfg.qqGroupNumber || "1139679839").trim();
          function markCopied() {
            qrCopyBtn.classList.add("copied");
            qrCopyBtn.textContent = t("modal.copied", "Copied ✓");
            if (copyResetTimer) clearTimeout(copyResetTimer);
            copyResetTimer = setTimeout(function () {
              qrCopyBtn.classList.remove("copied");
              qrCopyBtn.textContent = t("modal.copyQq", "Copy Group ID");
            }, 1800);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(qqNum).then(markCopied).catch(function () {
              var ta = document.createElement("textarea");
              ta.value = qqNum;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              try { document.execCommand("copy"); } catch (err) {}
              document.body.removeChild(ta);
              markCopied();
            });
          } else {
            var ta = document.createElement("textarea");
            ta.value = qqNum;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch (err) {}
            document.body.removeChild(ta);
            markCopied();
          }
        });
      }

      document.addEventListener("keydown", function (e) {
        if (!qrModal.hidden && e.key === "Escape") {
          closeQrModal();
        }
      });
    }

    // Live Real-Device Screenshots Filter & Lightbox
    var lightbox = document.getElementById("shot-lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbCaption = document.getElementById("lb-caption");
    var lbCounter = document.getElementById("lb-counter");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    var allShotCards = Array.prototype.slice.call(document.querySelectorAll(".shot-card"));
    var shotGroups = Array.prototype.slice.call(document.querySelectorAll(".showcase-group[data-shot-group]"));
    var shotFilterBtns = Array.prototype.slice.call(document.querySelectorAll(".showcase-filter-btn[data-shot-filter]"));
    var activeShotIdx = -1;

    function getVisibleShotCards() {
      return allShotCards.filter(function (card) {
        var grp = card.closest(".showcase-group");
        return !grp || !grp.hidden;
      });
    }

    function applyShotFilter(filter) {
      shotFilterBtns.forEach(function (btn) {
        var isActive = btn.getAttribute("data-shot-filter") === filter;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      shotGroups.forEach(function (grp) {
        var name = grp.getAttribute("data-shot-group");
        grp.hidden = (filter !== "all" && name !== filter);
      });
      activeShotIdx = -1;
    }

    shotFilterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyShotFilter(btn.getAttribute("data-shot-filter") || "all");
      });
    });

    function showShot(idx, listOverride) {
      var cards = listOverride || getVisibleShotCards();
      if (!lightbox || !cards.length) return;
      activeShotIdx = (idx + cards.length) % cards.length;
      var card = cards[activeShotIdx];
      var img = card.querySelector("img");
      var h3 = card.querySelector("h3");
      var p = card.querySelector("p");
      if (lbImg && img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
      }
      if (lbTitle) lbTitle.textContent = h3 ? h3.textContent : "";
      if (lbCaption) lbCaption.textContent = p ? p.textContent : "";
      if (lbCounter) lbCounter.textContent = (activeShotIdx + 1) + " / " + cards.length;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      activeShotIdx = -1;
      document.body.style.overflow = "";
    }

    if (lightbox && allShotCards.length) {
      document.querySelectorAll("[data-shot-index]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var clickedCard = btn.closest(".shot-card");
          var visible = getVisibleShotCards();
          var vIdx = visible.indexOf(clickedCard);
          showShot(vIdx >= 0 ? vIdx : 0, visible);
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
