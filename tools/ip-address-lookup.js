/* Tantool tool: ipLookup (ip-address-lookup) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.ipLookup = { title: 'IP Address Lookup', icon: '🌐', content: '<div class="tool-area"><label>IP Address (leave blank to use your IP)</label><input type="text" id="ipInput" placeholder="e.g. 8.8.8.8" style="font-family:monospace"></div><button class="action-btn" onclick="execIPLookup()">🌐 Lookup IP</button><div class="result-area" id="ipResult"></div>' };
function execIPLookup() {
var ip=document.getElementById('ipInput').value.trim();
var r=document.getElementById('ipResult');
r.innerHTML='<p style="color:var(--text-muted)">🔍 Looking up...</p>';
function renderIP(d){
r.innerHTML='<div style="display:grid;gap:.4rem">'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">IP</span><strong>'+(d.ip||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Country</span><strong>'+(d.country_name||d.country||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Region</span><strong>'+(d.region||d.region_name||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">City</span><strong>'+(d.city||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">ISP / Org</span><strong>'+(d.org||d.asn||d.isp||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Timezone</span><strong>'+(d.timezone||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Latitude</span><strong>'+(d.latitude||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Longitude</span><strong>'+(d.longitude||'—')+'</strong></div>'+
'</div>';showNotification('Done!');
}
function tryFallback(){
fetch('https://ipwho.is/'+(ip||'json'))
.then(function(res){return res.json();})
.then(function(d){if(d.success!==false){renderIP(d);}else{r.innerHTML='<p style="color:var(--danger)">Failed to lookup IP. Please try again.</p>';}})
.catch(function(){r.innerHTML='<p style="color:var(--danger)">Failed to lookup IP. Both services unavailable. Please try again later.</p>';});
}
fetch('https://ipapi.co/'+(ip||'json')+'/json/')
.then(function(res){if(!res.ok)throw new Error('API error');return res.json();})
.then(function(d){if(d.error)throw new Error(d.reason||'API error');renderIP(d);})
.catch(function(){tryFallback();});
}
// ===== USER AGENT PARSER =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
