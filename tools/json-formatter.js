/* Tantool tool: json (json-formatter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.json = { title: 'JSON Formatter & Validator', icon: '📋', content: '<div class="tool-area"><label>JSON Input:</label><textarea id="jsonInput" placeholder=\'{"key": "value"}\'></textarea></div><button class="action-btn" onclick="executeJSONFormat()">✨ Format JSON</button><button class="action-btn secondary" onclick="executeJSONMinify()">📦 Minify JSON</button><div class="result-area" id="jsonResult"></div>' };
function executeJSONFormat() {
const input = document.getElementById('jsonInput').value;
if (!input) { showNotification('Enter JSON', 'error'); return; }
try { displayTextResult('jsonResult', 'Formatted:', JSON.stringify(JSON.parse(input), null, 4)); showNotification('Formatted!'); }
catch(e) { showNotification('Invalid JSON', 'error'); }
}
function executeJSONMinify() {
const input = document.getElementById('jsonInput').value;
if (!input) { showNotification('Enter JSON', 'error'); return; }
try { displayTextResult('jsonResult', 'Minified:', JSON.stringify(JSON.parse(input))); showNotification('Minified!'); }
catch(e) { showNotification('Invalid JSON', 'error'); }
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
