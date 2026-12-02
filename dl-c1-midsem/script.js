const unit1questions = [
  ["Which regularization method can make some weights exactly zero?", ["L1 regularization", "Dropout only", "Early stopping only", "Data augmentation"], 0, "L1 adds an absolute-value penalty that drives some weights to exact zero (sparsity)."],
  ["L2 regularization mainly penalizes:", ["Number of training examples", "Squared weight magnitudes", "Validation accuracy", "Number of epochs only"], 1, "L2 adds λΣwᵢ², penalizing large squared weight magnitudes."],
  ["Training error low but validation error high suggests:", ["Underfitting", "Overfitting", "Perfect generalization", "No model training"], 1, "A large gap between low training error and high validation error indicates overfitting."],
  ["High bias is most commonly associated with:", ["Underfitting", "Overfitting", "Double descent only", "Data leakage"], 0, "High bias means the model is too simple to capture the underlying pattern (underfitting)."],
  ["Dropout regularization works by:", ["Permanently deleting all neurons", "Randomly deactivating selected neurons during training", "Increasing every weight", "Stopping validation"], 1, "Dropout temporarily deactivates randomly selected neurons during training passes."],
  ["Early stopping usually monitors:", ["Only training-set size", "Validation performance", "Number of input features only", "L1 penalty only"], 1, "Training stops when validation performance stops improving or starts degrading."],
  ["Bias-variance tradeoff ka main objective kya hai?", ["Always minimize bias alone", "Always minimize variance alone", "Minimize generalization/test error", "Maximize model complexity always"], 2, "The goal is balancing bias and variance to minimize overall generalization/test error."],
  ["Double descent mein test error:", ["Always increases with model size", "Can decrease, increase, then decrease again", "Must remain constant", "Is always zero for large models"], 1, "Test error can drop in the under-parameterized regime, peak near interpolation, and drop again when over-parameterized."]
];

const unit2questions = [
  ["Which regularization method can produce exactly zero weights?", ["L1", "L2", "Batch Normalization", "Early Stopping"], 0, "L1 regularization encourages sparse weights, making some exactly zero."],
  ["L2 regularization adds which penalty?", ["Sum of absolute weights", "Sum of squared weights", "Validation accuracy", "Number of epochs"], 1, "L2 adds λΣwᵢ² to the data loss."],
  ["Dropout is generally disabled during:", ["Training", "Backpropagation", "Inference/evaluation", "Weight initialization"], 2, "Dropout is active during training and turned off during inference/evaluation."],
  ["Batch Normalization uses which learnable parameters?", ["Mean and batch size only", "Gamma and beta", "Dropout rate and patience", "L1 and L2 penalties"], 1, "BN learns scale γ and shift β after normalizing activations."],
  ["During standard BatchNorm inference, which statistics are generally used?", ["Fresh random values", "Running mean and variance", "Only the training loss", "No statistics"], 1, "Inference uses the stored running mean and variance accumulated during training."],
  ["Validation loss increases while training loss decreases. This may indicate:", ["Overfitting", "Guaranteed underfitting", "No learning", "Perfect generalization"], 0, "Diverging training and validation loss is a classic sign of overfitting."],
  ["Which statement about Batch Normalization is most accurate?", ["It permanently removes neurons", "It normalizes activations and can ease optimization", "It always eliminates overfitting", "It replaces the loss function"], 1, "BN normalizes mini-batch activations, stabilizing and easing optimization."],
  ["Early stopping should primarily consider:", ["Only training loss", "Validation performance", "Number of hidden layers only", "Training accuracy alone"], 1, "Early stopping decisions rely on validation performance rather than training loss alone."]
];

const unit3questions = [
  ["All hidden-layer weights ko zero initialize karne ki main problem kya hai?", ["Symmetry problem", "Weights become random", "Fan-in becomes zero", "Loss function disappears"], 0, "Identical zero weights receive identical gradients, so neurons fail to break symmetry."],
  ["He initialization is commonly recommended for:", ["ReLU-family activations", "Only linear regression", "Zero activation only", "Every model without exception"], 0, "He initialization scales variance by 2/fan_in to suit ReLU-family activations."],
  ["Xavier initialization typically considers:", ["Only batch size", "Fan-in and fan-out", "Only number of epochs", "Only validation loss"], 1, "Xavier uses both fan_in and fan_out: Var(W) = 2/(fan_in + fan_out)."],
  ["If fan-in = 100, He initialization variance is:", ["1/100", "2/100 = 0.02", "100/2", "2 × 100"], 1, "Var(W) = 2 / fan_in = 2 / 100 = 0.02."],
  ["Random initialization primarily helps to:", ["Break symmetry between neurons", "Guarantee zero training loss", "Remove activation functions", "Eliminate the need for training"], 0, "Random values let neurons in the same layer learn different features."],
  ["Which statement about constant initialization is correct?", ["All same constant weights always work best", "Identical weights can preserve symmetry", "It always prevents vanishing gradients", "It is identical to Xavier"], 1, "Using the same constant weight for every neuron preserves symmetry just like zero initialization."],
  ["Xavier initialization is traditionally suitable for:", ["Tanh/sigmoid activations", "Only ReLU in every case", "Only dropout layers", "Only output labels"], 0, "Xavier was designed to keep signal variance stable for symmetric activations like tanh and sigmoid."],
  ["What is the difference between initialization and normalization?", ["They are always the same operation", "Initialization sets starting weights; normalization controls input/activation scale", "Normalization only initializes labels", "Initialization happens only after inference"], 1, "Initialization sets initial weight values before training; normalization scales inputs or activations during forward passes."]
];

const unit4questions = [
  ["CNN filters primarily learn to detect:", ["Only image labels", "Spatial patterns and features", "Only dataset size", "Learning rate values"], 1, "Filters slide across the image to detect spatial patterns like edges, textures, and shapes."],
  ["A 3×3 filter on a 7×7 input with stride 1 and no padding produces:", ["7×7", "5×5", "3×3", "4×4"], 1, "O = (7 + 0 - 3)/1 + 1 = 5, so the output is 5×5."],
  ["Increasing stride generally:", ["Increases output spatial size", "Decreases output spatial size", "Always increases channels", "Removes all filters"], 1, "Larger stride steps skip more pixels, reducing the output spatial dimensions."],
  ["What does same padding do for stride 1?", ["Always halves dimensions", "Keeps spatial dimensions equal to input", "Removes the kernel", "Adds learnable pooling weights"], 1, "Same padding chooses P = (F-1)/2 so output spatial size matches input size at stride 1."],
  ["If a convolution layer has 16 filters, how many output channels are usually produced?", ["1", "3", "16", "32"], 2, "Each filter produces one feature map, so 16 filters produce 16 output channels."],
  ["Which pooling operation selects the largest value in each region?", ["Average pooling", "Max pooling", "Zero padding", "Convolution"], 1, "Max pooling outputs the maximum value from each local window."],
  ["Two stacked 3×3 convolutions with stride 1 and no dilation have a theoretical receptive field of:", ["3×3", "5×5", "6×6", "9×9"], 1, "r₁ = 3, r₂ = 3 + (3 - 1)×1 = 5, giving a 5×5 receptive field."],
  ["Which statement is correct about translation equivariance and invariance?", ["They mean exactly the same thing", "Equivariance shifts the representation; invariance aims to preserve the output", "Convolution guarantees perfect invariance", "Pooling always guarantees perfect invariance"], 1, "Equivariance shifts the feature map with the input; invariance keeps the final output roughly unchanged."]
];

const unit5questions = [
  ["LeNet-5 is historically associated with:", ["Handwritten digit recognition", "Speech-only synthesis", "Object tracking only", "Language translation"], 0, "Yann LeCun et al. developed LeNet-5 for handwritten digit recognition."],
  ["AlexNet's landmark ImageNet result came in:", ["1998", "2012", "2018", "2022"], 1, "AlexNet won the 2012 ILSVRC ImageNet challenge."],
  ["Which activation was a key feature of AlexNet?", ["ReLU", "Only softmax in every hidden layer", "No activation functions", "Only linear activation"], 0, "AlexNet popularized ReLU activations for faster deep CNN optimization."],
  ["VGG-16 has how many weight layers?", ["5", "8", "16", "22"], 2, "VGG-16 has 13 convolutional layers + 3 fully connected layers = 16 weight layers."],
  ["VGG is especially known for repeated use of:", ["3×3 convolutions", "Only 11×11 convolutions", "No convolution layers", "Only 1×1 convolutions"], 0, "VGG stacks small 3×3 convolution filters throughout its blocks."],
  ["What is the defining idea of an Inception module?", ["Only one filter size per module", "Parallel branches with different operations/filter sizes", "No pooling anywhere", "Every layer is fully connected"], 1, "Inception runs 1×1, 3×3, 5×5 convolutions and pooling in parallel and concatenates their outputs."],
  ["Inception uses 1×1 convolutions partly to:", ["Increase image height directly", "Reduce channels/computation before costly convolutions", "Replace all nonlinearities", "Guarantee zero overfitting"], 1, "1×1 bottleneck convolutions reduce channel depth before 3×3 and 5×5 operations."],
  ["Which architecture is usually the most parameter-heavy among these classic designs due to its original fully connected layers?", ["LeNet-5", "AlexNet", "VGG-16", "Inception v1"], 2, "Original VGG-16 has a huge parameter count, largely from its fully connected layers."]
];

const unit6questions = [
  ["A residual block commonly computes:", ["F(x) × x", "F(x) + x", "F(x) − loss", "Only x²"], 1, "A residual block adds the shortcut input x to the residual mapping F(x): y = F(x) + x."],
  ["Residual connections mainly help with:", ["Training very deep networks", "Removing all convolution layers", "Increasing image resolution automatically", "Eliminating the need for backpropagation"], 0, "Skip connections provide direct gradient paths and ease optimization in very deep networks."],
  ["If F(x) = 0, the identity residual block output is:", ["0", "1", "x", "−x"], 2, "y = F(x) + x = 0 + x = x."],
  ["Direct residual addition requires:", ["Input and residual dimensions to be compatible", "All weights to be zero", "The network to have one layer only", "No activation functions anywhere"], 0, "Element-wise addition F(x) + x requires matching spatial and channel dimensions."],
  ["A 1×1 projection shortcut can be used to:", ["Match dimensions of the shortcut and residual path", "Calculate cross-entropy loss", "Replace the optimizer", "Create labels"], 0, "When dimensions differ, a 1×1 convolution projects x to match F(x)."],
  ["The degradation problem means:", ["Training error can increase as a plain network gets deeper", "Test error must always be zero", "Gradients are always infinite", "The input image is corrupted"], 0, "Degradation occurs when deeper plain networks become harder to optimize and have higher training error."],
  ["ResNet-50 commonly uses which residual block design?", ["Bottleneck blocks", "Only fully connected blocks", "No shortcut connections", "Only pooling blocks"], 0, "ResNet-50 uses 1×1, 3×3, 1×1 bottleneck residual blocks."],
  ["Shattered gradients primarily refer to:", ["Highly irregular or noisy gradient signals", "Only large gradient magnitudes", "Only zero-valued weights", "The number of filters in a CNN"], 0, "Shattered gradients occur when deep backpropagation produces noisy, weakly correlated gradient signals."]
];

const letters = ["A", "B", "C", "D"];
function makeQuestion(form, prompt, options, answer, index, groupName) {
  const field = document.createElement("fieldset");
  field.className = "question";
  field.dataset.answer = answer;
  const legend = document.createElement("legend");
  legend.textContent = `Q${index + 1}. ${prompt}`;
  field.append(legend);
  const wrap = document.createElement("div");
  wrap.className = "options";
  options.forEach((option, i) => {
    const label = document.createElement("label");
    label.className = "option";
    label.innerHTML = `<input type="radio" name="${groupName}-${index}" value="${i}"><span>${letters[i]}. ${option}</span>`;
    wrap.append(label);
  });
  field.append(wrap);
  form.append(field);
}

function renderPracticeQuiz(formId, data) {
  const practiceForm = document.getElementById(formId);
  if (!practiceForm) return;
  data.forEach(([prompt, options, answer], index) => makeQuestion(practiceForm, prompt, options, answer, index, formId));
  const button = document.querySelector(`[data-quiz="${formId}"]`);
  const result = document.getElementById(button.dataset.result);
  const cards = [...practiceForm.querySelectorAll(".question")];
  const storageKey = `dl-c1-midsem-answers:${formId}`;
  button.hidden = true;
  const savedScore = () => cards.filter(card => card.classList.contains("answered-correct")).length;
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(cards.map(card => card.querySelector("input:checked")?.value ?? null))); } catch (_) {}
  };
  const answerQuestion = (card, index) => {
    if (card.dataset.checked === "true") return;
    const selectedInput = card.querySelector("input:checked");
    if (!selectedInput) return;
    const answer = Number(card.dataset.answer);
    const correct = Number(selectedInput.value) === answer;
    card.dataset.checked = "true";
    card.classList.add(correct ? "answered-correct" : "answered-wrong");
    card.querySelectorAll("input").forEach(input => input.disabled = true);
    const note = document.createElement("p");
    note.className = "explanation";
    const explanation = data[index]?.[3] || "";
    note.textContent = `${correct ? "Correct!" : `Incorrect. Correct answer: ${letters[answer]}.`}${explanation ? ` ${explanation}` : ""}`;
    card.append(note);
    const answered = cards.filter(item => item.dataset.checked === "true").length;
    result.textContent = answered === cards.length
      ? `Quiz complete · Score: ${savedScore()} / ${cards.length}`
      : `${correct ? "Correct" : "Incorrect"} · Score: ${savedScore()} / ${answered} answered`;
    save();
  };
  practiceForm.addEventListener("change", event => {
    const card = event.target.closest(".question");
    if (card) answerQuestion(card, cards.indexOf(card));
  });
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(storageKey) || "null"); } catch (_) {}
  if (Array.isArray(saved)) cards.forEach((card, index) => {
    if (saved[index] == null) return;
    const input = card.querySelector(`input[value="${CSS.escape(String(saved[index]))}"]`);
    if (!input) return;
    input.checked = true;
    answerQuestion(card, index);
  });
}

renderPracticeQuiz("unit1-quiz", unit1questions);
renderPracticeQuiz("unit2-quiz", unit2questions);
renderPracticeQuiz("unit3-quiz", unit3questions);
renderPracticeQuiz("unit4-quiz", unit4questions);
renderPracticeQuiz("unit5-quiz", unit5questions);
renderPracticeQuiz("unit6-quiz", unit6questions);

// Dashboard presentation and controls
const quizBank = document.createElement("div");
quizBank.id = "quiz-bank";
quizBank.hidden = true;
document.querySelector("main").append(quizBank);

const lessonSections = [...document.querySelectorAll("main > section.lesson, main > section.test-section")];
const unitRoadmaps = {
  "unit-1": ["L1/L2 & Dropout", "Early Stopping & Aug", "Bias & Variance", "Underfitting & Overfitting", "Tradeoff", "Double Descent"],
  "unit-2": ["L1 Sparsity", "L2 Weight Decay", "Dropout", "Batch Normalization", "Early Stopping", "Comparison"],
  "unit-3": ["Zero & Constant Init", "Random Init", "Xavier (Glorot)", "He (Kaiming)", "Xavier vs He", "Normalization"],
  "unit-4": ["CNN Pipeline", "Filters & Kernels", "Stride & Padding", "Feature Maps", "Max & Avg Pooling", "Receptive Field & Invariance"],
  "unit-5": ["LeNet-5", "AlexNet (2012)", "VGG-16", "GoogLeNet / Inception", "1×1 Bottlenecks", "Architecture Comparison"],
  "unit-6": ["Deep CNNs", "Shattered Gradients", "Residual Connections", "Projection Shortcut", "ResNet & Degradation", "ResNet-50 Bottleneck"]
};

lessonSections.forEach(section => {
  if (unitRoadmaps[section.id]) {
    const roadmap = document.createElement("div");
    roadmap.className = "lecture-roadmap";
    roadmap.setAttribute("aria-label", "Lecture topic roadmap");
    roadmap.innerHTML = `<span class="roadmap-title">Topic Roadmap</span><div class="roadmap-flow">${unitRoadmaps[section.id].map((name, i) => `${i ? '<span class="roadmap-arrow" aria-hidden="true">→</span>' : ''}<span class="roadmap-topic"></span>`).join("")}</div>`;
    [...roadmap.querySelectorAll(".roadmap-topic")].forEach((node, i) => { node.textContent = unitRoadmaps[section.id][i]; });
    const titleNode = section.querySelector("h2");
    if (titleNode) titleNode.after(roadmap); else section.prepend(roadmap);
  }
  const title = section.querySelector("h2")?.textContent || "Practice";
  const quizForms = [...section.querySelectorAll("form")];
  const quizButtons = quizForms.map(form => section.querySelector(`[data-quiz="${form.id}"]`)).filter(Boolean);
  const quizResults = quizButtons.map(button => document.getElementById(button.dataset.result)).filter(Boolean);
  const details = document.createElement("details");
  details.className = "topic-card lesson";
  details.id = section.id;
  const summary = document.createElement("summary");
  const icon = document.createElement("span");
  icon.className = "topic-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>';
  const name = document.createElement("span");
  name.className = "topic-name";
  name.textContent = title;
  const label = document.createElement("span");
  label.className = "topic-label";
  label.textContent = "theory · revision";
  const doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.className = "topic-done";
  doneBtn.dataset.unit = section.id;
  doneBtn.setAttribute("aria-pressed", "false");
  doneBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6" opacity="0"/></svg><span>Done</span>';
  doneBtn.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    toggleNotesDone(section.id);
  });
  summary.append(icon, name, label, doneBtn);
  const content = document.createElement("div");
  content.className = "topic-content";
  [...section.childNodes].forEach(node => {
    if (node.nodeType === 1 && (node.matches("h2") || node.matches("form") || node.matches("button.unit-submit") || node.matches("[aria-live='polite']"))) return;
    if (node.nodeType === 1 && ((node.matches("h3") && /MCQ Practice/i.test(node.textContent)) || (node.matches("p") && /questions?\s*[·-]/i.test(node.textContent)))) return;
    content.append(node);
  });
  const action = document.createElement("button");
  action.className = "open-topic-quiz";
  action.type = "button";
  action.innerHTML = '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 4h11v16H5V7zM8 4v4h8V4M8 13h8M8 16h5"/></svg><span>Open lecture quiz in Practice Hub</span>';
  action.addEventListener("click", () => openPracticeHubFor(section.id));
  content.append(action);
  quizBank.append(...quizForms, ...quizButtons, ...quizResults);
  details.append(summary, content);
  section.replaceWith(details);
});

const lessonGrid = document.createElement("div");
lessonGrid.className = "lesson-bento-grid";
const lessonCards = [...document.querySelectorAll("main > details.topic-card.lesson")];
if (lessonCards.length) {
  lessonCards[0].before(lessonGrid);
  lessonGrid.append(...lessonCards);
}
lessonGrid.addEventListener("click", event => {
  const summary = event.target.closest("summary");
  if (!summary) return;
  const card = summary.closest("details.topic-card.lesson");
  if (!card) return;
  event.preventDefault();
  document.querySelector(`.topic-nav a[href="#${card.id}"]`)?.click();
});

const allQuizForms = [...document.querySelectorAll("main form")];
const totalQuestions = document.querySelectorAll("main .question").length;
let lastSelectedTopic = null;
let currentStudyUnit = null;
let returnToStudyMode = false;
const notesDoneKey = "dl-c1-midsem-notes-done";
const topicForForm = form => form.id.replace("unit", "unit-").replace("-quiz", "");

allQuizForms.forEach(form => {
  form.dataset.topic = topicForForm(form);
  const button = document.querySelector(`[data-quiz="${form.id}"]`);
  const result = button?.dataset.result ? document.getElementById(button.dataset.result) : null;
  quizBank.append(form);
  if (button) quizBank.append(button);
  if (result) quizBank.append(result);
});

function readNotesDone() {
  try { return JSON.parse(localStorage.getItem(notesDoneKey) || "{}"); } catch (_) { return {}; }
}

function syncNotesDoneUI() {
  const done = readNotesDone();
  const units = [...document.querySelectorAll(".topic-card.lesson")];
  let completed = 0;
  units.forEach(unit => {
    const isDone = Boolean(done[unit.id]);
    if (isDone) completed++;
    unit.classList.toggle("done", isDone);
    const btn = unit.querySelector(".topic-done");
    if (btn) {
      btn.classList.toggle("done", isDone);
      btn.setAttribute("aria-pressed", String(isDone));
      const checkPath = btn.querySelector("path");
      if (checkPath) checkPath.setAttribute("opacity", isDone ? "1" : "0");
    }
    const navLink = document.querySelector(`.topic-nav a[href="#${unit.id}"]`);
    if (navLink) navLink.classList.toggle("done", isDone);
  });
  const countEl = document.getElementById("completion-count");
  if (countEl) countEl.textContent = `Completed: ${completed}/${units.length}`;
  if (currentStudyUnit) {
    const studyBtn = document.getElementById("mark-notes-done");
    if (studyBtn) studyBtn.textContent = done[currentStudyUnit] ? "Mark notes not done" : "Mark notes done";
  }
}

function toggleNotesDone(unitId) {
  if (!unitId) return;
  const done = readNotesDone();
  done[unitId] = !done[unitId];
  try { localStorage.setItem(notesDoneKey, JSON.stringify(done)); } catch (_) {}
  syncNotesDoneUI();
  renderUnitOverview();
}

function renderUnitOverview() {
  const grid = document.getElementById("unit-progress-grid");
  if (!grid) return;
  const done = readNotesDone();
  grid.replaceChildren();
  document.querySelectorAll(".topic-card.lesson").forEach(unit => {
    const form = allQuizForms.find(item => item.dataset.topic === unit.id);
    const questions = form ? [...form.querySelectorAll(".question")] : [];
    const attempted = questions.filter(question => question.dataset.checked === "true").length;
    const correct = questions.filter(question => question.classList.contains("answered-correct")).length;
    const card = document.createElement("article");
    card.className = "unit-progress-card";
    const heading = document.createElement("h4");
    heading.textContent = unit.querySelector("summary .topic-name")?.textContent || unit.id;
    const noteState = document.createElement("p");
    noteState.className = "unit-note-state";
    noteState.textContent = `Notes: ${done[unit.id] ? "Done" : "Not marked done"}`;
    const stats = document.createElement("p");
    stats.className = "unit-quiz-stats";
    stats.textContent = `Practice: ${attempted}/${questions.length} answered · ${correct} correct`;
    const track = document.createElement("div");
    track.className = "unit-progress-track";
    const fill = document.createElement("span");
    fill.style.width = `${questions.length ? attempted / questions.length * 100 : 0}%`;
    track.append(fill);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "open-study-mode";
    button.dataset.unit = unit.id;
    button.textContent = "Open Study Mode";
    card.append(heading, noteState, stats, track, button);
    grid.append(card);
  });
}

function setStudyView(view) {
  document.getElementById("study-notes-view").hidden = view !== "notes";
  document.getElementById("study-formulas-view").hidden = view !== "formulas";
  document.querySelectorAll(".study-mode-tab[data-study-view]").forEach(button => button.classList.toggle("active", button.dataset.studyView === view));
}

function openStudyMode(unitId) {
  currentStudyUnit = unitId;
  returnToStudyMode = false;
  const unit = document.getElementById(unitId);
  const content = unit?.querySelector(".topic-content");
  if (!unit || !content) return;
  const hub = document.getElementById("practice-hub-section");
  hub.querySelector(".hub-tabs").hidden = true;
  hub.querySelector(".hub-description").hidden = true;
  hub.querySelector(".hub-filters").hidden = true;
  document.getElementById("quiz-topic-cards").hidden = true;
  document.getElementById("numerical-topic-cards").hidden = true;
  document.getElementById("dashboard-overview").hidden = true;
  document.getElementById("practice-quiz-player").hidden = true;
  const panel = document.getElementById("study-mode-panel");
  panel.hidden = false;
  document.getElementById("study-mode-title").textContent = unit.querySelector("summary .topic-name")?.textContent || unitId;
  const notes = content.cloneNode(true);
  notes.querySelectorAll(".open-topic-quiz").forEach(button => button.remove());
  document.getElementById("study-notes-view").replaceChildren(notes);
  const formulasView = document.getElementById("study-formulas-view");
  formulasView.replaceChildren();
  const contexts = [...content.querySelectorAll(".formula-list article")];
  [...content.querySelectorAll(".formula")].forEach(node => contexts.push(node.closest(".formula-list article, .grid article") || node.closest("p, li") || node.parentElement));
  if (!contexts.length) [...content.querySelectorAll("p, li, article")].filter(node => node.textContent.includes("\\(") || node.textContent.includes("\\[") || node.querySelector(".katex")).forEach(node => {
    if (!contexts.some(parent => parent.contains(node))) contexts.push(node);
  });
  const unique = [...new Set(contexts)];
  if (!unique.length) {
    const message = document.createElement("p");
    message.className = "formula-empty";
    message.textContent = "No standalone formulas in this lecture.";
    formulasView.append(message);
  } else {
    unique.forEach(context => {
      const item = document.createElement("article");
      item.className = "study-formula-card";
      item.innerHTML = context.outerHTML;
      formulasView.append(item);
    });
  }
  document.getElementById("mark-notes-done").textContent = readNotesDone()[unitId] ? "Mark notes not done" : "Mark notes done";
  setStudyView("notes");
  renderMath(panel);
}

document.getElementById("unit-progress-grid").addEventListener("click", event => {
  const button = event.target.closest(".open-study-mode");
  if (button) openStudyMode(button.dataset.unit);
});
document.getElementById("back-to-overview").addEventListener("click", () => {
  document.getElementById("study-mode-panel").hidden = true;
  document.getElementById("dashboard-overview").hidden = false;
  const hub = document.getElementById("practice-hub-section");
  hub.querySelector(".hub-tabs").hidden = false;
  hub.querySelector(".hub-description").hidden = false;
  hub.querySelector(".hub-filters").hidden = false;
  setHubTab("quiz");
});
document.querySelectorAll(".study-mode-tab[data-study-view]").forEach(button => button.addEventListener("click", () => setStudyView(button.dataset.studyView)));
document.getElementById("mark-notes-done").addEventListener("click", () => {
  toggleNotesDone(currentStudyUnit);
});

function openPracticeQuiz(topic) {
  lastSelectedTopic = topic;
  showPracticeHubOnly();
  setHubTab("quiz");
  applyHubTopicFilter(topic);
  const form = allQuizForms.find(item => item.dataset.topic === topic);
  const player = document.getElementById("practice-quiz-player");
  if (!form || !player) return;
  const submit = document.querySelector(`[data-quiz="${form.id}"]`);
  const result = document.getElementById(submit.dataset.result);
  const title = document.querySelector(`#quiz-topic-cards [data-topic-card="${topic}"] b`)?.textContent || "Practice Quiz";
  player.hidden = false;
  document.getElementById("dashboard-overview").hidden = true;
  document.getElementById("quiz-topic-cards").hidden = true;
  document.getElementById("numerical-topic-cards").hidden = true;
  player.querySelector("h3").textContent = title;
  player.querySelector(".quiz-mount").replaceChildren(form, submit, result);
  renderMath(player);
  player.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("quiz-topic-cards").addEventListener("click", event => {
  const card = event.target.closest("a[data-topic-card]");
  if (!card) return;
  event.preventDefault();
  event.stopPropagation();
  openPracticeQuiz(card.dataset.topicCard);
});
document.getElementById("numerical-topic-cards").addEventListener("click", event => {
  const card = event.target.closest('a[data-topic-card][data-kind="numerical"]');
  if (!card) return;
  event.preventDefault();
  event.stopPropagation();
  openPracticeQuiz(card.dataset.topicCard);
});
document.querySelector(".back-to-quiz-list").addEventListener("click", () => {
  if (returnToStudyMode) { returnToStudyMode = false; openStudyMode(currentStudyUnit); return; }
  document.getElementById("practice-quiz-player").hidden = true;
  document.getElementById("dashboard-overview").hidden = false;
  setHubTab("quiz");
});

function openPracticeHubFor(topic) {
  showPracticeHubOnly();
  setHubTab("quiz");
  applyHubTopicFilter(topic);
  document.getElementById("practice-hub-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMath(root = document.querySelector("main")) {
  if (window.renderMathInElement) {
    renderMathInElement(root, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }
}
renderMath();

function updateDashboardProgress() {
  const answered = document.querySelectorAll('main input[type="radio"]:checked').length;
  const correct = document.querySelectorAll("main .question.answered-correct").length;
  document.getElementById("answered-count").textContent = `${answered}/${totalQuestions}`;
  document.getElementById("correct-count").textContent = correct;
  document.getElementById("quiz-progress").style.width = `${totalQuestions ? Math.min(100, answered / totalQuestions * 100) : 0}%`;
  renderUnitOverview();
}
document.querySelectorAll("main form").forEach(form => form.addEventListener("change", updateDashboardProgress));
document.getElementById("expand-all").addEventListener("click", () => document.querySelectorAll(".topic-card:not(.hidden-by-filter):not(.hidden-by-search)").forEach(card => card.open = true));
document.getElementById("collapse-all").addEventListener("click", () => document.querySelectorAll(".topic-card:not(.hidden-by-filter):not(.hidden-by-search)").forEach(card => card.open = false));

function clearTopicFilter() {
  document.querySelectorAll(".topic-card").forEach(card => card.classList.remove("hidden-by-filter"));
  document.getElementById("practice-hub-section").classList.remove("hidden-by-filter");
  document.querySelectorAll(".topic-nav a").forEach(link => link.classList.remove("active-filter"));
}

function showPracticeHubOnly() {
  clearTopicFilter();
  document.querySelectorAll(".topic-card").forEach(card => { card.classList.add("hidden-by-filter"); card.open = false; });
  document.body.classList.remove("notes-mode");
  document.getElementById("practice-hub-section").classList.remove("hidden-by-filter", "hidden-by-search");
  document.getElementById("dashboard-overview").hidden = false;
  document.getElementById("study-mode-panel").hidden = true;
  document.getElementById("practice-quiz-player").hidden = true;
  document.getElementById("quiz-topic-cards").hidden = false;
  document.getElementById("numerical-topic-cards").hidden = true;
  const hub = document.getElementById("practice-hub-section");
  hub.querySelector(".hub-tabs").hidden = false;
  hub.querySelector(".hub-description").hidden = false;
  hub.querySelector(".hub-filters").hidden = false;
  document.getElementById("back-to-notes").innerHTML = '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-2"/></svg><span>Back to notes</span>';
}

function showNotesMode() {
  clearTopicFilter();
  document.getElementById("practice-hub-section").classList.add("hidden-by-filter");
  document.querySelectorAll(".topic-card").forEach(card => { card.classList.remove("hidden-by-search", "hidden-by-filter"); card.open = false; });
  document.body.classList.add("notes-mode");
  document.getElementById("back-to-notes").innerHTML = '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6M9 12h11"/></svg><span>Practice Hub</span>';
}

document.getElementById("back-to-notes").addEventListener("click", () => {
  if (document.body.classList.contains("notes-mode")) showPracticeHubOnly();
  else showNotesMode();
});
document.getElementById("hub-quizzes-tab").addEventListener("click", () => setHubTab("quiz"));
document.getElementById("hub-numericals-tab").addEventListener("click", () => setHubTab("numerical"));
document.getElementById("study-mode-quiz").addEventListener("click", () => { returnToStudyMode = true; openPracticeQuiz(currentStudyUnit); });

function setHubTab(kind) {
  document.getElementById("hub-quizzes-tab").classList.toggle("active", kind === "quiz");
  document.getElementById("hub-numericals-tab").classList.toggle("active", kind === "numerical");
  document.getElementById("quiz-topic-cards").hidden = kind !== "quiz";
  document.getElementById("numerical-topic-cards").hidden = kind !== "numerical";
  applyHubTopicFilter("all");
}

function applyHubTopicFilter(topic) {
  document.querySelectorAll(".hub-filter").forEach(button => button.classList.toggle("active", button.dataset.topic === topic));
  document.querySelectorAll(".practice-links a[data-topic-card]").forEach(card => card.classList.toggle("hub-card-hidden", topic !== "all" && card.dataset.topicCard !== topic));
}

document.getElementById("hub-filters").addEventListener("click", event => {
  const button = event.target.closest(".hub-filter");
  if (button) {
    lastSelectedTopic = button.dataset.topic === "all" ? lastSelectedTopic : button.dataset.topic;
    applyHubTopicFilter(button.dataset.topic);
  }
});

let resetTargetTopic = null;
function resetQuizForms(forms) {
  forms.forEach(form => {
    form.reset();
    form.querySelectorAll("input").forEach(input => input.disabled = false);
    form.querySelectorAll(".question").forEach(card => {
      card.classList.remove("answered-correct", "answered-wrong");
      delete card.dataset.checked;
      card.querySelectorAll(".explanation").forEach(note => note.remove());
    });
    try { localStorage.removeItem(`dl-c1-midsem-answers:${form.id}`); } catch (_) {}
    const button = document.querySelector(`[data-quiz="${form.id}"]`);
    if (button) button.disabled = true;
  });
  document.querySelectorAll("[id$='-result']").forEach(result => {
    if (forms.some(form => result.id === `${form.id.replace("-quiz", "")}-result`)) result.textContent = "";
  });
  updateDashboardProgress();
  renderMath();
}

document.getElementById("reset-quiz").addEventListener("click", () => {
  const openForm = document.querySelector("#practice-quiz-player .quiz-mount form");
  const activeFilter = document.querySelector(".hub-filter.active")?.dataset.topic;
  const openNotes = document.querySelector(".topic-card[open].lesson");
  resetTargetTopic = openForm?.dataset.topic || (activeFilter && activeFilter !== "all" ? activeFilter : openNotes?.id || lastSelectedTopic);
  const topicForm = allQuizForms.find(form => form.dataset.topic === resetTargetTopic);
  const topicName = document.querySelector(`#quiz-topic-cards [data-topic-card="${resetTargetTopic}"] b`)?.textContent || resetTargetTopic;
  document.getElementById("reset-dialog-copy").textContent = topicForm ? `Choose whether to clear ${topicName} or all saved quiz answers.` : "Choose whether to clear all saved quiz answers.";
  document.getElementById("reset-current-topic").hidden = !topicForm;
  document.getElementById("reset-current-topic").textContent = `Reset ${topicForm ? topicName : "this topic"}`;
  document.getElementById("reset-dialog").showModal();
});
document.getElementById("reset-current-topic").addEventListener("click", () => {
  const forms = allQuizForms.filter(form => form.dataset.topic === resetTargetTopic);
  document.getElementById("reset-dialog").close();
  resetQuizForms(forms);
});
document.getElementById("reset-all-topics").addEventListener("click", () => {
  document.getElementById("reset-dialog").close();
  resetQuizForms(allQuizForms);
  lastSelectedTopic = null;
});
document.getElementById("cancel-reset").addEventListener("click", () => document.getElementById("reset-dialog").close());
document.getElementById("reset-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

document.getElementById("concept-search").addEventListener("input", event => {
  const term = event.target.value.trim().toLocaleLowerCase();
  clearTopicFilter();
  document.getElementById("practice-hub-section").classList.toggle("hidden-by-search", Boolean(term));
  document.querySelectorAll(".topic-card").forEach(card => {
    const matches = term && card.textContent.toLocaleLowerCase().includes(term);
    card.classList.toggle("hidden-by-search", Boolean(term && !matches));
    if (matches) card.open = true;
  });
});

document.querySelector(".topic-nav").addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  const target = document.querySelector(link.getAttribute("href"));
  if (link.classList.contains("plan-link")) {
    showPracticeHubOnly();
    return;
  }
  if (!target?.matches("details.topic-card")) return;
  document.getElementById("concept-search").value = "";
  document.querySelectorAll(".topic-card").forEach(card => {
    card.classList.remove("hidden-by-search");
    card.classList.toggle("hidden-by-filter", card !== target);
  });
  document.getElementById("practice-hub-section").classList.add("hidden-by-filter");
  document.body.classList.add("notes-mode");
  document.getElementById("back-to-notes").innerHTML = '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6M9 12h11"/></svg><span>Practice Hub</span>';
  target.open = true;
  renderMath(target);
  document.querySelectorAll(".topic-nav a").forEach(item => item.classList.toggle("active-filter", item === link));
});

syncNotesDoneUI();
updateDashboardProgress();
renderMath();

document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  const target = document.querySelector(link.getAttribute("href"));
  const card = target?.closest("details.topic-card");
  if (card) {
    document.querySelectorAll(".topic-card").forEach(item => item.classList.toggle("hidden-by-filter", item !== card));
    document.getElementById("practice-hub-section").classList.add("hidden-by-filter");
    document.body.classList.add("notes-mode");
    document.getElementById("back-to-notes").innerHTML = '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6M9 12h11"/></svg><span>Practice Hub</span>';
    card.open = true;
    renderMath(card);
  } else if (target?.id === "practice-hub-section") {
    showPracticeHubOnly();
  }
});

showNotesMode();
