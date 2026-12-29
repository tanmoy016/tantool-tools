/* Tantool tool: jsonToCsv (json-to-csv-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.jsonToCsv = { title: 'JSON to CSV Converter', icon: '🔄', content: '<div class="tool-area"><label>JSON Input (array of objects):</label><textarea id="jtcInput" placeholder=\'[{"name":"Alice","age":30},{"name":"Bob","age":25}]\' style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execJSONtoCSV()">🔄 Convert to CSV</button><div class="result-area" id="jtcResult"></div>' };
function execJSONtoCSV() {
var input=document.getElementById('jtcInput').value.trim();
if(!input){showNotification('Enter JSON','error');return;}
try{
var data=JSON.parse(input);
if(!Array.isArray(data)){showNotification('JSON must be an array','error');return;}
var headers=Object.keys(data[0]);
var csv=[headers.join(',')];
data.forEach(function(row){csv.push(headers.map(function(h){var v=row[h]===undefined?'':String(row[h]);return v.includes(',')? '"'+v+'"':v;}).join(','));});
displayTextResult('jtcResult','CSV Output:',csv.join('\n'));
showNotification('Converted!');
}catch(e){showNotification('Invalid JSON: '+e.message,'error');}
}
// ===== IP LOOKUP =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
