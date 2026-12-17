/* Личное бинго деда-медика и мануальщика — без сервера и синхронизации */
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
    ITEMS.push({ id: "g" + (gi + 1) + "-i" + (ii + 1), label, groupIndex: gi });
  }));
  const TOTAL = ITEMS.length;
  const STORAGE_KEY = "medicalBingoPersonal:v1";

  const $ = id => document.getElementById(id);
  let checked = new Set();
  let toastTimer = null;

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      checked = new Set(Array.isArray(data) ? data.filter(id => ITEMS.some(item => item.id === id)) : []);
    } catch (_) {
      checked = new Set();
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(checked)));
  }

  function toast(message) {
    const node = $("toast");
    node.textContent = message;
    node.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.add("hidden"), 2600);
  }

  function render() {
    const root = $("categories");
    root.replaceChildren();

    const completed = checked.size;
    const percent = Math.round(completed / TOTAL * 100);
    $("my-count").textContent = completed + "/" + TOTAL;
    $("group-items").textContent = completed + "/" + TOTAL;
    $("group-checks").textContent = completed;
    $("group-progress").style.width = percent + "%";
    $("progress-caption").textContent = percent + "% лекции отмечено. " +
      (completed === TOTAL ? "Легендарная лекция — бинго собрано!" : "Продолжай наблюдение за профессором.");
    $("participant-count").textContent = "1";

    GROUPS.forEach((group, gi) => {
      const groupItems = ITEMS.filter(item => item.groupIndex === gi);
      const groupDone = groupItems.filter(item => checked.has(item.id)).length;
      const section = document.createElement("section");
      section.className = "category";

      const head = document.createElement("div");
      head.className = "category-head";
      const title = document.createElement("div");
      title.className = "category-title";
      title.textContent = group.name;
      const sub = document.createElement("div");
      sub.className = "category-sub";
      sub.textContent = groupDone + " из " + groupItems.length + " отмечено";
      head.append(title, sub);
      section.append(head);

      groupItems.forEach(item => {
        const row = document.createElement("div");
        row.className = "item";
        const label = document.createElement("label");
        label.className = "item-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = checked.has(item.id);
        checkbox.setAttribute("aria-label", item.label);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) checked.add(item.id);
          else checked.delete(item.id);
          save();
          render();
        });

        const text = document.createElement("span");
        text.className = "item-text";
        text.textContent = item.label;
        label.append(checkbox, text);

        const count = document.createElement("span");
        count.className = "count" + (checked.has(item.id) ? " active" : "");
        count.textContent = checked.has(item.id) ? "Отмечено" : "—";

        row.append(label, count);
        section.append(row);
      });

      root.append(section);
    });

    renderResults();
  }

  function renderResults() {
    const list = $("results-list");
    list.replaceChildren();
    const ranked = ITEMS.filter(item => checked.has(item.id));
    if (!ranked.length) {
      const li = document.createElement("li");
      li.textContent = "Пока ничего не отмечено.";
      list.append(li);
      return;
    }
    ranked.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.label;
      list.append(li);
    });
  }

  function reset() {
    if (!window.confirm("Сбросить все отметки? Это действие нельзя отменить.")) return;
    checked.clear();
    save();
    render();
    toast("Отметки сброшены. Новая лекция начинается!");
  }

  function init() {
    load();
    render();

    $("results-toggle").addEventListener("click", () => {
      const panel = $("results-panel");
      panel.classList.toggle("hidden");
      $("results-toggle").textContent = panel.classList.contains("hidden") ? "Мои отметки" : "Скрыть список";
    });

    $("reset-button").addEventListener("click", reset);

    $("export-button").addEventListener("click", () => {
      const selected = ITEMS.filter(item => checked.has(item.id));
      const content = [
        "Бинго деда-медика и мануальщика",
        "Отмечено: " + checked.size + " из " + TOTAL,
        "",
        ...GROUPS.map(group => {
          const lines = group.items.map(label => (checked.has(ITEMS.find(item => item.label === label).id) ? "[x] " : "[ ] ") + label);
          return group.name + "\n" + lines.join("\n");
        })
      ].join("\n");
      const blob = new Blob([content], {type: "text/plain;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "moe-bingo-lekciya.txt";
      a.click();
      URL.revokeObjectURL(url);
      toast("Список отметок сохранён в файл.");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();