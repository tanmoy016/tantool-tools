/* Tantool tool: csvToJson (csv-to-json-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.csvToJson = { title: 'CSV to JSON Converter', icon: '🔄', content: '<div class="tool-area"><label>CSV Input:</label><textarea id="csvInput" placeholder="name,age,city&#10;Alice,30,NYC&#10;Bob,25,LA" style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><div class="tool-area"><label>Delimiter</label><select id="csvDelim"><option value=",">Comma (,)</option><option value=";">Semicolon (;)</option><option value="\t">Tab</option><option value="|">Pipe (|)</option></select></div><button class="action-btn" onclick="execCSVtoJSON()">🔄 Convert to JSON</button><div class="result-area" id="csvResult"></div>' };
function execCSVtoJSON() {
var input=document.getElementById('csvInput').value.trim();
var delim=document.getElementById('csvDelim').value;
if(!input){showNotification('Enter CSV','error');return;}
try{
var lines=input.split('\n').filter(function(l){return l.trim();});
var headers=lines[0].split(delim).map(function(h){return h.trim().replace(/^"|"$/g,'');});
var result=lines.slice(1).map(function(line){
var vals=line.split(delim).map(function(v){return v.trim().replace(/^"|"$/g,'');});
var obj={};headers.forEach(function(h,i){obj[h]=vals[i]||'';});return obj;
});
displayTextResult('csvResult','JSON Output:',JSON.stringify(result,null,2));
showNotification('Converted!');
}catch(e){showNotification('Error: '+e.message,'error');}
}
// ===== JSON TO CSV =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
