/* Tantool tool: base64 (base64-encoder-decoder) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.base64 = { title: 'Base64 Encoder/Decoder', icon: '🔤', content: '<div class="tool-area"><label>Input Text:</label><textarea id="base64Input" placeholder="Enter text to encode/decode"></textarea></div><button class="action-btn" onclick="executeBase64Encode()">🔒 Encode to Base64</button><button class="action-btn secondary" onclick="executeBase64Decode()">🔓 Decode from Base64</button><div class="result-area" id="base64Result"></div>' };
function executeBase64Encode() {
const input = document.getElementById('base64Input').value;
if (!input) { showNotification('Enter text', 'error'); return; }
try {
const bytes = new TextEncoder().encode(input);
let binary = ''; bytes.forEach(b => binary += String.fromCharCode(b));
displayTextResult('base64Result', 'Encoded:', btoa(binary));
showNotification('Encoded!');
} catch(e) { showNotification('Error: ' + e.message, 'error'); }
}
function executeBase64Decode() {
const input = document.getElementById('base64Input').value.trim();
if (!input) { showNotification('Enter Base64', 'error'); return; }
try {
const binary = atob(input);
const bytes = new Uint8Array(binary.length);
for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
displayTextResult('base64Result', 'Decoded:', new TextDecoder().decode(bytes));
showNotification('Decoded!');
} catch(e) { showNotification('Invalid Base64', 'error'); }
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
