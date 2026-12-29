/* Tantool tool: url (url-encoder-decoder) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.url = { title: 'URL Encoder/Decoder', icon: '🔗', content: '<div class="tool-area"><label>Input URL:</label><textarea id="urlInput" placeholder="Enter URL to encode/decode"></textarea></div><button class="action-btn" onclick="executeURLEncode()">🔒 Encode URL</button><button class="action-btn secondary" onclick="executeURLDecode()">🔓 Decode URL</button><div class="result-area" id="urlResult"></div>' };
function executeURLEncode() {
const input = document.getElementById('urlInput').value;
if (!input) { showNotification('Enter URL', 'error'); return; }
displayTextResult('urlResult', 'Encoded:', encodeURIComponent(input));
showNotification('Encoded!');
}
function executeURLDecode() {
const input = document.getElementById('urlInput').value;
if (!input) { showNotification('Enter URL', 'error'); return; }
try { displayTextResult('urlResult', 'Decoded:', decodeURIComponent(input)); showNotification('Decoded!'); }
catch(e) { showNotification('Invalid URL', 'error'); }
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
