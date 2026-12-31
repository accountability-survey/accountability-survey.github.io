// Survey navigation and response handling for the prototype.
// Question content lives in questions.js; this file contains no content.
(() => {
  "use strict";

  const state = {
    index: 0,
    answers: SURVEY.questions.map(() => ({ prediction: null, reason: null })),
  };

  const $ = (id) => document.getElementById(id);

  const screens = {
    intro: $("intro-screen"),
    survey: $("survey-screen"),
    review: $("review-screen"),
  };

  const els = {
    progress: $("progress"),
    heading: $("question-heading"),
    objective: $("question-objective"),
    predictionOptions: $("prediction-options"),
    followUpCard: $("follow-up-card"),
    followUpPrompt: $("follow-up-prompt"),
    followUpOptions: $("follow-up-options"),
    prevBtn: $("prev-btn"),
    nextBtn: $("next-btn"),
    hint: $("hint"),
    reviewList: $("review-list"),
  };

  function showScreen(name) {
    for (const [key, el] of Object.entries(screens)) {
      el.hidden = key !== name;
    }
  }

  function currentQuestion() {
    return SURVEY.questions[state.index];
  }

  function needsFollowUp(predictionId) {
    return SURVEY.followUpTriggers.includes(predictionId);
  }

  function buildOptions(container, name, options, selectedValue, onSelect) {
    container.innerHTML = "";
    for (const opt of options) {
      const label = document.createElement("label");
      label.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = opt.value;
      input.checked = opt.value === selectedValue;
      input.addEventListener("change", () => onSelect(opt.value));

      const text = document.createElement("span");
      text.className = "label";
      text.textContent = opt.label;

      label.append(input, text);

      if (opt.definition) {
        const def = document.createElement("span");
        def.className = "definition";
        def.textContent = opt.definition;
        label.append(def);
      }

      container.append(label);
    }
  }

  function renderFollowUp() {
    const answer = state.answers[state.index];
    const show = needsFollowUp(answer.prediction);
    els.followUpCard.hidden = !show;
    if (!show) return;

    els.followUpPrompt.textContent = SURVEY.followUpPrompt;
    buildOptions(
      els.followUpOptions,
      `reason-${currentQuestion().id}`,
      SURVEY.followUpOptions.map((text) => ({ value: text, label: text })),
      answer.reason,
      (value) => {
        answer.reason = value;
        updateNextState();
      }
    );
  }

  function renderQuestion() {
    const answer = state.answers[state.index];

    els.progress.textContent = `Question ${state.index + 1} of ${SURVEY.questions.length}`;
    els.heading.textContent = SURVEY.framing;
    els.objective.textContent = currentQuestion().objective;

    buildOptions(
      els.predictionOptions,
      `prediction-${currentQuestion().id}`,
      SURVEY.predictionAnswers.map((a) => ({
        value: a.id,
        label: a.label,
        definition: a.definition,
      })),
      answer.prediction,
      (value) => {
        // A changed prediction makes any prior reason obsolete.
        answer.reason = null;
        answer.prediction = value;
        renderFollowUp();
        updateNextState();
      }
    );

    renderFollowUp();
    els.nextBtn.textContent =
      state.index === SURVEY.questions.length - 1 ? "Review answers" : "Next";
    updateNextState();
  }

  function isComplete() {
    const answer = state.answers[state.index];
    if (!answer.prediction) return false;
    if (needsFollowUp(answer.prediction) && !answer.reason) return false;
    return true;
  }

  function updateNextState() {
    els.nextBtn.disabled = !isComplete();
    els.hint.hidden = isComplete();
  }

  function goNext() {
    if (!isComplete()) return;
    if (state.index < SURVEY.questions.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      showReview();
    }
  }

  function goPrev() {
    if (state.index > 0) {
      state.index -= 1;
      renderQuestion();
    } else {
      showScreen("intro");
    }
  }

  function showReview() {
    els.reviewList.innerHTML = "";
    SURVEY.questions.forEach((q, i) => {
      const answer = state.answers[i];
      const prediction = SURVEY.predictionAnswers.find(
        (a) => a.id === answer.prediction
      );

      const li = document.createElement("li");

      const obj = document.createElement("p");
      obj.className = "objective";
      obj.textContent = q.objective;

      const ans = document.createElement("p");
      ans.className = "answer";
      const strong = document.createElement("strong");
      strong.textContent = prediction ? prediction.label : "—";
      ans.append(strong);

      li.append(obj, ans);

      if (answer.reason) {
        const reason = document.createElement("p");
        reason.className = "reason";
        reason.textContent = `Primary reason: ${answer.reason}`;
        li.append(reason);
      }

      els.reviewList.append(li);
    });
    showScreen("review");
  }

  $("start-btn").addEventListener("click", () => {
    state.index = 0;
    renderQuestion();
    showScreen("survey");
  });

  els.prevBtn.addEventListener("click", goPrev);
  els.nextBtn.addEventListener("click", goNext);

  $("review-back-btn").addEventListener("click", () => {
    state.index = SURVEY.questions.length - 1;
    renderQuestion();
    showScreen("survey");
  });

  showScreen("intro");
})();
