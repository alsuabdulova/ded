const DB_KEY = 'BINGO_DB_SPREADSHEET_ID';
const RESPONSE_HEADERS = ['room', 'clientId', 'nickname', 'itemId', 'checkedAt'];
const PARTICIPANT_HEADERS = ['room', 'clientId', 'nickname', 'joinedAt', 'lastSeenAt'];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Бинго старого профессора')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1');
}

/**
 * Run once from the Apps Script editor. Creates the shared data spreadsheet.
 */
function setup() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty(DB_KEY);
  if (existingId) {
    const existing = SpreadsheetApp.openById(existingId);
    Logger.log('База уже создана: ' + existing.getUrl());
    return existing.getUrl();
  }

  const ss = SpreadsheetApp.create('Бинго старого профессора — ответы');
  const responses = ss.getSheets()[0];
  responses.setName('Responses');
  responses.getRange(1, 1, 1, RESPONSE_HEADERS.length).setValues([RESPONSE_HEADERS]);
  responses.setFrozenRows(1);
  responses.getRange(1, 1, 1, RESPONSE_HEADERS.length).setFontWeight('bold');
  responses.setColumnWidths(1, RESPONSE_HEADERS.length, 160);

  const participants = ss.insertSheet('Participants');
  participants.getRange(1, 1, 1, PARTICIPANT_HEADERS.length).setValues([PARTICIPANT_HEADERS]);
  participants.setFrozenRows(1);
  participants.getRange(1, 1, 1, PARTICIPANT_HEADERS.length).setFontWeight('bold');
  participants.setColumnWidths(1, PARTICIPANT_HEADERS.length, 180);

  props.setProperty(DB_KEY, ss.getId());
  Logger.log('База создана: ' + ss.getUrl());
  return ss.getUrl();
}

function getState(roomCode, clientId, nickname) {
  const room = cleanRoom_(roomCode);
  const client = cleanClientId_(clientId);
  const name = cleanNickname_(nickname);
  const ss = getDb_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    touchParticipant_(ss, room, client, name);
    const responseSheet = ss.getSheetByName('Responses');
    const participantSheet = ss.getSheetByName('Participants');
    const responseValues = responseSheet.getDataRange().getValues();
    const participantValues = participantSheet.getDataRange().getValues();

    const counts = {};
    const myChecked = [];
    for (let i = 1; i < responseValues.length; i++) {
      const row = responseValues[i];
      if (String(row[0]) !== room) continue;
      const itemId = String(row[3]);
      counts[itemId] = (counts[itemId] || 0) + 1;
      if (String(row[1]) === client) myChecked.push(itemId);
    }

    const participantIds = new Set();
    for (let i = 1; i < participantValues.length; i++) {
      const row = participantValues[i];
      if (String(row[0]) === room) participantIds.add(String(row[1]));
    }

    return {
      room: room,
      participantCount: participantIds.size,
      counts: counts,
      myChecked: myChecked,
      updatedAt: new Date().toISOString()
    };
  } finally {
    lock.releaseLock();
  }
}

function saveResponse(roomCode, clientId, nickname, itemId, checked) {
  const room = cleanRoom_(roomCode);
  const client = cleanClientId_(clientId);
  const name = cleanNickname_(nickname);
  const item = String(itemId || '').trim();
  if (!/^[a-z0-9-]{1,60}$/i.test(item)) throw new Error('Некорректный пункт опросника.');

  const ss = getDb_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    touchParticipant_(ss, room, client, name);
    const sheet = ss.getSheetByName('Responses');
    const values = sheet.getDataRange().getValues();
    let foundRow = -1;

    for (let i = 1; i < values.length; i++) {
      if (String(values[i][0]) === room &&
          String(values[i][1]) === client &&
          String(values[i][3]) === item) {
        foundRow = i + 1;
        break;
      }
    }

    if (checked === true) {
      const row = [room, client, name, item, new Date()];
      if (foundRow > 0) {
        sheet.getRange(foundRow, 1, 1, row.length).setValues([row]);
      } else {
        sheet.appendRow(row);
      }
    } else if (foundRow > 0) {
      sheet.deleteRow(foundRow);
    }

    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function touchParticipant_(ss, room, client, nickname) {
  const sheet = ss.getSheetByName('Participants');
  const values = sheet.getDataRange().getValues();
  const now = new Date();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === room && String(values[i][1]) === client) {
      const lastSeen = values[i][4] instanceof Date ? values[i][4].getTime() : 0;
      const nameChanged = String(values[i][2]) !== nickname;
      if (nameChanged || now.getTime() - lastSeen > 60000) {
        sheet.getRange(i + 1, 3, 1, 3).setValues([[nickname, values[i][3] || now, now]]);
      }
      return;
    }
  }
  sheet.appendRow([room, client, nickname, now, now]);
}

function getDb_() {
  const id = PropertiesService.getScriptProperties().getProperty(DB_KEY);
  if (!id) throw new Error('Сначала откройте редактор Apps Script и один раз запустите функцию setup().');
  const ss = SpreadsheetApp.openById(id);
  if (!ss.getSheetByName('Responses') || !ss.getSheetByName('Participants')) {
    throw new Error('Не найдены листы базы. Повторно выполните setup() в новом проекте.');
  }
  return ss;
}

function cleanRoom_(value) {
  const room = String(value || '').toUpperCase().replace(/[^A-ZА-Я0-9-]/g, '').slice(0, 32);
  if (!room) throw new Error('Введите код комнаты.');
  return room;
}

function cleanClientId_(value) {
  const client = String(value || '').trim();
  if (!/^[a-zA-Z0-9-]{8,100}$/.test(client)) throw new Error('Не удалось определить устройство. Обновите страницу.');
  return client;
}

function cleanNickname_(value) {
  const name = String(value || '').replace(/[<>]/g, '').trim().slice(0, 24);
  if (!name) throw new Error('Введите имя или псевдоним.');
  return name;
}
