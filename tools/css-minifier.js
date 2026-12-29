/* Tantool tool: cssMinify (css-minifier) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.cssMinify = { title: 'CSS Minifier', icon: '🎨', content: '<div class="tool-area"><label>CSS Input:</label><textarea id="cssInput" placeholder="Paste your CSS code here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execCSSMinify()">⚡ Minify CSS</button><button class="action-btn secondary" onclick="execCSSBeautify()">✨ Beautify CSS</button><div class="result-area" id="cssResult"></div>' };
function execCSSMinify() {
var input=document.getElementById('cssInput').value;
if(!input){showNotification('Enter CSS','error');return;}
var min=input.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s*([{};,>])\s*/g,'$1').replace(/:\s+/g,':').replace(/;\}/g,'}').replace(/\s+/g,' ').trim();
displayTextResult('cssResult','Minified CSS ('+input.length+' → '+min.length+' chars, '+Math.round((1-min.length/input.length)*100)+'% smaller):',min);
showNotification('Minified!');
}
function execCSSBeautify() {
var input=document.getElementById('cssInput').value;
if(!input){showNotification('Enter CSS','error');return;}
var out=input.replace(/\{/g,' {\n  ').replace(/;/g,';\n  ').replace(/\}/g,'\n}\n').replace(/,\s*/g,',\n').replace(/\n  \n/g,'\n').replace(/  \}/g,'}').trim();
displayTextResult('cssResult','Beautified CSS:',out);
showNotification('Done!');
}
// ===== JS MINIFIER =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
