/* Tantool tool: jsMinify (javascript-minifier) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.jsMinify = { title: 'JavaScript Minifier', icon: '⚙️', content: '<div class="tool-area"><label>JavaScript Input:</label><textarea id="jsMinInput" placeholder="Paste your JavaScript code here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execJSMinify()">⚡ Minify JS</button><div class="result-area" id="jsMinResult"></div>' };
function execJSMinify() {
var input=document.getElementById('jsMinInput').value;
if(!input){showNotification('Enter JavaScript','error');return;}
// Tokenize so we never touch the *inside* of strings/template literals/comments —
// the old version used a single blind regex that corrupted any code containing
// URLs, strings with punctuation, or comment-like text inside strings.
var tokens = input.match(/`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[^`"'\/]+|\/(?![*\/])/g) || [];
var out = '';
tokens.forEach(function(tok){
  var c = tok.charAt(0);
  if (c === '"' || c === "'" || c === '`') {
    out += tok;
  } else if (tok.slice(0,2) === '//' || tok.slice(0,2) === '/*') {
    out += ' ';
  } else {
    out += tok.replace(/([+\-])[ \t]+(?=[+\-])/g,'$1\u0001').replace(/\s*([=+\-*\/&|!<>{}();,:\[\]?])\s*/g,'$1').replace(/[ \t]+/g,' ').replace(/\n+/g,'\n').replace(/\u0001/g,' ');
  }
});
out = out.replace(/\n{2,}/g,'\n').trim();
displayTextResult('jsMinResult','Minified JS ('+input.length+' → '+out.length+' chars):',out);
showNotification('Minified!');
}
// ===== XML FORMATTER =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
