/* Tantool tool: imgToText (image-to-text-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.imgToText = { title: 'Image to Text Converter (OCR)', icon: '🔍', added: '2026-10-30', desc: 'Extract text from an image or screenshot with free OCR, Bangla and English supported', content: '<div class="tool-area"><label>Select an image (JPG, PNG or WebP)</label><div class="upload-zone"><input type="file" id="ocrFile" accept="image/*" onchange="ntOcrPreview()"><div class="upload-zone-icon">🔍</div><p>Click or drag a photo, scan or screenshot here</p></div></div><div id="ocrPrev" style="margin-bottom:.9rem"></div><div class="tool-area"><label for="ocrLang">Language in the image</label><select id="ocrLang"><option value="eng">English</option><option value="ben">Bangla (বাংলা)</option><option value="ben+eng">Bangla + English</option><option value="hin">Hindi</option><option value="ara">Arabic</option></select></div><button class="action-btn" onclick="ntOcrRun()">🔍 Extract Text</button><div id="ocrProg" style="margin:.75rem 0"></div><div class="tool-area"><label for="ocrOut">Extracted text</label><textarea id="ocrOut" placeholder="The text found in your image appears here. You can edit it before copying." style="min-height:200px"></textarea></div><button class="action-btn" onclick="ntCopy(\'ocrOut\')">📋 Copy Text</button><button class="action-btn secondary" onclick="ntDownloadId(\'ocrOut\',\'extracted-text.txt\')">⬇ Download .txt</button>' };
function ntEl(id){return document.getElementById(id);}
function ntEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCopy(id){
var el=ntEl(id);if(!el)return;
var t=(el.tagName==='TEXTAREA'||el.tagName==='INPUT')?el.value:(el.innerText||el.textContent);
if(!t){ntNotify('Nothing to copy','error');return;}
function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ntNotify('Copied!');}catch(e){ntNotify('Copy failed','error');}document.body.removeChild(ta);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ntNotify('Copied!');},fb);}else{fb();}
}
function ntDownload(name,text,mime){
var b=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;
document.body.appendChild(a);a.click();
setTimeout(function(){URL.revokeObjectURL(a.href);if(a.parentNode)a.parentNode.removeChild(a);},500);
}
function ntDownloadId(id,name){var el=ntEl(id);if(!el||!el.value){ntNotify('Nothing to download','error');return;}ntDownload(name,el.value);}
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
var _ntOcrUrl=null;
function ntOcrPreview(){
var f=ntEl('ocrFile').files[0],box=ntEl('ocrPrev');
if(_ntOcrUrl){URL.revokeObjectURL(_ntOcrUrl);_ntOcrUrl=null;}
if(!f){box.innerHTML='';return;}
_ntOcrUrl=URL.createObjectURL(f);
box.innerHTML='<img src="'+_ntOcrUrl+'" alt="Selected image" style="max-width:100%;max-height:240px;border-radius:10px;border:1px solid var(--border)">';
}
async function ntOcrRun(){
var f=ntEl('ocrFile').files[0],prog=ntEl('ocrProg'),out=ntEl('ocrOut');
if(!f){ntNotify('Choose an image first','error');return;}
var lang=ntEl('ocrLang').value;
prog.innerHTML=ntMsg('Loading the OCR engine (first run downloads about 10-30 MB of language data)...');
out.value='';
try{await ntLoadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');}
catch(e){prog.innerHTML=ntMsg('Could not load the OCR engine. Check your internet connection and try again.');return;}
try{
var r=await window.Tesseract.recognize(f,lang,{logger:function(m){
if(m&&m.status){var p=typeof m.progress==='number'?' '+Math.round(m.progress*100)+'%':'';prog.innerHTML=ntMsg(ntEsc(m.status)+p);}
}});
out.value=(r.data.text||'').replace(/\n{3,}/g,'\n\n').trim();
prog.innerHTML=out.value?ntMsg('Done. Confidence about '+Math.round(r.data.confidence)+'%. Always proofread the result.'):ntMsg('No text was found. Try a sharper, higher-contrast image or a different language.');
}catch(err){
prog.innerHTML=ntMsg('The OCR run failed ('+ntEsc(err&&err.message?err.message:'unknown error')+'). Try a smaller image or another language.');
}
}


// ===== IMAGE COMPRESSOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
