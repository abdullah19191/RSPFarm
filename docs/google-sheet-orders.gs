/**
 * R&S Poultry: order log + instant email.
 * Paste this whole file into Extensions > Apps Script of your "R&S Poultry Orders" Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Put the web app URL in Vercel as ORDER_WEBHOOK_URL and the SECRET below as ORDER_WEBHOOK_SECRET.
 */
const SECRET = "r4CTWrxBOSQ_JffdOsAz1RMx"; // must match ORDER_WEBHOOK_SECRET in Vercel
const SHEET_NAME = "Orders";
const HEADERS = ["Received (PKT)", "Order ref", "Status", "Type", "Name", "Phone", "WhatsApp", "Email", "Area", "Address",
  "Landmark", "Instructions", "Delivery day", "Items", "Subtotal (Rs)", "Delivery (Rs)", "Total (Rs)", "Chat with customer"];

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out("bad request"); }
  if (d.secret !== SECRET) return out("forbidden");

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold"); }

  const chat = waLink(d.whatsapp || d.phone, "Assalam o Alaikum " + (d.name || "") + ", this is R&S Poultry Family Farm about your order " + d.ref + ".");
  sh.appendRow([d.createdAt, d.ref, "New (check WhatsApp)", d.type, d.name, d.phone, d.whatsapp, d.email || "", d.area, d.address,
    d.landmark || "", d.instructions || "", d.deliveryDay || "", d.items, d.subtotal, d.delivery === null ? "" : d.delivery, d.total, chat]
    .map(safe));

  const to = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({
    to: to,
    subject: "New order " + d.ref + " | Rs. " + d.total + " | " + d.name + ", " + d.area,
    body: d.message +
      "\n\n----------------------------------------\n" +
      "This order was placed on the website. The customer may or may not have pressed Send in WhatsApp.\n" +
      "If you don't see their WhatsApp message, contact them here:\n" + chat + "\n",
  });
  return out("ok");
}

// Pakistani mobile (03xx...) to a wa.me chat link.
function waLink(phone, text) {
  let n = String(phone || "").replace(/\D/g, "");
  if (n.indexOf("0") === 0) n = "92" + n.slice(1);
  return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(text) : "";
}
// Keep leading zeros and stop anything that looks like a formula from running in the sheet.
function safe(v) {
  if (typeof v !== "string") return v;
  return /^[=+\-@0]/.test(v) ? "'" + v : v;
}
function out(s) { return ContentService.createTextOutput(s); }

// Run this once from the editor (select testSetup, press Run) to grant permissions and see a sample row + email.
function testSetup() {
  doPost({ postData: { contents: JSON.stringify({
    secret: SECRET, ref: "RS-TEST-0001", createdAt: new Date().toLocaleString(), type: "One-time order",
    name: "Test Customer", phone: "03001234567", whatsapp: "03001234567", email: "", area: "Clifton",
    address: "Test address, Block 5", items: "12 Desi Eggs x 1 = Rs. 1,149", subtotal: 1149, delivery: 200, total: 1349,
    message: "TEST ORDER: delete this row." }) } });
}
