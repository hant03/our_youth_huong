/**
 * Our Youth ♡ — Guestbook API (Google Apps Script)
 * Lưu lời chúc + sticker vào Google Sheet, ảnh dán kèm lưu vào thư mục Drive.
 */
const SHEET_ID = '1Ln3waszvd1dLIQAm0deYa7bqldDCmFJMnehlEsKb-jY';
const PHOTO_FOLDER = 'Our Youth – Ảnh Guestbook';
const MAX_ROWS_RETURNED = 300;

function sheet_() { return SpreadsheetApp.openById(SHEET_ID).getSheets()[0]; }

function folder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(s, max) { return String(s || '').replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max); }

/** GET: trả danh sách lời chúc (mới nhất trước), bỏ các dòng cột H = "hide" */
function doGet() {
  const rows = sheet_().getDataRange().getValues();
  const out = [];
  for (let i = rows.length - 1; i >= 1 && out.length < MAX_ROWS_RETURNED; i--) {
    const r = rows[i];
    if (!r[1] || String(r[7]).toLowerCase() === 'hide') continue;
    out.push({ id: i + 1, time: r[0], name: r[1], message: r[2], photo: r[3], stickers: r[4], tone: r[5], likes: Number(r[6]) || 0 });
  }
  return json_({ ok: true, data: out });
}

/** POST: {action:'add', name, message, tone, stickers, photo(dataURL)} hoặc {action:'like', id} */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const sh = sheet_();
    if (b.action === 'like') {
      const row = Number(b.id);
      if (row >= 2 && row <= sh.getLastRow()) {
        const c = sh.getRange(row, 7);
        c.setValue((Number(c.getValue()) || 0) + 1);
      }
      return json_({ ok: true });
    }
    const name = clean_(b.name, 40), message = clean_(b.message, 300);
    if (!name || !message) return json_({ ok: false, error: 'missing' });
    let photoId = '';
    if (b.photo && String(b.photo).indexOf('data:image/') === 0) {
      const base64 = String(b.photo).split(',')[1];
      if (base64.length < 2.5e6) {
        const blob = Utilities.newBlob(Utilities.base64Decode(base64), 'image/jpeg', 'guestbook_' + Date.now() + '.jpg');
        const f = folder_().createFile(blob);
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        photoId = f.getId();
      }
    }
    const stickers = Array.isArray(b.stickers) ? b.stickers.slice(0, 8).map(function (t) {
      return { s: clean_(t.s, 20), x: Number(t.x) || 0, y: Number(t.y) || 0, r: Number(t.r) || 0 };
    }) : [];
    const tone = ['cream', 'sky', 'pink', 'mint'].indexOf(b.tone) >= 0 ? b.tone : 'cream';
    sh.appendRow([new Date(), name, message, photoId, JSON.stringify(stickers), tone, 0, '']);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
