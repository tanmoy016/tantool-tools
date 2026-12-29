/* Tantool tool: qrcode (qr-code-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.qrcode = { title: 'QR Code Generator', icon: '📱', content: '<div class="tool-area"><label>Enter text or URL:</label><textarea id="qrInput" placeholder="https://example.com"></textarea></div><button class="action-btn" onclick="executeQRCode()">⚡ Generate QR Code</button><div class="result-area" id="qrResult"></div>' };
function generateQRCode(text, callback) {
if (window.QRCode) { _doQR(text, callback); return; }
var s = document.createElement('script');
s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; s.crossOrigin = 'anonymous';
s.onload = function() { _doQR(text, callback); };
s.onerror = function() { callback(null, 'Failed to load QR library'); };
document.head.appendChild(s);
}
function _doQR(text, callback) {
var container = document.createElement('div');
container.style.display = 'inline-block';
try {
new QRCode(container, { text: text, width: 256, height: 256, correctLevel: QRCode.CorrectLevel.M });
callback(container, null);
} catch(e) { callback(null, e.message); }
}
function executeQRCode() {
const input = document.getElementById('qrInput').value.trim();
if (!input) { showNotification('Enter text', 'error'); return; }
const result = document.getElementById('qrResult');
result.innerHTML = '<p style="text-align:center;padding:1rem">⏳ Generating...</p>';
generateQRCode(input, (container, err) => {
if (err || !container) { result.innerHTML = '<p style="color:var(--danger)">Error</p>'; return; }
result.innerHTML = '<p style="font-weight:600;margin-bottom:0.5rem">QR Code:</p>';
result.appendChild(container);
const canvas = container.querySelector('canvas');
if (canvas) {
const btn = document.createElement('button');
btn.className = 'download-btn'; btn.textContent = '⬇️ Download';
btn.onclick = () => { const a = document.createElement('a'); a.download = 'qr.png'; a.href = canvas.toDataURL(); a.click(); };
result.appendChild(btn);
}
showNotification('Generated!');
});
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
