/* MIHWAR Exam Revision Studio — Offline-First Interactive Engine */
(function () {
  var PACK = window.MIHWAR_PACK;
  if (!PACK) return;

  var STORAGE_KEY = "mihwar_exam_studio_" + PACK.id;
  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  var state = loadState();
  if (!state.mastered) state.mastered = {};
  if (!state.bestScore) state.bestScore = null;

  var activeMode = "concepts";
  var activeSubject = "الكل";
  var flashIdx = 0;
  var flashOnlyReview = false;
  var revealedTraps = {};

  // Exam state
  var examStarted = false;
  var examSubmitted = false;
  var examMinutes = PACK.defaultMinutes || 20;
  var examSecondsLeft = examMinutes * 60;
  var examTimer = null;
  var examQuestions = [];
  var examAnswers = {};

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (ch) {
      if (ch == null) return;
      if (typeof ch === "string") node.appendChild(document.createTextNode(ch));
      else node.appendChild(ch);
    });
    return node;
  }

  function matchSubject(itemSub) {
    if (activeSubject === "الكل") return true;
    return (itemSub || "").indexOf(activeSubject) !== -1 || activeSubject.indexOf(itemSub || "___") !== -1;
  }

  function getFiltered(arr) {
    return (arr || []).filter(function (x) { return matchSubject(x.subject); });
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateSummaryStrip() {
    var strip = document.getElementById("progress-summary");
    if (!strip) return;
    var masteredCount = Object.keys(state.mastered).filter(function (k) { return state.mastered[k]; }).length;
    var totalFlash = (PACK.flashcards || []).length;
    var bestText = state.bestScore != null ? state.bestScore + "%" : "لم يبدأ بعد";
    strip.textContent =
      "إتقان البطاقات: " + masteredCount + "/" + totalFlash + " · أعلى نتيجة في المحاكي: " + bestText;
  }

  function stopTimer() {
    if (examTimer) {
      clearInterval(examTimer);
      examTimer = null;
    }
  }

  function startExam(customList) {
    stopTimer();
    examQuestions = customList ? customList.slice() : getFiltered(PACK.questions);
    if (examQuestions.length === 0) examQuestions = PACK.questions.slice();
    examAnswers = {};
    examStarted = true;
    examSubmitted = false;
    examSecondsLeft = examMinutes * 60;
    examTimer = setInterval(function () {
      examSecondsLeft -= 1;
      var t = document.getElementById("exam-timer-val");
      if (t) {
        t.textContent = formatTime(Math.max(0, examSecondsLeft));
        if (examSecondsLeft <= 120) t.classList.add("urgent");
      }
      if (examSecondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
    render();
  }

  function submitExam() {
    stopTimer();
    examSubmitted = true;
    var correct = 0;
    examQuestions.forEach(function (q) {
      if (examAnswers[q.id] === q.correctIndex) correct += 1;
    });
    var pct = examQuestions.length ? Math.round((correct / examQuestions.length) * 100) : 0;
    if (state.bestScore == null || pct > state.bestScore) {
      state.bestScore = pct;
      saveState(state);
    }
    updateSummaryStrip();
    render();
  }

  function renderConcepts(root) {
    var list = getFiltered(PACK.concepts);
    if (!list.length) {
      root.appendChild(el("div", { class: "card" }, [el("p", { text: "لا توجد كبسولات لهذا الفلتر — اختر «الكل» لعرض كل المواد." })]));
      return;
    }
    var grid = el("div", { class: "grid-2" });
    list.forEach(function (c, i) {
      var points = (c.keyPoints || []).map(function (pt) { return el("li", { text: pt }); });
      grid.appendChild(el("article", { class: "card" }, [
        el("div", { class: "card-meta", text: String(i + 1).padStart(2, "0") + " · " + c.subject }),
        el("h3", { text: c.title }),
        el("p", { text: c.summary }),
        points.length ? el("ul", { class: "concept-points" }, points) : null,
        c.fiveSecondKey ? el("div", { class: "callout-key" }, [el("strong", { text: "مفتاح الفهم السريع: " }), c.fiveSecondKey]) : null,
        c.trap ? el("div", { class: "callout-trap" }, [el("strong", { text: "انتبه من الفخ: " }), c.trap]) : null,
      ]));
    });
    root.appendChild(grid);
  }

  function renderFlashcards(root) {
    var all = getFiltered(PACK.flashcards);
    var list = flashOnlyReview
      ? all.filter(function (f) { return !state.mastered[f.id]; })
      : all;

    var stage = el("div", { class: "flashcard-stage" });

    var bar = el("div", { class: "exam-bar" }, [
      el("span", {
        class: "tabular",
        style: "font-size:13px;font-weight:700;",
        text: "البطاقات المعروضة: " + list.length + " · المتقن منها: " + all.filter(function (f) { return state.mastered[f.id]; }).length + "/" + all.length,
      }),
      el("button", {
        class: "btn btn-sm" + (flashOnlyReview ? " btn-primary" : ""),
        text: flashOnlyReview ? "عرض كل البطاقات" : "المراجعة فقط (غير المتقن)",
        onClick: function () {
          flashOnlyReview = !flashOnlyReview;
          flashIdx = 0;
          render();
        },
      }),
    ]);
    stage.appendChild(bar);

    if (!list.length) {
      stage.appendChild(el("div", { class: "card", style: "text-align:center;padding:36px;" }, [
        el("h3", { text: "رائع! أتقنت كل البطاقات المعروضة." }),
        el("p", { text: "جرّب الانتقال إلى «صائد الفخاخ» أو «محاكي اللجنة» لاختبار نفسك تحت الضغط." }),
        el("div", { style: "margin-top:12px;" }, [
          el("button", {
            class: "btn btn-primary",
            text: "إعادة عرض كل البطاقات",
            onClick: function () { flashOnlyReview = false; flashIdx = 0; render(); },
          }),
        ]),
      ]));
      root.appendChild(stage);
      return;
    }

    if (flashIdx >= list.length) flashIdx = 0;
    if (flashIdx < 0) flashIdx = list.length - 1;
    var card = list[flashIdx];
    var isMastered = !!state.mastered[card.id];

    var pct = Math.round(((flashIdx + 1) / list.length) * 100);
    stage.appendChild(el("div", { class: "progress-track" }, [
      el("div", { class: "progress-fill", style: "width:" + pct + "%;" }),
    ]));

    var box = el("div", {
      class: "flashcard-box",
      tabindex: "0",
      role: "button",
      "aria-label": "اضغط لقلب البطاقة",
      onClick: function () { box.classList.toggle("flipped"); },
      onKeydown: function (ev) {
        if (ev.key === " " || ev.key === "Enter") {
          ev.preventDefault();
          box.classList.toggle("flipped");
        }
      },
    }, [
      el("div", { class: "flashcard-inner" }, [
        el("div", { class: "flashcard-face" }, [
          el("div", { class: "card-meta tabular", text: (flashIdx + 1) + " / " + list.length + " · " + card.subject + " · سؤال الاسترجاع" }),
          el("div", { class: "flashcard-body", text: card.front }),
          el("div", { class: "card-meta", style: "text-align:center;", text: "اضغط على البطاقة لإظهار الإجابة" }),
        ]),
        el("div", { class: "flashcard-face flashcard-back" }, [
          el("div", { class: "card-meta", text: card.subject + " · الإجابة النموذجية" }),
          el("div", { class: "flashcard-body", text: card.back }),
          el("div", { class: "card-meta", style: "text-align:center;", text: card.hint || "اضغط للعودة للسؤال" }),
        ]),
      ]),
    ]);
    stage.appendChild(box);

    var controls = el("div", { class: "flashcard-controls" }, [
      el("div", { style: "display:flex;gap:8px;" }, [
        el("button", { class: "btn", text: "السابقة", onClick: function () { flashIdx -= 1; render(); } }),
        el("button", { class: "btn", text: "التالية", onClick: function () { flashIdx += 1; render(); } }),
      ]),
      el("div", { style: "display:flex;gap:8px;" }, [
        el("button", {
          class: "btn btn-amber",
          text: "أحتاج مراجعتها",
          onClick: function () {
            state.mastered[card.id] = false;
            saveState(state);
            flashIdx += 1;
            updateSummaryStrip();
            render();
          },
        }),
        el("button", {
          class: "btn btn-primary",
          text: isMastered ? "تم إتقانها ✓" : "أتقنتها ✓",
          onClick: function () {
            state.mastered[card.id] = true;
            saveState(state);
            flashIdx += 1;
            updateSummaryStrip();
            render();
          },
        }),
      ]),
    ]);
    stage.appendChild(controls);
    root.appendChild(stage);
  }

  function renderTraps(root) {
    var list = getFiltered(PACK.traps);
    if (!list.length) {
      root.appendChild(el("div", { class: "card" }, [el("p", { text: "لا توجد فخاخ مسجلة لهذا الفلتر — اختر «الكل»." })]));
      return;
    }
    var grid = el("div", { class: "grid-2" });
    list.forEach(function (t, i) {
      var shown = !!revealedTraps[t.id];
      grid.appendChild(el("article", { class: "card" }, [
        el("div", { class: "card-meta", text: "فخ رقم " + (i + 1) + " · " + t.subject }),
        el("h3", { text: t.title }),
        el("div", { class: "callout-trap" }, [
          el("strong", { text: "ما يقع فيه الطالب: " }),
          t.wrongBelief,
        ]),
        shown
          ? el("div", { class: "callout-key" }, [
              el("strong", { text: "الصواب العلمي: " }),
              t.truth,
              t.quickCheck ? el("div", { style: "margin-top:6px;font-weight:700;", text: "اختبار الـ 5 ثوانٍ: " + t.quickCheck }) : null,
            ])
          : el("button", {
              class: "btn btn-primary btn-sm",
              text: "اكشف التصحيح ومفتاح الحل",
              onClick: function () { revealedTraps[t.id] = true; render(); },
            }),
      ]));
    });
    root.appendChild(grid);
  }

  function renderExam(root) {
    if (!examStarted) {
      var pool = getFiltered(PACK.questions);
      var setup = el("div", { class: "card", style: "max-width:760px;margin:0 auto;padding:28px;" }, [
        el("div", { class: "card-meta", text: "محاكي اللجنة · " + PACK.shortTitleAr }),
        el("h2", { style: "font-size:24px;", text: "ابدأ امتحانًا تجريبيًا بمؤقت حقيقي وتقرير نقاط الضعف" }),
        el("p", { text: "بعد التسليم ستظهر لك الدرجة فورًا، مع تحليل دقيق لكل مادة لمعرفة المادة التي تحتاج تركيزًا الليلة، وتفسير كل إجابة مع الفخاخ الشائعة." }),
        el("div", { class: "hero-meta", style: "margin-top:10px;" }, [
          el("span", {}, ["عدد الأسئلة المختارة: ", el("strong", { text: String(pool.length) })]),
          el("span", {}, ["المادة: ", el("strong", { text: activeSubject })]),
        ]),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px;" }, [
          el("label", { style: "font-size:13px;font-weight:700;" }, [
            "مدة اللجنة: ",
            el("select", {
              style: "margin-inline-start:6px;padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:#fff;",
              onChange: function (ev) { examMinutes = Number(ev.target.value) || 20; },
            }, [
              el("option", { value: "10", selected: examMinutes === 10 ? "selected" : null, text: "10 دقائق (سريع)" }),
              el("option", { value: "15", selected: examMinutes === 15 ? "selected" : null, text: "15 دقيقة" }),
              el("option", { value: "20", selected: examMinutes === 20 ? "selected" : null, text: "20 دقيقة" }),
              el("option", { value: "25", selected: examMinutes === 25 ? "selected" : null, text: "25 دقيقة" }),
              el("option", { value: "30", selected: examMinutes === 30 ? "selected" : null, text: "30 دقيقة (لجنة كاملة)" }),
            ]),
          ]),
          el("button", { class: "btn btn-primary", text: "ابدأ اللجنة الآن", onClick: function () { startExam(); } }),
        ]),
      ]);
      root.appendChild(setup);
      return;
    }

    var answeredCount = examQuestions.filter(function (q) { return examAnswers[q.id] != null; }).length;
    var bar = el("div", { class: "exam-bar" }, [
      el("span", { class: "tabular", style: "font-size:13px;font-weight:700;", text: "تمت الإجابة: " + answeredCount + " / " + examQuestions.length }),
      !examSubmitted
        ? el("span", { id: "exam-timer-val", class: "timer-readout" + (examSecondsLeft <= 120 ? " urgent" : ""), text: formatTime(examSecondsLeft) })
        : el("span", { style: "font-size:13px;font-weight:800;color:var(--accent);", text: "انتهت اللجنة — تقريرك جاهز" }),
      !examSubmitted
        ? el("button", { class: "btn btn-primary btn-sm", text: "تسليم وتصحيح فوري", onClick: submitExam })
        : el("button", { class: "btn btn-sm", text: "لجنة جديدة", onClick: function () { examStarted = false; examSubmitted = false; render(); } }),
    ]);
    root.appendChild(bar);

    if (examSubmitted) {
      var correct = 0;
      var bySub = {};
      var wrongList = [];
      examQuestions.forEach(function (q) {
        if (!bySub[q.subject]) bySub[q.subject] = { total: 0, ok: 0 };
        bySub[q.subject].total += 1;
        if (examAnswers[q.id] === q.correctIndex) {
          correct += 1;
          bySub[q.subject].ok += 1;
        } else {
          wrongList.push(q);
        }
      });
      var pct = examQuestions.length ? Math.round((correct / examQuestions.length) * 100) : 0;

      var diagRows = Object.keys(bySub).map(function (sub) {
        var r = bySub[sub];
        var sp = Math.round((r.ok / r.total) * 100);
        return el("div", { class: "diag-row" }, [
          el("span", { text: sub }),
          el("div", { class: "progress-track" }, [
            el("div", { class: "progress-fill", style: "width:" + sp + "%;background:" + (sp >= 75 ? "var(--success)" : sp >= 50 ? "var(--amber)" : "var(--danger)") + ";" }),
          ]),
          el("span", { class: "tabular", style: "text-align:end;", text: sp + "% (" + r.ok + "/" + r.total + ")" }),
        ]);
      });

      var weakest = Object.keys(bySub).sort(function (a, b) {
        return (bySub[a].ok / bySub[a].total) - (bySub[b].ok / bySub[b].total);
      })[0];

      root.appendChild(el("div", { class: "card", style: "margin-bottom:18px;" }, [
        el("div", { class: "card-meta", text: "تقرير الأداء التشخيصي · " + PACK.shortTitleAr }),
        el("h2", { class: "tabular", style: "font-size:28px;", text: "نتيجتك: " + correct + " من " + examQuestions.length + " (" + pct + "%)" }),
        el("p", {
          text: pct >= 85
            ? "مستوى ممتاز وجاهزية عالية للامتحان! راجع الأخطاء البسيطة فقط."
            : pct >= 60
              ? "بداية قوية. ركّز الليلة على مادة: " + weakest + " لتصل للدرجة النهائية."
              : "لا تقلق — الامتحان التجريبي كشف نقاط المراجعة بوضوح. ابدأ بكبسولة الفهم في مادة: " + weakest + ".",
        }),
        el("div", { style: "margin-top:8px;" }, diagRows),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;" }, [
          wrongList.length ? el("button", { class: "btn btn-amber", text: "أعد الأسئلة الغلط فقط (" + wrongList.length + ")", onClick: function () { startExam(wrongList); } }) : null,
          el("button", { class: "btn", text: "طباعة تقرير الدرجات", onClick: function () { window.print(); } }),
        ]),
      ]));
    }

    examQuestions.forEach(function (q, idx) {
      var chosen = examAnswers[q.id];
      var opts = q.options.map(function (optText, oi) {
        var cls = "option-btn";
        if (examSubmitted) {
          if (oi === q.correctIndex) cls += " correct";
          else if (oi === chosen && chosen !== q.correctIndex) cls += " wrong";
        } else if (oi === chosen) {
          cls += " selected";
        }
        return el("button", {
          class: cls,
          disabled: examSubmitted ? "disabled" : null,
          onClick: function () {
            examAnswers[q.id] = oi;
            render();
          },
        }, [
          el("strong", { class: "tabular", text: ["أ", "ب", "ج", "د"][oi] || String(oi + 1) }),
          el("span", { text: optText }),
        ]);
      });

      var feedback = examSubmitted ? el("div", { class: "feedback-box" }, [
        el("div", { style: "font-weight:800;margin-bottom:4px;color:" + (chosen === q.correctIndex ? "var(--success)" : "var(--danger)") + ";", text: chosen === q.correctIndex ? "✓ إجابة صحيحة" : "✗ الإجابة الصحيحة: " + q.options[q.correctIndex] }),
        q.explanation ? el("div", { text: "التفسير: " + q.explanation }) : null,
        q.trap ? el("div", { style: "margin-top:4px;color:var(--amber);font-weight:700;", text: "فخ شائع: " + q.trap }) : null,
        q.tip ? el("div", { style: "margin-top:4px;color:var(--ink-muted);", text: "ملاحظة: " + q.tip }) : null,
      ]) : null;

      root.appendChild(el("article", { class: "question-card" }, [
        el("div", { class: "card-meta tabular", text: "سؤال " + (idx + 1) + " من " + examQuestions.length + " · " + q.subject }),
        el("div", { class: "question-text", text: q.question }),
        el("div", { class: "options-list" }, opts),
        feedback,
      ]));
    });
  }

  function render() {
    var root = document.getElementById("studio-root");
    if (!root) return;
    root.innerHTML = "";

    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === activeMode);
    });

    var filters = document.getElementById("subject-filters");
    if (filters) {
      filters.innerHTML = "";
      var allSubs = ["الكل"].concat(PACK.subjects || []);
      allSubs.forEach(function (sub) {
        filters.appendChild(el("button", {
          class: "filter-btn" + (activeSubject === sub ? " active" : ""),
          text: sub,
          onClick: function () {
            activeSubject = sub;
            flashIdx = 0;
            if (!examSubmitted) examStarted = false;
            render();
          },
        }));
      });
    }

    if (activeMode === "concepts") renderConcepts(root);
    else if (activeMode === "flashcards") renderFlashcards(root);
    else if (activeMode === "traps") renderTraps(root);
    else if (activeMode === "exam") renderExam(root);
  }

  function init() {
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeMode = btn.getAttribute("data-mode") || "concepts";
        render();
      });
    });
    var printBtn = document.getElementById("print-btn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
    updateSummaryStrip();
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
