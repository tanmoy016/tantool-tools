/* Tantool tool: color (color-picker-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.color = { title: 'Color Picker & Converter', icon: '🎨', content: '<div class="tool-area"><label>Pick a Color:</label><input type="color" id="colorPicker" value="#00b341" style="width:100%;height:70px;cursor:pointer;border-radius:10px;border:2px solid var(--border);"><div class="color-preview" id="colorPreview" style="background:#00b341"></div></div><button class="action-btn" onclick="executeColorConvert()">🎨 Get Color Codes</button><div class="result-area" id="colorResult"></div>' };
function executeColorConvert() {
const color = document.getElementById('colorPicker').value;
document.getElementById('colorPreview').style.background = color;
const r = parseInt(color.substr(1,2),16);
const g = parseInt(color.substr(3,2),16);
const b = parseInt(color.substr(5,2),16);
const rgb = 'rgb(' + r + ', ' + g + ', ' + b + ')';
const hId = _storeClip(color.toUpperCase());
const rId = _storeClip(rgb);
document.getElementById('colorResult').innerHTML = '<div style="width:100%;height:80px;background:' + color + ';border-radius:10px;margin-bottom:1rem;border:1px solid var(--border)"></div><p><strong>HEX:</strong> ' + color.toUpperCase() + '</p><p><strong>RGB:</strong> ' + rgb + '</p><button class="copy-btn" onclick="copyStored(\'' + hId + '\')">📋 HEX</button><button class="copy-btn" onclick="copyStored(\'' + rId + '\')">📋 RGB</button>';
showNotification('Converted!');
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
