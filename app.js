/* Бинго деда-медика и мануальщика — GitHub Pages edition */
(function () {
  "use strict";

  const GROUPS = [
    { name: "1. СССР и старая медицинская школа", items: [
      "«В Советском Союзе врачей готовили по-настоящему»",
      "Раньше диагноз ставили без всяких КТ и МРТ",
      "В СССР врач знал пациента, а не только его анализы",
      "Клиническая школа тогда была намного сильнее",
      "Сейчас всё по протоколам, а думать кто будет?",
      "Раньше в ординатуру попадали только лучшие",
      "Советская медицина была настоящей профилактической медициной"
    ]},
    { name: "2. История медицины и великие врачи", items: [
      "Упоминает Пирогова",
      "Вспоминает Боткина",
      "Рассказывает о Павлове или Сеченове",
      "Начинает тему с истории кафедры в XIX веке",
      "Объясняет, как лечили до появления антибиотиков",
      "Сравнивает современную медицину с земской медициной",
      "Вспоминает, как развивалась отечественная клиническая школа"
    ]},
    { name: "3. Воспитание будущих врачей", items: [
      "«Вы ещё анатомию не знаете, а уже хотите лечить людей»",
      "«Врач — это призвание, а не просто работа»",
      "«Больного надо видеть, а не только анализы читать»",
      "«Что вы будете делать у постели больного?»",
      "«Это должен знать даже студент младших курсов»",
      "«Уберите телефоны, вы всё-таки в медицинском университете»",
      "«Не хотите учиться — зачем тогда поступали в мед?»"
    ]},
    { name: "4. Клиническое мышление и диагностика", items: [
      "Говорит, что диагноз начинается с анамнеза и осмотра",
      "«Нельзя лечить анализы — лечить надо пациента»",
      "Утверждает, что клиника важнее красивой картинки",
      "Требует провести дифференциальный диагноз минимум по пяти пунктам",
      "«Сначала синдром, потом нозология»",
      "Спрашивает, какие диагнозы нельзя пропустить в первую очередь",
      "Говорит, что не каждому пациенту нужны КТ и МРТ"
    ]},
    { name: "5. Протоколы, интернет и новые технологии", items: [
      "«Интернет не заменит нормальный учебник»",
      "«Искусственный интеллект никогда не заменит врача»",
      "«Клинические рекомендации — это не повод отключать голову»",
      "«В наше время никаких УЗИ не было — и диагнозы ставили»",
      "Осуждает привычку студентов гуглить симптомы",
      "Жалуется на электронные медицинские карты",
      "Спрашивает, умеет ли кто-нибудь думать без калькулятора и компьютера"
    ]},
    { name: "6. Легенды кафедры и истории из практики", items: [
      "Рассказывает случай из практики 1978 года",
      "Говорит, что лично знал известного академика",
      "Вспоминает пациента, диагноз которому удалось поставить только ему",
      "Рассказывает, как раньше принимали экзамены на кафедре",
      "Упоминает легендарного заведующего или профессора",
      "Вспоминает дежурство в районной больнице",
      "Рассказывает историю, которая начинается словами «однажды у нас был больной…»",
      "Объясняет, что именно этот случай научил его быть врачом"
    ]},
    { name: "7. Фирменные приёмы медицинского профессора", items: [
      "Уходит от темы лекции в сторону хирургии или анатомии",
      "Пишет на доске схему, которую невозможно разобрать",
      "Повторяет «запомните это» минимум три раза",
      "Говорит «это вам не для экзамена, а для жизни»",
      "Спрашивает «вопросы есть?» — и сам продолжает говорить",
      "Десять минут объясняет одно медицинское сокращение",
      "Объявляет «сейчас расскажу интересный клинический случай»",
      "Говорит «вернёмся к нашей теме» и снова уходит в сторону",
      "Внезапно спрашивает фамилию автора классификации",
      "Предупреждает, что на экзамене спросит патогенез от и до"
    ]},
    { name: "8. Мануальная терапия, позвоночник и «блоки»", items: [
      "«У вас явно есть функциональный блок»",
      "Начинает лекцию с осанки, таза или положения шеи",
      "Просит кого-нибудь встать, наклониться и повернуть голову",
      "Объясняет разницу между мануальной терапией, массажем и остеопатией",
      "Упоминает фасции — и разговор сразу становится глубже",
      "Говорит, что руками можно почувствовать то, чего не видно на снимке",
      "Находит у пациента «перекос таза» или ограничение подвижности",
      "Предупреждает: «Не надо самостоятельно хрустеть шеей»",
      "Рассказывает, как однажды после нескольких движений пациенту стало легче",
      "Связывает головную боль, осанку и шейный отдел позвоночника"
    ]}
  ];

  const ITEMS = [];
  GROUPS.forEach((group, gi) => group.items.forEach((label, ii) => {
    ITEMS.push({ id: "g" + (gi + 1) + "-i" + (ii + 1), label: label, groupIndex: gi });
  }));
  const TOTAL = ITEMS.length;

  const $ = id => document.getElementById(id);
  const state = {
    room: "",
    nickname: "",
    clientId: "",
    checked: new Set(),
    participants: {},
    mode: "local",
    db: null,
    user: null,
    unsubscribe: null,
    heartbeatTimer: null,
    pending: new Set()
  };

  let toastTimer = null;
  let localStorageKey = "";

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 3000);
  }

  function safeRoom(value) {
    return String(value || "").toUpperCase().replace(/[^A-ZА-Я0-9-]/g, "").slice(0, 32);
  }

  function makeClientId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "client-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function configuredFirebase() {
    const cfg = window.FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && cfg.databaseURL &&
      !String(cfg.apiKey).includes("PASTE_") &&
      !String(cfg.projectId).includes("PASTE_") &&
      !String(cfg.databaseURL).includes("PASTE_"));
  }

  function localKey() {
    return "medicalBingo:" + state.room + ":" + state.clientId;
  }

  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(localKey()) || "[]");
      state.checked = new Set(Array.isArray(raw) ? raw : []);
    } catch (_) {
      state.checked = new Set();
    }
    state.participants = {};
    state.participants[state.clientId] = {
      nickname: state.nickname,
      checks: Object.fromEntries(Array.from(state.checked).map(id => [id, true]))
    };
    state.mode = "local";
    setConnection("Локальный режим · только это устройство", "local");
    render();
  }

  function saveLocal() {
    localStorage.setItem(localKey(), JSON.stringify(Array.from(state.checked)));
    state.participants[state.clientId] = {
      nickname: state.nickname,
      checks: Object.fromEntries(Array.from(state.checked).map(id => [id, true]))
    };
  }

  function setConnection(label, kind) {
    $("connection-label").textContent = label;
    $("connection-dot").className = "status-dot " + (kind === "shared" ? "status-shared" : kind === "error" ? "status-error" : "status-local");
  }

  function render() {
    const root = $("categories");
    root.replaceChildren();

    const participants = state.participants || {};
    const participantIds = Object.keys(participants);
    const counts = {};
    let totalChecks = 0;

    participantIds.forEach(pid => {
      const checks = (participants[pid] && participants[pid].checks) || {};
      Object.keys(checks).forEach(itemId => {
        if (checks[itemId] === true) {
          counts[itemId] = (counts[itemId] || 0) + 1;
          totalChecks += 1;
        }
      });
    });

    const myChecks = state.checked;
    const groupEvents = ITEMS.filter(item => (counts[item.id] || 0) > 0).length;
    const activeParticipantCount = Math.max(1, participantIds.length);
    const groupPercent = Math.round((totalChecks / (activeParticipantCount * TOTAL)) * 100);

    $("participant-count").textContent = activeParticipantCount;
    $("my-count").textContent = myChecks.size + "/" + TOTAL;
    $("group-items").textContent = groupEvents + "/" + TOTAL;
    $("group-checks").textContent = totalChecks;
    $("group-progress").style.width = Math.min(100, groupPercent) + "%";
    $("progress-caption").textContent = totalChecks
      ? "В среднем участники отметили " + groupPercent + "% всех пунктов."
      : "Группа пока не сделала отметок.";

    GROUPS.forEach((group, gi) => {
      const groupItems = ITEMS.filter(item => item.groupIndex === gi);
      const touched = groupItems.filter(item => (counts[item.id] || 0) > 0).length;
      const section = document.createElement("section");
      section.className = "category";

      const head = document.createElement("div");
      head.className = "category-head";
      const title = document.createElement("div");
      title.className = "category-title";
      title.textContent = group.name;
      const sub = document.createElement("div");
      sub.className = "category-sub";
      sub.textContent = touched + " из " + groupItems.length + " пунктов уже отметила группа";
      head.append(title, sub);
      section.append(head);

      groupItems.forEach(item => {
        const row = document.createElement("div");
        row.className = "item";

        const label = document.createElement("label");
        label.className = "item-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = myChecks.has(item.id);
        checkbox.setAttribute("aria-label", item.label);
        checkbox.addEventListener("change", () => toggleItem(item, checkbox.checked));

        const text = document.createElement("span");
        text.className = "item-text";
        text.textContent = item.label;
        label.append(checkbox, text);

        const count = document.createElement("span");
        const n = counts[item.id] || 0;
        count.className = "count" + (n ? " active" : "");
        count.textContent = n + "/" + activeParticipantCount;
        count.title = n + " студентов отметили этот пункт";

        row.append(label, count);
        section.append(row);
      });
      root.append(section);
    });

    renderResults(counts, activeParticipantCount);
  }

  function renderResults(counts, participantCount) {
    const list = $("results-list");
    list.replaceChildren();
    const ranked = ITEMS
      .map(item => ({ label: item.label, count: counts[item.id] || 0 }))
      .filter(item => item.count > 0)
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "ru"))
      .slice(0, 10);

    if (!ranked.length) {
      const li = document.createElement("li");
      li.textContent = "Пока нет отметок. Будь первым!";
      list.append(li);
      return;
    }

    ranked.forEach(item => {
      const li = document.createElement("li");
      const row = document.createElement("div");
      row.className = "result-row";
      const label = document.createElement("span");
      label.textContent = item.label;
      const count = document.createElement("span");
      count.className = "result-count";
      count.textContent = item.count + "/" + participantCount;
      row.append(label, count);
      li.append(row);
      list.append(li);
    });
  }

  async function toggleItem(item, checked) {
    if (checked) state.checked.add(item.id);
    else state.checked.delete(item.id);

    if (state.mode === "local" || !state.db || !state.user) {
      saveLocal();
      render();
      return;
    }

    render();
    const path = "rooms/" + state.room + "/participants/" + state.user.uid + "/checks/" + item.id;
    try {
      if (checked) await state.db.ref(path).set(true);
      else await state.db.ref(path).remove();
    } catch (error) {
      if (checked) state.checked.delete(item.id);
      else state.checked.add(item.id);
      render();
      showToast("Не удалось сохранить отметку. Проверь настройки Firebase и правила базы.");
      console.error(error);
    }
  }

  async function connectFirebase() {
    if (!configuredFirebase()) {
      loadLocal();
      return;
    }

    try {
      if (!window.firebase || !firebase.initializeApp) throw new Error("Firebase SDK не загрузился. Проверь подключение к интернету.");
      if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);

      const auth = firebase.auth();
      if (!auth.currentUser) await auth.signInAnonymously();
      state.user = auth.currentUser;
      state.db = firebase.database();
      state.mode = "shared";

      const participantRef = state.db.ref("rooms/" + state.room + "/participants/" + state.user.uid);
      const existing = (await participantRef.once("value")).val() || {};
      await participantRef.update({
        nickname: state.nickname,
        joinedAt: existing.joinedAt || firebase.database.ServerValue.TIMESTAMP,
        lastSeenAt: firebase.database.ServerValue.TIMESTAMP
      });
      // If the user had checked items in local mode before Firebase was configured,
      // merge those marks into the shared room instead of losing them.
      const localMarks = Array.from(state.checked);
      if (localMarks.length) {
        const oldChecks = existing.checks || {};
        const merge = {};
        localMarks.forEach(itemId => { if (oldChecks[itemId] !== true) merge[itemId] = true; });
        if (Object.keys(merge).length) await participantRef.child("checks").update(merge);
      }

      if (state.unsubscribe) state.unsubscribe();
      if (state.heartbeatTimer) clearInterval(state.heartbeatTimer);
      const roomRef = state.db.ref("rooms/" + state.room + "/participants");
      const handler = snapshot => {
        state.participants = snapshot.val() || {};
        const mine = state.participants[state.user.uid] || {};
        const checks = mine.checks || {};
        state.checked = new Set(Object.keys(checks).filter(key => checks[key] === true));
        render();
      };
      roomRef.on("value", handler, error => {
        setConnection("Ошибка общей базы", "error");
        showToast("Firebase не разрешил чтение. Проверь Database Rules в инструкции.");
        console.error(error);
      });
      state.unsubscribe = () => roomRef.off("value", handler);

      setConnection("Общий режим · синхронизация включена", "shared");
      state.heartbeatTimer = window.setInterval(() => {
        if (state.db && state.user && state.room) {
          state.db.ref("rooms/" + state.room + "/participants/" + state.user.uid + "/lastSeenAt")
            .set(firebase.database.ServerValue.TIMESTAMP).catch(() => {});
        }
      }, 60000);
    } catch (error) {
      console.error(error);
      state.mode = "local";
      loadLocal();
      setConnection("Не удалось подключить Firebase · локальный режим", "error");
      showToast("Вопросы доступны, но общий счёт пока не подключён. Проверь Firebase по README.");
    }
  }

  async function joinRoom(event) {
    event.preventDefault();
    const nickname = $("nickname").value.trim().slice(0, 24);
    const room = safeRoom($("room-code").value);
    if (!nickname) return showToast("Введи имя или псевдоним.");
    if (!room) return showToast("Введи код комнаты.");

    state.nickname = nickname;
    state.room = room;
    state.clientId = localStorage.getItem("medicalBingoClientId");
    if (!state.clientId) {
      state.clientId = makeClientId();
      localStorage.setItem("medicalBingoClientId", state.clientId);
    }
    localStorage.setItem("medicalBingoNickname", nickname);
    localStorage.setItem("medicalBingoLastRoom", room);

    $("join-panel").classList.add("hidden");
    $("app-panel").classList.remove("hidden");
    $("room-badge").textContent = room;
    $("results-panel").classList.add("hidden");
    history.replaceState(null, "", location.pathname + "?room=" + encodeURIComponent(room));

    loadLocal(); // Render all questions immediately, even before Firebase connects.
    await connectFirebase();
  }

  function generateRoom() {
    return "LEK-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  function startNewRoom() {
    if (!window.confirm("Создать отдельную комнату для новой лекции? Старые ответы останутся в прежней комнате.")) return;
    const newCode = generateRoom();
    if (state.unsubscribe) state.unsubscribe();
    if (state.heartbeatTimer) clearInterval(state.heartbeatTimer);
    $("app-panel").classList.add("hidden");
    $("join-panel").classList.remove("hidden");
    $("room-code").value = newCode;
    $("join-button").disabled = false;
    $("join-button").textContent = "Войти и начать отмечать";
    history.replaceState(null, "", location.pathname + "?room=" + encodeURIComponent(newCode));
    showToast("Новый код создан. Передай его одногруппникам.");
  }

  async function copyInvite() {
    const invite = location.origin + location.pathname + "?room=" + encodeURIComponent(state.room);
    const text = "Присоединяйся к бинго лекции! Открой ссылку и введи своё имя: " + invite + "\nКод комнаты: " + state.room;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Ссылка и код комнаты скопированы.");
    } catch (_) {
      showToast("Ссылка: " + invite + " · Код: " + state.room);
    }
  }

  function init() {
    // Render categories as soon as the script loads; no server call is needed.
    $("join-form").addEventListener("submit", joinRoom);
    $("results-toggle").addEventListener("click", () => {
      const panel = $("results-panel");
      panel.classList.toggle("hidden");
      $("results-toggle").textContent = panel.classList.contains("hidden") ? "Итоги группы" : "Скрыть итоги";
    });
    $("new-room").addEventListener("click", startNewRoom);
    $("copy-invite").addEventListener("click", copyInvite);

    $("nickname").value = localStorage.getItem("medicalBingoNickname") || "";
    const urlRoom = safeRoom(new URLSearchParams(location.search).get("room"));
    $("room-code").value = urlRoom || localStorage.getItem("medicalBingoLastRoom") || "LEK-01";

    // Pre-render the full checklist in the background with local state, then show the join screen.
    state.room = $("room-code").value;
    state.nickname = $("nickname").value || "Гость";
    state.clientId = localStorage.getItem("medicalBingoClientId") || makeClientId();
    localStorage.setItem("medicalBingoClientId", state.clientId);
    loadLocal();
    $("app-panel").classList.add("hidden");
    $("join-panel").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", init);
})();