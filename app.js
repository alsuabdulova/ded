/* Личное бинго мудрого старого деда-терапевта — без сервера и синхронизации */
(function () {
  "use strict";

  const GROUPS = [
  { name: '1. СССР и старая терапевтическая школа', items: [
    '«В Советском Союзе терапевтов готовили по-настоящему»',
    'Раньше диагноз ставили у постели больного, а не по результатам КТ',
    '«Врач должен знать пациента, а не только его анализы»',
    'Сравнивает современную терапию с советской клинической школой',
    '«Сейчас всё по протоколам, а клиническое мышление где?»',
    'Вспоминает, как раньше обходили целое отделение с историей болезни в руках',
    'Говорит, что хороший терапевт должен уметь диагностировать без дорогого оборудования'
  ]},
  { name: '2. История медицины и великие терапевты', items: [
    'Упоминает Боткина',
    'Вспоминает Мясникова',
    'Рассказывает о Пирогове, Павлове или Сеченове',
    'Начинает тему с истории внутренней медицины',
    'Объясняет, как диагностировали болезни до появления современных методов визуализации',
    'Вспоминает земскую медицину и врачей старой школы',
    'Называет фамилию учёного, без которого «вы бы сейчас эту тему не изучали»'
  ]},
  { name: '3. Осмотр пациента — всему голова', items: [
    '«Сначала посмотрите на больного, потом на анализы»',
    'Просит описать общий вид и положение пациента',
    'Напоминает, что язык, кожа и слизистые тоже могут многое рассказать',
    'Требует правильно пропальпировать живот',
    'Говорит, что перкуссию и аускультацию нельзя забывать',
    'Спрашивает, что можно определить простым осмотром без аппаратуры',
    '«Вы вообще пациента слушали или только ЭКГ смотрели?»'
  ]},
  { name: '4. Дифференциальный диагноз и клиническое мышление', items: [
    '«Сначала синдром, потом нозология»',
    'Требует назвать минимум пять причин одного симптома',
    'Спрашивает, какие опасные диагнозы нужно исключить в первую очередь',
    '«Не зацикливайтесь на первом диагнозе, думайте шире»',
    'Просит объяснить патогенез каждого симптома',
    'Говорит, что диагноз должен объяснять всю клиническую картину',
    'Задаёт вопрос: «А что ещё это может быть?» после уже полного ответа'
  ]},
  { name: '5. Лечение и фармакотерапия', items: [
    '«Лечить надо пациента, а не цифру в анализе»',
    'Спрашивает механизм действия препарата, а не только дозу',
    'Напоминает проверить противопоказания и функцию почек перед назначением',
    'Осуждает назначение пяти препаратов без понимания цели каждого',
    'Говорит, что у каждого лекарства должны быть показания',
    'Спрашивает, чем опасно резкое снижение артериального давления',
    'Напоминает, что полипрагмазия — не признак хорошего лечения'
  ]},
  { name: '6. Легенды отделения и истории из практики', items: [
    'Рассказывает случай из практики сорокалетней давности',
    'Вспоминает пациента, диагноз которому удалось поставить только после долгого наблюдения',
    'Говорит, что лично знал известного академика',
    'Рассказывает, как однажды обычный осмотр оказался важнее всех анализов',
    'Вспоминает легендарного заведующего терапевтическим отделением',
    'Рассказывает историю, которая начинается словами «поступил к нам однажды больной…»',
    'Объясняет, какой клинический урок вынес из конкретного пациента',
    'Сравнивает нынешнее дежурство с тем, как дежурили раньше'
  ]},
  { name: '7. Фирменные приёмы мудрого профессора', items: [
    'Говорит «запомните это на всю жизнь»',
    'Повторяет одну клиническую истину несколько раз',
    'Пишет на доске схему, которую невозможно разобрать',
    'Спрашивает «вопросы есть?» и сам продолжает лекцию',
    'Говорит «это вам не только к экзамену, это вам в практику»',
    'Внезапно спрашивает фамилию автора классификации или симптома',
    'Уходит от темы в историю медицины, а потом возвращается к клинике',
    'Объявляет, что сейчас будет короткий клинический пример, и рассказывает его 15 минут',
    'Предупреждает, что на экзамене спросит патогенез от и до',
    'Говорит «я вам сейчас одну важную вещь объясню»'
  ]},
  { name: '8. Терапевтические мудрости и дедовские правила', items: [
    '«Хороший терапевт должен уметь выслушать пациента»',
    'Спрашивает про стул, диурез и аппетит, когда все уже забыли об этом',
    'Напоминает измерить давление на обеих руках',
    'Говорит, что тахикардия — это симптом, а не диагноз',
    'Учит отличать функциональный шум от органического',
    'Спрашивает, где искать отёки и как оценить яремные вены',
    '«Не бывает просто слабости — выясните, что за ней стоит»',
    'Напоминает оценить сатурацию, частоту дыхания и температуру',
    'Говорит, что хороший анамнез иногда уже содержит половину диагноза',
    'Заканчивает объяснение фразой «вот этому вас и должна научить терапия»'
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
        "Бинго мудрого старого деда-терапевта",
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