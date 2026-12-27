/**
 * Результаты ФО · 8 класс §26 «Последовательное и параллельное соединение»
 * ---------------------------------------------------------------------------
 * Как установить (один раз, ~3 минуты):
 *   1) Откройте таблицу «Результаты ФО — 8 класс §26 (соединение проводников)»
 *      в Google Drive.
 *   2) Меню: Расширения → Apps Script.
 *   3) Удалите весь пример кода и вставьте этот файл целиком. Сохраните (💾).
 *   4) «Развернуть» (Deploy) → «Новое развертывание» → шестерёнка → «Веб-приложение».
 *      Описание: Результаты ФО §26. Выполнить как: «Я» (Me).
 *      Доступ: «Все» (Anyone) — иначе ученики без вашего Google-аккаунта
 *      не смогут отправить результат.
 *   5) Нажмите «Развернуть», разрешите доступ (при предупреждении Google:
 *      «Дополнительно» → «Перейти к проекту» → «Разрешить»).
 *   6) Скопируйте веб-адрес приложения (…/exec) и вставьте его в файл
 *      results-config.js на сайте в поле endpointUrl.
 *
 * Таблица, к которой привязан скрипт, НЕ должна удаляться. Скрипт определяет
 * таблицу двумя способами: как привязанный к таблице (getActiveSpreadsheet)
 * или по встроенному SHEET_ID ниже — поэтому можно развернуть его и как
 * отдельный проект с https://script.google.com/home (Новый проект), и как
 * привязанный через меню таблицы Расширения → Apps Script.
 *
 * Токен TEACHER_TOKEN ниже должен совпадать с teacherToken в results-config.js.
 * Это не секретная защита уровня банка: адрес скрипта и токен видны в коде
 * открытого сайта. Токен нужен только от случайного/spam-замусоривания листа.
 */

var TEACHER_TOKEN = "fo-8klass-2026";
var SHEET_ID = "1UU2dm6__0Zf8XcuaUo2QXOnXKz5nEFRNp23Kd8kaq00"; // таблица результатов в Drive учителя
var SHEET_NAME = ""; // "" = первый лист таблицы; можно указать имя листа
var HEADERS = [
  "Фамилия, имя",
  "Баллов из 10",
  "Дата и время",
  "Класс",
  "Процент",
  "Подсказка (кол-во вопросов)",
  "Верно по номерам (1 — верно)",
  "Вариант (id вопросов)",
  "Уходы со страницы (вкладка/окно)",
  "Попытки копирования/вставки"
];

function getSheet_() {
  var ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  if (!ss && SHEET_ID) {
    // Отдельный (не привязанный) проект: открываем таблицу по её ID.
    ss = SpreadsheetApp.openById(SHEET_ID);
  }
  if (!ss) {
    throw new Error("Не открылась таблица результатов: проверьте SHEET_ID в коде");
  }
  var sh = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
  if (!sh) throw new Error("Лист таблицы не найден");
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  } else if (sh.getLastColumn() < HEADERS.length) {
    // Таблица создана старой версией скрипта: дописываем недостающие заголовки справа
    var from = sh.getLastColumn() + 1;
    sh.getRange(1, from, 1, HEADERS.length - from + 1)
      .setValues([HEADERS.slice(from - 1)])
      .setFontWeight("bold");
  }
  return sh;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Приём результата с сайта ученика (POST, текст JSON). */
function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (String(data.token || "") !== TEACHER_TOKEN) {
      return json_({ ok: false, error: "bad token" });
    }

    var name = String(data.name || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (name.length < 2) return json_({ ok: false, error: "empty name" });

    var total = 10;
    var score = Math.round(Number(data.score));
    if (isNaN(score)) score = 0;
    score = Math.max(0, Math.min(total, score));
    var percent = Math.round(score / total * 100);

    var pattern = String(data.pattern || "");
    if (!/^[01]{0,10}$/.test(pattern)) pattern = "";
    var variant = String(data.variant || "").slice(0, 300);
    var klass = String(data.klass || "").replace(/\s+/g, " ").trim().slice(0, 30);
    var hints = Math.max(0, Math.min(10, Math.round(Number(data.hints) || 0)));
    // Проверка во время теста: старые версии сайта эти поля не присылают — тогда 0
    var leaves = Math.max(0, Math.min(999, Math.round(Number(data.leaves) || 0)));
    var clipboard = Math.max(0, Math.min(999, Math.round(Number(data.clipboard) || 0)));

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      var sh = getSheet_();
      var row = sh.getLastRow() + 1;
      sh.appendRow([name, score, new Date(), klass, percent, hints, pattern, variant, leaves, clipboard]);
      // Дата — в читаемом виде; баллы — целым числом
      try {
        sh.getRange(row, 3).setNumberFormat("yyyy-mm-dd hh:mm");
        sh.getRange(row, 2).setNumberFormat("0");
        sh.getRange(row, 5).setNumberFormat('0"%"');
      } catch (fmtErr) { /* форматирование не критично */ }
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true, name: name, score: score });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/**
 * Выдача таблицы для страницы «Учителю» на сайте.
 *   ?action=results&token=...&callback=имяФункции  → JSONP (для браузера)
 *   ?action=results&token=...                      → обычный JSON
 */
function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    if (String(p.token || "") !== TEACHER_TOKEN) {
      return json_({ ok: false, error: "bad token" });
    }
    if (String(p.action || "") !== "results") {
      return json_({ ok: true, service: "results-f8-p26", hint: "action=results&token=..." });
    }

    var sh = getSheet_();
    var values = sh.getDataRange().getValues();
    var rows = [];
    for (var i = 1; i < values.length; i++) {
      var r = values[i];
      if (!r[0]) continue;
      rows.push({
        name: String(r[0]),
        score: Number(r[1]) || 0,
        date: (r[2] instanceof Date) ? r[2].toISOString() : String(r[2] || ""),
        klass: String(r[3] || ""),
        percent: Number(r[4]) || 0,
        hints: Number(r[5]) || 0,
        pattern: String(r[6] || ""),
        variant: String(r[7] || ""),
        // пусто — запись до появления проверки (в таблице покажем «—»)
        leaves: (r[8] === "" || r[8] === null || r[8] === undefined) ? null : (Number(r[8]) || 0),
        clipboard: (r[9] === "" || r[9] === null || r[9] === undefined) ? null : (Number(r[9]) || 0)
      });
    }
    var payload = { ok: true, rows: rows };

    var cb = String(p.callback || "");
    if (cb && /^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(cb)) {
      return ContentService
        .createTextOutput(cb + "(" + JSON.stringify(payload) + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return json_(payload);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
