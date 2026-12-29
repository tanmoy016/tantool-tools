/* Tantool tool: uuid (uuid-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.uuid = { title: 'UUID Generator', icon: '🆔', content: '<div class="tool-area"><label>Number of UUIDs:</label><input type="number" id="uuidCount" value="1" min="1" max="100"></div><button class="action-btn" onclick="executeUUID()">⚡ Generate UUIDs</button><div class="result-area" id="uuidResult"></div>' };
function generateUUID() {
  var cr = window.crypto || window.msCrypto;
  if (cr && typeof cr.randomUUID === 'function') return cr.randomUUID();
  var b = new Uint8Array(16); cr.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
  var h = Array.prototype.map.call(b, function(x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
// Tool logic — only parsed on homepage where the tools grid exists
function executeUUID() {
const count = parseInt(document.getElementById('uuidCount').value);
const uuids = [];
for (let i = 0; i < count; i++) uuids.push(generateUUID());
displayTextResult('uuidResult', 'UUIDs:', uuids.join('\n'));
showNotification('Generated!');
}
// ===== REMOVE EXTRA SPACES =====
// ===== BASIC CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
