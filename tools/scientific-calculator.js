/* Tantool tool: sciCalc (scientific-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.sciCalc = { title: 'Scientific Calculator', icon: '🧮', content: '<div class="tool-area" style="padding:0"><div id="sciDisplay" style="background:var(--surface2);border:2px solid var(--border);border-radius:10px;padding:0.75rem 1rem;font-size:1.5rem;font-weight:700;text-align:right;min-height:56px;word-break:break-all;color:var(--text);margin-bottom:0.75rem;font-family:\'Poppins\',sans-serif">0</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.3rem"><button class="sci-btn" onclick="sciCalcFn(\'sin\')">sin</button><button class="sci-btn" onclick="sciCalcFn(\'cos\')">cos</button><button class="sci-btn" onclick="sciCalcFn(\'tan\')">tan</button><button class="sci-btn sci-op" onclick="sciInput(\'C\')">C</button><button class="sci-btn sci-op" onclick="sciInput(\'⌫\')">⌫</button><button class="sci-btn" onclick="sciCalcFn(\'log\')">log</button><button class="sci-btn" onclick="sciCalcFn(\'ln\')">ln</button><button class="sci-btn" onclick="sciCalcFn(\'sqrt\')">√</button><button class="sci-btn" onclick="sciInput(\'^\')">xʸ</button><button class="sci-btn sci-op" onclick="sciInput(\'(\')"> ( </button><button class="sci-btn" onclick="sciInput(\'π\')">π</button><button class="sci-btn" onclick="sciInput(\'e\')">e</button><button class="sci-btn" onclick="sciCalcFn(\'abs\')">|x|</button><button class="sci-btn" onclick="sciCalcFn(\'fact\')">n!</button><button class="sci-btn sci-op" onclick="sciInput(\')\')"> ) </button><button class="sci-btn" onclick="sciInput(\'7\')">7</button><button class="sci-btn" onclick="sciInput(\'8\')">8</button><button class="sci-btn" onclick="sciInput(\'9\')">9</button><button class="sci-btn sci-op" onclick="sciInput(\'/\')">÷</button><button class="sci-btn sci-op" onclick="sciInput(\'%\')">%</button><button class="sci-btn" onclick="sciInput(\'4\')">4</button><button class="sci-btn" onclick="sciInput(\'5\')">5</button><button class="sci-btn" onclick="sciInput(\'6\')">6</button><button class="sci-btn sci-op" onclick="sciInput(\'*\')">×</button><button class="sci-btn sci-op" onclick="sciInput(\'-\')">−</button><button class="sci-btn" onclick="sciInput(\'1\')">1</button><button class="sci-btn" onclick="sciInput(\'2\')">2</button><button class="sci-btn" onclick="sciInput(\'3\')">3</button><button class="sci-btn sci-op" onclick="sciInput(\'+\')">+</button><button class="sci-btn sci-primary" onclick="sciInput(\'=\')" style="grid-row:span 2">＝</button><button class="sci-btn" onclick="sciInput(\'0\')" style="grid-column:span 2">0</button><button class="sci-btn" onclick="sciInput(\'.\')">.</button><button class="sci-btn sci-op" onclick="sciInput(\'+/-\')">+/-</button></div></div><style>.sci-btn{padding:.6rem .25rem;font-size:.88rem;font-weight:700;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);cursor:pointer;transition:.15s;font-family:\'Poppins\',sans-serif;min-height:44px}.sci-btn:hover{background:var(--primary-light);border-color:var(--primary)}.sci-op{background:var(--surface2);color:var(--primary)}.sci-primary{background:var(--primary);color:#fff;border-color:var(--primary)}</style>' };
var _sciExpr = '';
function sciInput(k) {
var d = document.getElementById('sciDisplay');
if (k === 'C') { _sciExpr = ''; d.textContent = '0'; return; }
if (k === '⌫') { _sciExpr = _sciExpr.slice(0,-1); d.textContent = _sciExpr || '0'; return; }
if (k === '=') {
try {
var expr = _sciExpr.replace(/π/g, Math.PI.toString()).replace(/e/g, Math.E.toString()).replace(/\^/g, '**');
var res = Function('"use strict"; return (' + expr + ')')();
_sciExpr = String(parseFloat(res.toFixed(10))); d.textContent = _sciExpr;
} catch(e) { d.textContent = 'Error'; _sciExpr = ''; }
return;
}
if (k === '+/-') { _sciExpr = _sciExpr ? String(-parseFloat(_sciExpr)) : '0'; d.textContent = _sciExpr; return; }
_sciExpr += k; d.textContent = _sciExpr;
}
function sciCalcFn(fn) {
var d = document.getElementById('sciDisplay');
try {
var v = parseFloat(_sciExpr) || 0;
var res;
if (fn === 'sin') res = Math.sin(v * Math.PI / 180);
else if (fn === 'cos') res = Math.cos(v * Math.PI / 180);
else if (fn === 'tan') res = Math.tan(v * Math.PI / 180);
else if (fn === 'log') res = Math.log10(v);
else if (fn === 'ln') res = Math.log(v);
else if (fn === 'sqrt') res = Math.sqrt(v);
else if (fn === 'abs') res = Math.abs(v);
else if (fn === 'fact') { res = 1; for(var i=2;i<=v;i++) res*=i; }
_sciExpr = String(parseFloat(res.toFixed(10))); d.textContent = _sciExpr;
} catch(e) { d.textContent = 'Error'; }
}
// ===== PERCENTAGE CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
