/* Tantool tool: heicToJpg (heic-to-jpg-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.heicToJpg = { title: 'HEIC to JPG Converter', icon: '📱', added: '2026-10-30', desc: 'Convert iPhone HEIC photos to JPG or PNG in your browser without uploading them', content: '<div class="tool-area"><label>Select HEIC / HEIF photos</label><div class="upload-zone"><input type="file" id="heicFile" accept=".heic,.heif,image/heic,image/heif" multiple><div class="upload-zone-icon">📱</div><p>Click or drag one or more iPhone photos here</p></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="heicFmt">Output format</label><select id="heicFmt"><option value="jpg">JPG (smaller files)</option><option value="png">PNG (lossless, larger)</option></select></div><div class="tool-area"><label for="heicQ">JPG quality: <b id="heicQv">90</b>%</label><input type="range" id="heicQ" min="50" max="100" value="90" oninput="ntEl(&quot;heicQv&quot;).textContent=this.value"></div></div><button class="action-btn" onclick="ntHeicRun()">📱 Convert Photos</button><div id="heicResult" style="margin-top:.75rem"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntLoadScript(url){
window._ntScripts=window._ntScripts||{};
if(window._ntScripts[url])return window._ntScripts[url];
window._ntScripts[url]=new Promise(function(res,rej){
var s=document.createElement('script');s.src=url;s.async=true;
s.onload=function(){res();};
s.onerror=function(){delete window._ntScripts[url];rej(new Error('Could not load '+url));};
document.head.appendChild(s);
});
return window._ntScripts[url];
}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
var _ntHeicUrls=[];
function ntSz(n){return n>=1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(1)+' KB';}
async function ntHeicRun(){
var files=ntEl('heicFile').files,out=ntEl('heicResult');
if(!files||!files.length){ntNotify('Choose one or more HEIC photos first','error');return;}
var fmt=ntEl('heicFmt').value,q=Math.min(1,Math.max(0.1,parseFloat(ntEl('heicQ').value)/100||0.9));
for(var u=0;u<_ntHeicUrls.length;u++)URL.revokeObjectURL(_ntHeicUrls[u]);
_ntHeicUrls=[];
out.innerHTML=ntMsg('Loading the converter...');
try{await ntLoadScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');}
catch(e){out.innerHTML=ntMsg('Could not load the converter library. Check your internet connection and try again.');return;}
var html='';
for(var i=0;i<files.length;i++){
var f=files[i];
out.innerHTML=html+ntMsg('Converting '+(i+1)+' of '+files.length+': '+ntEsc(f.name)+' ...');
try{
var r=await window.heic2any({blob:f,toType:fmt==='png'?'image/png':'image/jpeg',quality:q});
if(Array.isArray(r))r=r[0];
var url=URL.createObjectURL(r);_ntHeicUrls.push(url);
var nm=f.name.replace(/\.(heic|heif)$/i,'')+(fmt==='png'?'.png':'.jpg');
html+='<div style="display:flex;gap:.75rem;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.6rem;margin-top:.5rem"><img src="'+url+'" alt="Preview" style="width:64px;height:64px;object-fit:cover;border-radius:8px"><div style="flex:1;min-width:0;font-size:.85rem"><div style="font-weight:600;word-break:break-all">'+ntEsc(nm)+'</div><div style="color:var(--text-muted)">'+ntSz(f.size)+' &rarr; '+ntSz(r.size)+'</div></div><a class="action-btn" style="width:auto;padding:.45rem .9rem;font-size:.8rem;text-decoration:none" href="'+url+'" download="'+ntEsc(nm)+'">Download</a></div>';
}catch(err){
html+='<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.6rem;margin-top:.5rem;font-size:.85rem"><b>'+ntEsc(f.name)+'</b><br><span style="color:var(--text-muted)">Could not convert this file. It may not be a HEIC/HEIF image, or it uses a variant this browser library cannot decode.</span></div>';
}
}
out.innerHTML=html;
}
// ===== IMAGE TO TEXT (OCR) =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
