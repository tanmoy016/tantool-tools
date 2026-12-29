/* Tantool tool: uaParser (user-agent-parser) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.uaParser = { title: 'User Agent Parser', icon: '🖥️', content: '<div class="tool-area"><label>User Agent String:</label><textarea id="uaInput" style="font-family:monospace;font-size:.85rem;min-height:80px"></textarea></div><button class="action-btn secondary" style="margin-bottom:.5rem" onclick="document.getElementById(\'uaInput\').value=navigator.userAgent">📋 Use My Browser</button><button class="action-btn" onclick="execUAParser()">🖥️ Parse User Agent</button><div class="result-area" id="uaResult"></div>' };
function execUAParser() {
var ua=document.getElementById('uaInput').value||navigator.userAgent;
if(!ua){document.getElementById('uaInput').value=navigator.userAgent;return;}
var browser='Unknown',os='Unknown',device='Desktop';
if(/Firefox\/(\d+)/.test(ua))browser='Firefox '+RegExp.$1;
else if(/Chrome\/(\d+)/.test(ua)&&!/Chromium|Edg/.test(ua))browser='Chrome '+RegExp.$1;
else if(/Edg\/(\d+)/.test(ua))browser='Edge '+RegExp.$1;
else if(/Safari\/(\d+)/.test(ua)&&!/Chrome/.test(ua))browser='Safari';
else if(/OPR\/(\d+)/.test(ua)||/Opera\/(\d+)/.test(ua))browser='Opera';
if(/Windows NT 10\.0/.test(ua))os='Windows 10/11';
else if(/Windows NT 6\.3/.test(ua))os='Windows 8.1';
else if(/Windows NT 6\.1/.test(ua))os='Windows 7';
else if(/Mac OS X/.test(ua))os='macOS';
else if(/Android (\d+)/.test(ua))os='Android '+RegExp.$1;
else if(/iPhone OS (\d+)/.test(ua))os='iOS '+RegExp.$1;
else if(/Linux/.test(ua))os='Linux';
if(/Mobile|Android|iPhone|iPad/.test(ua))device=/iPad/.test(ua)?'Tablet':'Mobile';
document.getElementById('uaResult').innerHTML='<div style="display:grid;gap:.4rem">'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Browser</span><strong>'+browser+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Operating System</span><strong>'+os+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Device Type</span><strong>'+device+'</strong></div>'+
'</div><details style="margin-top:.75rem"><summary style="cursor:pointer;font-size:.82rem;color:var(--text-muted)">Raw UA String</summary><p style="font-family:monospace;font-size:.75rem;word-break:break-all;margin-top:.5rem;color:var(--text-muted)">'+ua+'</p></details>';
showNotification('Parsed!');
}
// ===== META TAG GENERATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
