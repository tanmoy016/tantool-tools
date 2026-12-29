/* Tantool tool: textcase (text-case-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.textcase = { title: 'Text Case Converter', icon: '🔡', content: '<div class="tool-area"><label>Enter Text:</label><textarea id="textCaseInput" placeholder="Enter your text here"></textarea></div><button class="action-btn" onclick="executeTextCase(\'upper\')">UPPERCASE</button><button class="action-btn secondary" onclick="executeTextCase(\'lower\')">lowercase</button><button class="action-btn secondary" onclick="executeTextCase(\'title\')">Title Case</button><button class="action-btn secondary" onclick="executeTextCase(\'sentence\')">Sentence case</button><div class="result-area" id="textCaseResult"></div>' };
function executeTextCase(type) {
const input = document.getElementById('textCaseInput').value;
if (!input) { showNotification('Enter text', 'error'); return; }
let result;
if (type === 'upper') result = input.toUpperCase();
else if (type === 'lower') result = input.toLowerCase();
else if (type === 'title') result = input.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase());
else result = input.toLowerCase().replace(/(^\w|\.\s+\w)/g, t => t.toUpperCase());
displayTextResult('textCaseResult', 'Result:', result);
showNotification('Converted!');
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
