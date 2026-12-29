/* Tantool tool: htmlentity (html-entity-encoder-decoder) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.htmlentity = { title: 'HTML Entity Encoder/Decoder', icon: '💻', content: '<div class="tool-area"><label>Input Text:</label><textarea id="htmlEntityInput" placeholder="Enter HTML to encode/decode"></textarea></div><button class="action-btn" onclick="executeHTMLEncode()">🔒 Encode to Entities</button><button class="action-btn secondary" onclick="executeHTMLDecode()">🔓 Decode from Entities</button><div class="result-area" id="htmlEntityResult"></div>' };
function executeHTMLEncode() {
const input = document.getElementById('htmlEntityInput').value;
if (!input) { showNotification('Enter HTML', 'error'); return; }
displayTextResult('htmlEntityResult', 'Encoded:', input.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'));
showNotification('Encoded!');
}
function executeHTMLDecode() {
const input = document.getElementById('htmlEntityInput').value;
if (!input) { showNotification('Enter entities', 'error'); return; }
const ta = document.createElement('textarea'); ta.innerHTML = input;
displayTextResult('htmlEntityResult', 'Decoded:', ta.value);
showNotification('Decoded!');
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
