/**
 * 783LABS — free SEO check-up sign-ups.
 *
 * Paste into the Google Sheet's Apps Script editor (Extensions → Apps Script),
 * then deploy as a web app (Execute as: Me, Who has access: Anyone).
 * Each sign-up from the website is added as a row to the "Signups" tab,
 * and a notification email is sent to NOTIFY_EMAIL.
 */

const NOTIFY_EMAIL = 'hello@783-labs.com';
const SHEET_NAME = 'Signups';
const HEADERS = ['Submitted at', 'Email', 'Website', 'Name', 'Page'];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Bots fill the hidden "company_fax" field; accept quietly and store nothing.
  if (p.company_fax) return json({ ok: true });

  const email = text(p.email, 254);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'invalid_email' });
  const website = text(p.website, 300);
  const name = text(p.name, 120);
  const page = text(p.page, 300);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet().appendRow([new Date(), cell(email), cell(website), cell(name), cell(page)]);
  } finally {
    lock.releaseLock();
  }

  // The row is already saved, so a mail problem doesn't fail the sign-up.
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email,
      name: '783LABS website',
      subject: 'New free SEO check-up sign-up: ' + (website || email),
      body: [
        'New free SEO check-up sign-up from the website.',
        '',
        'Email:   ' + email,
        'Website: ' + (website || '—'),
        'Name:    ' + (name || '—'),
        'Time:    ' + new Date().toString(),
        '',
        'Reply to this email to answer them directly.',
        'All sign-ups: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      ].join('\n'),
    });
  } catch (err) {
    console.error('Notification email failed: ' + err);
  }

  return json({ ok: true });
}

// Lets you open the web app URL in a browser to check it's live.
function doGet() {
  return json({ ok: true, service: '783labs-signups' });
}

// Run once from the editor: it asks for permissions, then adds a test row and sends a test email.
function sendTestSignup() {
  const out = doPost({ parameter: { email: 'test@example.com', website: 'example.com', name: 'Test sign-up', page: 'Apps Script editor' } });
  console.log(out.getContent());
}

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function text(v, max) {
  return String(v == null ? '' : v).trim().slice(0, max);
}

// Stop values like "=HYPERLINK(...)" from running as spreadsheet formulas.
function cell(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
