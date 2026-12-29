/* Tantool tool: basicCalc (basic-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.basicCalc = { title: 'Basic Calculator', icon: '🔢', content: '<div class="tool-area" style="padding:0"><div id="calcDisplay" style="background:var(--surface2);border:2px solid var(--border);border-radius:10px;padding:1rem 1.25rem;font-size:1.8rem;font-weight:700;text-align:right;min-height:64px;word-break:break-all;letter-spacing:-0.02em;color:var(--text);margin-bottom:0.75rem;font-family:\'Poppins\',sans-serif">0</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.4rem"><button class="calc-btn calc-op" onclick="calcInput(\'C\')">C</button><button class="calc-btn calc-op" onclick="calcInput(\'+/-\')">+/-</button><button class="calc-btn calc-op" onclick="calcInput(\'%\')">%</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'/\')">÷</button><button class="calc-btn" onclick="calcInput(\'7\')">7</button><button class="calc-btn" onclick="calcInput(\'8\')">8</button><button class="calc-btn" onclick="calcInput(\'9\')">9</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'*\')">×</button><button class="calc-btn" onclick="calcInput(\'4\')">4</button><button class="calc-btn" onclick="calcInput(\'5\')">5</button><button class="calc-btn" onclick="calcInput(\'6\')">6</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'-\')">−</button><button class="calc-btn" onclick="calcInput(\'1\')">1</button><button class="calc-btn" onclick="calcInput(\'2\')">2</button><button class="calc-btn" onclick="calcInput(\'3\')">3</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'+\')" style="grid-row:span 2">+</button><button class="calc-btn" onclick="calcInput(\'0\')" style="grid-column:span 2">0</button><button class="calc-btn" onclick="calcInput(\'.\')">.</button><button class="calc-btn calc-primary" onclick="calcInput(\'=\')">＝</button></div></div><style>.calc-btn{padding:.9rem;font-size:1.1rem;font-weight:700;border:2px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);cursor:pointer;transition:.15s;font-family:\'Poppins\',sans-serif;min-height:52px}.calc-btn:hover{background:var(--primary-light);border-color:var(--primary)}.calc-op{background:var(--surface2);color:var(--primary)}.calc-primary{background:var(--primary);color:#fff;border-color:var(--primary)}.calc-primary:hover{background:var(--primary-dark)}</style>' };
var _calcVal = '0', _calcOp = null, _calcPrev = null, _calcNewNum = true;
function calcInput(k) {
var d = document.getElementById('calcDisplay');
if (k === 'C') { _calcVal = '0'; _calcOp = null; _calcPrev = null; _calcNewNum = true; d.textContent = '0'; return; }
if (k === '+/-') { _calcVal = String(-parseFloat(_calcVal)); d.textContent = _calcVal; return; }
if (k === '%') { _calcVal = String(parseFloat(_calcVal) / 100); d.textContent = _calcVal; return; }
if (['+', '-', '*', '/'].includes(k)) {
if (_calcOp !== null && _calcPrev !== null && !_calcNewNum) { calcInput('='); }
_calcPrev = parseFloat(_calcVal); _calcOp = k; _calcNewNum = true; return;
}
if (k === '=') {
if (_calcOp === null || _calcPrev === null) return;
var a = _calcPrev, b = parseFloat(_calcVal), res;
if (_calcOp === '+') res = a + b;
else if (_calcOp === '-') res = a - b;
else if (_calcOp === '*') res = a * b;
else if (_calcOp === '/') res = b === 0 ? 'Error' : a / b;
if (typeof res === 'string') { _calcVal = '0'; _calcOp = null; _calcPrev = null; _calcNewNum = true; d.textContent = res; return; }
_calcVal = String(parseFloat(res.toFixed(10))); _calcOp = null; _calcPrev = null; _calcNewNum = true;
d.textContent = _calcVal; return;
}
if (k === '.') {
if (_calcNewNum) { _calcVal = '0.'; _calcNewNum = false; }
else if (!_calcVal.includes('.')) _calcVal += '.';
d.textContent = _calcVal; return;
}
if (_calcNewNum) { _calcVal = k; _calcNewNum = false; }
else { _calcVal = _calcVal === '0' ? k : _calcVal + k; }
d.textContent = _calcVal;
}
// ===== SCIENTIFIC CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
