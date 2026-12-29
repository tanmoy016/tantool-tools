/* Tantool tool: keywordDensity (keyword-density-checker) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.keywordDensity = { title: 'Keyword Density Checker', icon: '🔍', content: '<div class="tool-area"><label>Paste Your Content:</label><textarea id="kdContent" placeholder="Paste article or webpage content here..." style="min-height:150px"></textarea></div><div class="tool-area"><label>Target Keyword (optional)</label><input type="text" id="kdKeyword" placeholder="e.g. digital marketing"></div><button class="action-btn" onclick="execKeywordDensity()">🔍 Analyze Density</button><div class="result-area" id="kdResult"></div>' };
function execKeywordDensity() {
var content=document.getElementById('kdContent').value.trim();
var keyword=document.getElementById('kdKeyword').value.trim().toLowerCase();
if(!content){showNotification('Enter content','error');return;}
var words=content.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(function(w){return w.length>2;});
var total=words.length;
var freq={};words.forEach(function(w){freq[w]=(freq[w]||0)+1;});
var sorted=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,20);
var html='<p style="font-size:.88rem;color:var(--text-muted);margin-bottom:.75rem">Total words: <strong>'+total+'</strong></p>';
if(keyword){var kc=freq[keyword]||0;var kd=((kc/total)*100).toFixed(2);html+='<div style="background:var(--primary-light);border:1px solid rgba(0,179,65,.3);border-radius:8px;padding:.75rem;margin-bottom:.75rem"><p style="font-weight:700">Target: "'+keyword+'"</p><p style="color:var(--text-muted);font-size:.88rem">Count: <strong>'+kc+'</strong> | Density: <strong>'+kd+'%</strong></p></div>';}
html+='<p style="font-weight:700;margin-bottom:.5rem">Top Keywords:</p><div style="display:grid;gap:.3rem">';
sorted.forEach(function(w){var pct=((freq[w]/total)*100).toFixed(2);html+='<div style="display:flex;align-items:center;gap:.5rem"><span style="min-width:80px;font-size:.88rem;color:var(--text)">'+w+'</span><div style="flex:1;height:8px;background:var(--border);border-radius:99px"><div style="width:'+pct+'%;height:100%;background:var(--primary);border-radius:99px"></div></div><span style="font-size:.78rem;color:var(--text-muted);min-width:60px;text-align:right">'+freq[w]+'× ('+pct+'%)</span></div>';});
html+='</div>';
document.getElementById('kdResult').innerHTML=html;
showNotification('Done!');
}
// ===== META TAG ANALYZER =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
