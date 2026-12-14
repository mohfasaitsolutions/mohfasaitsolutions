/**
 * Mohfasa website leads -> Google Sheet.
 * Paste this into the sheet's Extensions > Apps Script. Steps: LEADS-SETUP.md
 */

// Make up a long random password. Put the same one in GOOGLE_SHEETS_SECRET.
const SECRET = 'CHANGE-ME';

// Optional backup email from your own Gmail. Leave '' if the Web3Forms email
// already arrives. Example: 'mohfasaitsolutions@gmail.com'
const NOTIFY_EMAIL = '';

const HEADERS = ['Date', 'Name', 'Phone', 'Email', 'Service', 'Requirement', 'Status', 'Notes', 'Form page', 'First page', 'Came from'];
const STATUSES = ['New', 'Contacted', 'Won', 'Lost'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const lead = JSON.parse(e.postData.contents);
    if (SECRET === 'CHANGE-ME' || lead.secret !== SECRET) return reply({ ok: false, error: 'Wrong secret' });

    lock.waitLock(8000);
    const sheet = getSheet();
    const row = sheet.getLastRow() + 1;
    const values = [lead.name, lead.phone, lead.email, lead.service, lead.message, 'New', '', lead.page, lead.landing, lead.referrer];

    // Plain-text format first, so a value starting with "=" or "+" is stored
    // as text and never runs as a formula.
    sheet.getRange(row, 2, 1, values.length).setNumberFormat('@').setValues([values.map(function (v) { return String(v || ''); })]);
    sheet.getRange(row, 1).setValue(new Date()).setNumberFormat('dd mmm yyyy, hh:mm');
    sheet.getRange(row, 7).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
    SpreadsheetApp.flush();

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail(
          NOTIFY_EMAIL,
          'New lead: ' + lead.name + ', ' + lead.phone,
          ['Name: ' + lead.name, 'Phone: ' + lead.phone, 'Email: ' + (lead.email || '-'), 'Service: ' + lead.service, '', lead.message].join('\n')
        );
      } catch (mailError) {
        console.error(mailError); // the lead is already saved
      }
    }
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName('Leads') || book.insertSheet('Leads');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
