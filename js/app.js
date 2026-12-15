(function () {
  "use strict";

  // Niveau K de chaque objectif d'apprentissage (syllabus CTFL v4.0)
  var LO_K = {
    "FL-1.1.1":1,"FL-1.1.2":2,"FL-1.2.1":2,"FL-1.2.2":1,"FL-1.2.3":2,"FL-1.3.1":2,"FL-1.4.1":2,"FL-1.4.2":2,
    "FL-1.4.3":2,"FL-1.4.4":2,"FL-1.4.5":2,"FL-1.5.1":2,"FL-1.5.2":1,"FL-1.5.3":2,
    "FL-2.1.1":2,"FL-2.1.2":1,"FL-2.1.3":1,"FL-2.1.4":2,"FL-2.1.5":2,"FL-2.1.6":2,"FL-2.2.1":2,"FL-2.2.2":2,
    "FL-2.2.3":2,"FL-2.3.1":2,
    "FL-3.1.1":1,"FL-3.1.2":2,"FL-3.1.3":2,"FL-3.2.1":1,"FL-3.2.2":2,"FL-3.2.3":1,"FL-3.2.4":2,"FL-3.2.5":1,
    "FL-4.1.1":2,"FL-4.2.1":3,"FL-4.2.2":3,"FL-4.2.3":3,"FL-4.2.4":3,"FL-4.3.1":2,"FL-4.3.2":2,"FL-4.3.3":2,
    "FL-4.4.1":2,"FL-4.4.2":2,"FL-4.4.3":2,"FL-4.5.1":2,"FL-4.5.2":2,"FL-4.5.3":3,
    "FL-5.1.1":2,"FL-5.1.2":1,"FL-5.1.3":2,"FL-5.1.4":3,"FL-5.1.5":3,"FL-5.1.6":1,"FL-5.1.7":2,"FL-5.2.1":1,
    "FL-5.2.2":2,"FL-5.2.3":2,"FL-5.2.4":2,"FL-5.3.1":1,"FL-5.3.2":2,"FL-5.3.3":2,"FL-5.4.1":2,"FL-5.5.1":3,
    "FL-6.1.1":2,"FL-6.2.1":1
  };
  var BANK = window.QUESTIONS || [];
  var BY_ID = {};
  BANK.forEach(function (q) {
    if (LO_K[q.lo]) q.k = LO_K[q.lo]; // le niveau K découle de l'objectif d'apprentissage
    BY_ID[q.id] = q;
  });

  var CHAPTERS = {
    1: "Fondamentaux des tests",
    2: "Tester tout au long du cycle de vie",
    3: "Test statique",
    4: "Analyse et conception des tests",
    5: "Gestion des activités de test",
    6: "Outils de test"
  };
  // Structure officielle CTFL v4.0 : questions par chapitre et par niveau K (total 40 : 8 K1, 24 K2, 8 K3)
  var EXAM_STRUCT = {
    1: { 1: 2, 2: 6 },
    2: { 1: 2, 2: 4 },
    3: { 1: 2, 2: 2 },
    4: { 2: 6, 3: 5 },
    5: { 1: 1, 2: 5, 3: 3 },
    6: { 1: 1, 2: 1 }
  };
  var PASS_RATIO = 0.65;
  var LETTERS = ["a", "b", "c", "d", "e", "f"];
  var STATE_KEY = "ctfl4_exam_state";
  var HIST_KEY = "ctfl4_history";

  var state = null;
  var timerHandle = null;
  var resultFilter = "all";

  // ---------- utilitaires ----------
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function range(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
  function correctSet(q) { return [].concat(q.a); }
  function isMulti(q) { return Array.isArray(q.a); }
  function isCorrect(item) {
    var q = BY_ID[item.qid];
    var c = correctSet(q).slice().sort().join(",");
    var u = item.ans.slice().sort().join(",");
    return u.length > 0 && c === u;
  }
  function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function load(key) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function drop(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function show(screen) {
    document.querySelectorAll(".screen").forEach(function (el) { el.classList.remove("active"); });
    $("screen-" + screen).classList.add("active");
    window.scrollTo(0, 0);
  }

  // ---------- modale ----------
  var modalCb = null;
  function confirmBox(title, text, okLabel, cb) {
    $("modal-title").textContent = title;
    $("modal-text").textContent = text;
    $("modal-ok").textContent = okLabel || "Confirmer";
    modalCb = cb;
    $("modal").classList.remove("hidden");
  }
  $("modal-cancel").onclick = function () { $("modal").classList.add("hidden"); modalCb = null; };
  $("modal-ok").onclick = function () {
    $("modal").classList.add("hidden");
    var cb = modalCb; modalCb = null;
    if (cb) cb();
  };

  // ---------- accueil ----------
  function renderHome() {
    $("bank-count").textContent = BANK.length;
    $("hard-count").textContent = BANK.filter(function (q) { return q.h; }).length;
    var counts = {}, hardCounts = {};
    BANK.forEach(function (q) {
      counts[q.c] = (counts[q.c] || 0) + 1;
      if (q.h) hardCounts[q.c] = (hardCounts[q.c] || 0) + 1;
    });
    var prev = load("ctfl4_chapters");
    $("chapter-picks").innerHTML = Object.keys(CHAPTERS).map(function (c) {
      var on = !prev || prev.indexOf(+c) >= 0;
      return '<label class="' + (on ? "on" : "") + '"><input type="checkbox" value="' + c + '"' + (on ? " checked" : "") + "> Ch. " + c + " — " + esc(CHAPTERS[c]) +
        '<span class="n">' + (counts[c] || 0) + " q. · " + (hardCounts[c] || 0) + " difficiles</span></label>";
    }).join("");
    updatePickSummary();

    var saved = load(STATE_KEY);
    $("resume-box").classList.toggle("hidden", !(saved && !saved.submitted && saved.mode === "exam"));

    var name = load("ctfl4_name");
    if (name) $("cand-name").value = name;

    var hist = load(HIST_KEY) || [];
    if (!hist.length) {
      $("history").innerHTML = '<p class="muted">Aucun examen chronométré terminé pour l\'instant.</p>';
    } else {
      $("history").innerHTML = '<table class="hist-table"><tr><th>Date</th><th>Score</th><th>Durée</th><th>Résultat</th></tr>' +
        hist.slice(0, 8).map(function (h) {
          return "<tr><td>" + esc(new Date(h.date).toLocaleString("fr-FR")) + (h.chapters ? " · " + chapterLabel(h.chapters) : " · examen complet") +
            (h.level === "hard" ? " · difficile" : "") + "</td><td>" + h.score + " / " + h.total +
            " (" + Math.round(h.score / h.total * 100) + " %)</td><td>" + fmt(h.used) + "</td><td class='" +
            (h.pass ? "pass'>Réussi" : "fail'>Échoué") + "</td></tr>";
        }).join("") + "</table>";
    }
    show("home");
  }

  // ---------- création de sessions ----------
  function makeItem(q) {
    var idx = range(q.o.length);
    return { qid: q.id, order: shuffle(idx), ans: [], flag: false, checked: false };
  }

  function startExam() {
    var name = $("cand-name").value.trim() || "Candidat";
    store("ctfl4_name", name);
    var minutes = $("extra-time").checked ? 75 : 60;
    var level = $("exam-level").value;
    var picked = [];
    Object.keys(EXAM_STRUCT).forEach(function (c) {
      Object.keys(EXAM_STRUCT[c]).forEach(function (k) {
        var n = EXAM_STRUCT[c][k];
        var pool = BANK.filter(function (q) { return String(q.c) === c && String(q.k) === k; });
        var hard = shuffle(pool.filter(function (q) { return q.h; }));
        var rest = shuffle(pool.filter(function (q) { return !q.h; }));
        // Difficile : questions pièges d'abord ; Standard : toute la banque mélangée
        var ordered = level === "hard" ? hard.concat(rest) : shuffle(pool);
        picked = picked.concat(ordered.slice(0, n));
      });
    });
    // ordre d'apparition aléatoire
    picked = shuffle(picked);
    state = {
      mode: "exam", name: name, minutes: minutes, level: level,
      startedAt: Date.now(), endAt: Date.now() + minutes * 60000,
      items: picked.map(makeItem), idx: 0, submitted: false
    };
    persist();
    openExam();
  }

  function pickedChapters() {
    return Array.prototype.map.call(document.querySelectorAll("#chapter-picks input:checked"), function (i) { return +i.value; });
  }
  function selectionPool() {
    var chs = pickedChapters(), onlyHard = $("practice-hard").checked;
    return BANK.filter(function (q) { return chs.indexOf(q.c) >= 0 && (!onlyHard || q.h); });
  }
  function updatePickSummary() {
    var chs = pickedChapters(), n = selectionPool().length;
    document.querySelectorAll("#chapter-picks label").forEach(function (l) {
      l.classList.toggle("on", l.querySelector("input").checked);
    });
    var el = $("pick-summary");
    el.classList.toggle("empty", !n);
    el.textContent = !chs.length ? "Aucun chapitre sélectionné." :
      n + " question" + (n > 1 ? "s" : "") + " disponible" + (n > 1 ? "s" : "") + " — chapitre" + (chs.length > 1 ? "s " : " ") + chs.join(", ");
    $("btn-start-practice").disabled = !n;
  }
  function chapterLabel(chs) { return "Ch. " + chs.join(", "); }

  function startPractice() {
    var chs = pickedChapters();
    if (!chs.length) { confirmBox("Aucun chapitre", "Sélectionnez au moins un chapitre.", "OK", null); return; }
    store("ctfl4_chapters", chs);
    var pool = shuffle(selectionPool());
    if (!pool.length) { confirmBox("Aucune question", "Aucune question ne correspond à cette sélection.", "OK", null); return; }
    var n = $("practice-count").value;
    if (n !== "all") pool = pool.slice(0, +n);
    var name = $("cand-name").value.trim() || "Candidat";
    if ($("practice-mode").value === "timed") {
      var minutes = Math.max(1, Math.ceil(pool.length * 1.5));
      var go = function () {
        state = {
          mode: "exam", name: name, minutes: minutes, chapters: chs, level: $("practice-hard").checked ? "hard" : "standard",
          startedAt: Date.now(), endAt: Date.now() + minutes * 60000,
          items: pool.map(makeItem), idx: 0, submitted: false
        };
        persist();
        openExam();
      };
      var saved = load(STATE_KEY);
      if (saved && !saved.submitted) confirmBox("Examen en cours", "Un examen est déjà en cours. Le remplacer ?", "Remplacer", go);
      else go();
      return;
    }
    state = {
      mode: "practice", name: name, chapters: chs,
      startedAt: Date.now(), items: pool.map(makeItem), idx: 0, submitted: false
    };
    openExam();
  }

  function persist() { if (state && state.mode === "exam") store(STATE_KEY, state); }

  // ---------- écran examen ----------
  function openExam() {
    var exam = state.mode === "exam";
    var chTxt = state.chapters ? " — " + chapterLabel(state.chapters) : "";
    $("exam-title").textContent = exam
      ? (state.chapters ? "Mini-examen" + chTxt : "CTFL v4.0 — Examen blanc") + (state.level === "hard" ? " (difficile)" : "")
      : "Révision" + chTxt;
    $("exam-candidate").textContent = "Candidat : " + state.name;
    $("timer").classList.toggle("hidden", !exam);
    $("btn-check").classList.toggle("hidden", exam);
    $("btn-review").classList.toggle("hidden", !exam);
    $("btn-finish").textContent = exam ? "Terminer l'examen" : "Terminer l'entraînement";
    show("exam");
    renderQuestion();
    if (exam) startTimer();
  }

  function renderNav() {
    var exam = state.mode === "exam";
    $("nav-grid").innerHTML = state.items.map(function (it, i) {
      var cls = [];
      if (it.ans.length) cls.push("answered");
      if (it.flag) cls.push("flagged");
      if (i === state.idx) cls.push("current");
      if (!exam && it.checked) cls.push(isCorrect(it) ? "ok" : "ko");
      return '<button class="' + cls.join(" ") + '" data-i="' + i + '" title="Question ' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("");
  }

  function renderQuestion() {
    var it = state.items[state.idx];
    var q = BY_ID[it.qid];
    var total = state.items.length;
    var multi = isMulti(q);
    var locked = state.mode === "practice" && it.checked;

    $("progress-text").textContent = "Question " + (state.idx + 1) + " / " + total;
    $("progress-fill").style.width = ((state.idx + 1) / total * 100) + "%";
    $("q-num").textContent = "Question " + (state.idx + 1);
    $("q-meta").textContent = state.mode === "exam" ? "1 point" :
      "Chapitre " + q.c + " · " + q.lo + " · K" + q.k + (q.h ? " · Difficile" : "") + " · 1 point";
    $("q-text").innerHTML = q.q;
    $("q-instr").textContent = multi ? "Sélectionnez DEUX réponses." : "Sélectionnez UNE réponse.";

    var correct = correctSet(q);
    $("options").innerHTML = it.order.map(function (oi, pos) {
      var sel = it.ans.indexOf(oi) >= 0;
      var cls = ["opt"];
      if (sel) cls.push("selected");
      if (locked) {
        cls.push("locked");
        if (correct.indexOf(oi) >= 0) cls.push("correct");
        else if (sel) cls.push("wrong");
      }
      return '<label class="' + cls.join(" ") + '" data-o="' + oi + '">' +
        '<input type="' + (multi ? "checkbox" : "radio") + '" name="opt" ' + (sel ? "checked " : "") + (locked ? "disabled " : "") + ">" +
        '<span class="letter">' + LETTERS[pos] + ")</span><span>" + esc(q.o[oi]) + "</span></label>";
    }).join("");

    var fb = $("feedback");
    if (locked) {
      var ok = isCorrect(it);
      fb.className = "feedback " + (ok ? "ok" : "ko");
      fb.innerHTML = "<strong>" + (ok ? "Bonne réponse." : "Réponse incorrecte.") + "</strong> " + esc(q.e);
    } else {
      fb.className = "feedback hidden";
    }

    $("btn-prev").disabled = state.idx === 0;
    $("btn-next").disabled = state.idx === total - 1;
    $("btn-flag").classList.toggle("on", it.flag);
    $("btn-flag").textContent = it.flag ? "⚑ Marquée" : "⚑ Marquer pour révision";
    $("btn-check").disabled = locked || !it.ans.length;
    renderNav();
  }

  function selectOption(oi) {
    var it = state.items[state.idx];
    var q = BY_ID[it.qid];
    if (state.mode === "practice" && it.checked) return;
    if (isMulti(q)) {
      var p = it.ans.indexOf(oi);
      if (p >= 0) it.ans.splice(p, 1);
      else {
        it.ans.push(oi);
        if (it.ans.length > q.a.length) it.ans.shift(); // garde les 2 dernières sélections
      }
    } else {
      it.ans = [oi];
    }
    persist();
    renderQuestion();
  }

  function go(i) {
    if (i < 0 || i >= state.items.length) return;
    state.idx = i;
    persist();
    renderQuestion();
    document.querySelector(".question-pane").scrollTop = 0;
  }

  // ---------- chronomètre ----------
  function startTimer() {
    stopTimer();
    tick();
    timerHandle = setInterval(tick, 1000);
  }
  function stopTimer() { if (timerHandle) clearInterval(timerHandle); timerHandle = null; }
  function tick() {
    if (!state || state.mode !== "exam") return;
    var left = (state.endAt - Date.now()) / 1000;
    var txt = fmt(left);
    $("timer-value").textContent = txt;
    $("timer2-value").textContent = txt;
    [$("timer"), $("timer2")].forEach(function (t) {
      t.classList.toggle("warn", left <= 600 && left > 300);
      t.classList.toggle("crit", left <= 300);
    });
    if (left <= 0) {
      $("modal").classList.add("hidden");
      submit(true);
    }
  }

  // ---------- récapitulatif ----------
  function openReview() {
    var answered = state.items.filter(function (i) { return i.ans.length; }).length;
    var flagged = state.items.filter(function (i) { return i.flag; }).length;
    $("review-sub").textContent = "Candidat : " + state.name;
    $("review-stats").innerHTML =
      "<div><b>" + answered + "</b>Répondues</div>" +
      "<div><b>" + (state.items.length - answered) + "</b>Non répondues</div>" +
      "<div><b>" + flagged + "</b>Marquées pour révision</div>";
    $("review-grid").innerHTML = state.items.map(function (it, i) {
      var cls = (it.ans.length ? "answered " : "") + (it.flag ? "flagged" : "");
      return '<button class="' + cls + '" data-i="' + i + '">' + (i + 1) + "</button>";
    }).join("");
    show("review");
    tick();
  }

  function askFinish() {
    if (state.mode === "practice") { submit(false); return; }
    var un = state.items.filter(function (i) { return !i.ans.length; }).length;
    var fl = state.items.filter(function (i) { return i.flag; }).length;
    var msg = "Une fois soumis, vous ne pourrez plus modifier vos réponses.";
    if (un || fl) msg = "Il reste " + un + " question(s) sans réponse et " + fl + " question(s) marquée(s). " + msg;
    confirmBox("Soumettre l'examen ?", msg, "Soumettre", function () { submit(false); });
  }

  // ---------- résultats ----------
  function submit(timeout) {
    if (!state || state.submitted) return;
    stopTimer();
    state.submitted = true;
    state.finishedAt = Math.min(Date.now(), state.endAt || Date.now());
    state.timeout = !!timeout;
    if (state.mode === "exam") {
      drop(STATE_KEY);
      var score = state.items.filter(isCorrect).length;
      var hist = load(HIST_KEY) || [];
      hist.unshift({
        date: state.finishedAt, score: score, total: state.items.length,
        pass: score >= Math.ceil(state.items.length * PASS_RATIO), level: state.level, chapters: state.chapters || null,
        used: (state.finishedAt - state.startedAt) / 1000
      });
      store(HIST_KEY, hist.slice(0, 30));
    }
    resultFilter = "all";
    renderResults();
  }

  function barClass(p) { return p < 50 ? "low" : (p < 65 ? "mid" : "high"); }
  function bars(groups, labelFn) {
    return Object.keys(groups).sort().map(function (k) {
      var g = groups[k], p = Math.round(g.ok / g.n * 100);
      return '<div class="bar-row"><div class="lbl"><span>' + labelFn(k) + "</span><span><b>" + g.ok + "/" + g.n + "</b> · " + p +
        ' %</span></div><div class="bar"><i class="' + barClass(p) + '" style="width:' + p + '%"></i></div></div>';
    }).join("");
  }

  function renderResults() {
    var items = state.items;
    var total = items.length;
    var score = items.filter(isCorrect).length;
    var need = Math.ceil(total * PASS_RATIO);
    var pass = score >= need;
    var pct = Math.round(score / total * 100);
    var used = ((state.finishedAt || Date.now()) - state.startedAt) / 1000;
    var exam = state.mode === "exam";

    $("res-sub").textContent = (state.chapters ? (exam ? "Mini-examen " : "Révision ") + chapterLabel(state.chapters) :
      "Examen blanc") + (state.level === "hard" ? " (difficile)" : "") + " · Candidat : " + state.name;
    $("score-card").innerHTML =
      '<div class="score-ring" style="--p:' + pct + ";--c:" + (pass ? "var(--green)" : "var(--red)") + '"><div><span><b>' + score +
      "</b><br><small>sur " + total + "</small></span></div></div>" +
      '<div class="score-info"><div class="verdict ' + (pass ? "pass" : "fail") + '">' + (pass ? "RÉUSSI" : "ÉCHOUÉ") + "</div>" +
      "<p>Score : <b>" + score + " / " + total + "</b> (" + pct + " %) — seuil de réussite : " + need + " / " + total + " (65 %)</p>" +
      "<p>Temps utilisé : <b>" + fmt(used) + "</b>" + (exam ? " sur " + state.minutes + ":00" : "") + "</p>" +
      (state.timeout ? "<p><b>Le temps imparti est écoulé : l'examen a été soumis automatiquement.</b></p>" : "") + "</div>";

    var byC = {}, byK = {};
    items.forEach(function (it) {
      var q = BY_ID[it.qid], ok = isCorrect(it) ? 1 : 0;
      (byC[q.c] = byC[q.c] || { n: 0, ok: 0 }).n++; byC[q.c].ok += ok;
      (byK[q.k] = byK[q.k] || { n: 0, ok: 0 }).n++; byK[q.k].ok += ok;
    });
    $("by-chapter").innerHTML = bars(byC, function (c) { return "Ch. " + c + " — " + esc(CHAPTERS[c]); });
    var kLabel = { 1: "K1 — Se souvenir", 2: "K2 — Comprendre", 3: "K3 — Appliquer" };
    $("by-k").innerHTML = bars(byK, function (k) { return kLabel[k]; });

    renderCorrection();
    show("results");
  }

  function renderCorrection() {
    document.querySelectorAll(".filters .chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-f") === resultFilter);
    });
    var html = state.items.map(function (it, i) {
      var q = BY_ID[it.qid];
      var ok = isCorrect(it);
      if (resultFilter === "wrong" && ok) return "";
      if (resultFilter === "flagged" && !it.flag) return "";
      var correct = correctSet(q);
      var tag = !it.ans.length ? '<span class="tag na">Sans réponse</span>' : (ok ? '<span class="tag ok">Correct</span>' : '<span class="tag ko">Incorrect</span>');
      var opts = it.order.map(function (oi, pos) {
        var sel = it.ans.indexOf(oi) >= 0;
        var cls = "opt locked" + (correct.indexOf(oi) >= 0 ? " correct" : (sel ? " wrong" : ""));
        var mark = correct.indexOf(oi) >= 0 ? " ✔" : (sel ? " ✘" : "");
        return '<div class="' + cls + '"><span class="letter">' + LETTERS[pos] + ")</span><span>" + esc(q.o[oi]) +
          (sel ? " <em>(votre choix)</em>" : "") + "<b>" + mark + "</b></span></div>";
      }).join("");
      return '<div class="corr-item ' + (ok ? "ok" : "ko") + '"><div class="q-head"><div class="q-num">Question ' + (i + 1) + tag +
        (it.flag ? '<span class="tag na">⚑ Marquée</span>' : "") + (q.h ? '<span class="tag hard">Difficile</span>' : "") +
        '</div><div class="q-meta">Ch. ' + q.c + " · " + q.lo + " · K" + q.k +
        '</div></div><div class="q-text">' + q.q + '</div><div class="options">' + opts +
        '</div><div class="expl"><b>Explication :</b> ' + esc(q.e) + "</div></div>";
    }).join("");
    $("correction").innerHTML = html || '<p class="muted">Aucune question dans ce filtre.</p>';
  }

  // ---------- événements ----------
  $("btn-start-exam").onclick = function () {
    var saved = load(STATE_KEY);
    if (saved && !saved.submitted) {
      confirmBox("Examen en cours", "Un examen est déjà en cours. Le remplacer par un nouvel examen ?", "Nouvel examen", startExam);
    } else startExam();
  };
  $("btn-start-practice").onclick = startPractice;
  $("chapter-picks").addEventListener("change", updatePickSummary);
  $("practice-hard").addEventListener("change", updatePickSummary);
  $("chap-all").onclick = function () { document.querySelectorAll("#chapter-picks input").forEach(function (i) { i.checked = true; }); updatePickSummary(); };
  $("chap-none").onclick = function () { document.querySelectorAll("#chapter-picks input").forEach(function (i) { i.checked = false; }); updatePickSummary(); };
  $("btn-resume").onclick = function () {
    state = load(STATE_KEY);
    if (!state) return renderHome();
    if (Date.now() >= state.endAt) { submit(true); return; }
    openExam();
  };
  $("btn-discard").onclick = function () {
    confirmBox("Abandonner l'examen ?", "Les réponses de l'examen en cours seront perdues.", "Abandonner", function () {
      drop(STATE_KEY); renderHome();
    });
  };

  $("options").addEventListener("click", function (e) {
    var lab = e.target.closest(".opt");
    if (!lab || lab.classList.contains("locked")) return;
    e.preventDefault();
    selectOption(+lab.getAttribute("data-o"));
  });
  $("nav-grid").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (b) go(+b.getAttribute("data-i"));
  });
  $("review-grid").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    show("exam"); go(+b.getAttribute("data-i"));
  });
  $("btn-prev").onclick = function () { go(state.idx - 1); };
  $("btn-next").onclick = function () { go(state.idx + 1); };
  $("btn-flag").onclick = function () {
    var it = state.items[state.idx]; it.flag = !it.flag; persist(); renderQuestion();
  };
  $("btn-check").onclick = function () {
    var it = state.items[state.idx];
    if (!it.ans.length) return;
    it.checked = true; renderQuestion();
  };
  $("btn-review").onclick = openReview;
  $("btn-back-exam").onclick = function () { show("exam"); renderQuestion(); };
  $("btn-finish").onclick = askFinish;
  $("btn-submit").onclick = askFinish;
  $("btn-new").onclick = function () { renderHome(); };
  $("btn-home").onclick = function () { renderHome(); };
  document.querySelector(".filters").addEventListener("click", function (e) {
    var c = e.target.closest(".chip"); if (!c) return;
    resultFilter = c.getAttribute("data-f"); renderCorrection();
  });

  document.addEventListener("keydown", function (e) {
    if (!$("screen-exam").classList.contains("active") || !$("modal").classList.contains("hidden")) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" && e.target.type === "text") return;
    var it = state.items[state.idx];
    var k = e.key.toLowerCase();
    var pos = LETTERS.indexOf(k);
    if (pos < 0 && /^[1-6]$/.test(k)) pos = +k - 1;
    if (pos >= 0 && pos < it.order.length) { selectOption(it.order[pos]); e.preventDefault(); }
    else if (e.key === "ArrowRight") go(state.idx + 1);
    else if (e.key === "ArrowLeft") go(state.idx - 1);
    else if (k === "m") $("btn-flag").click();
    else if (e.key === "Enter" && state.mode === "practice") $("btn-check").click();
  });

  window.addEventListener("beforeunload", function (e) {
    if (state && state.mode === "exam" && !state.submitted) persist();
  });

  renderHome();
})();
