/* Tantool tool: imgResize (image-resizer) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.imgResize = { title: 'Image Resizer', icon: '↔️', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="irFile" accept="image/*" onchange="loadImgPreview(\'irFile\',\'irPreview\')"><div class="upload-zone-icon">↔️</div><p>Click or drag an image</p></div></div><img id="irPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:.75rem;align-items:end"><div class="tool-area"><label>Width (px)</label><input type="number" id="irWidth" placeholder="800" min="1"></div><div style="padding-bottom:.5rem"><label><input type="checkbox" id="irLock" checked> 🔒</label></div><div class="tool-area"><label>Height (px)</label><input type="number" id="irHeight" placeholder="600" min="1"></div></div><button class="action-btn" onclick="execImgResize()">↔️ Resize & Download</button><div class="result-area" id="irResult"></div>' };
function loadImgPreview(inputId,previewId) {
var f=document.getElementById(inputId).files[0];
if(!f)return;
var prev=document.getElementById(previewId);
if(prev){var r=new FileReader();r.onload=function(e){prev.src=e.target.result;prev.style.display='block';};r.readAsDataURL(f);}
}
function getCanvasFromImgInput(inputId,cb) {
var f=document.getElementById(inputId).files[0];
if(!f){showNotification('Upload an image','error');return;}
var r=new FileReader();r.onload=function(e){var img=new Image();img.onload=function(){cb(img,f);};img.src=e.target.result;};r.readAsDataURL(f);
}
// ===== FREE METADATA CLEANER =====
function execImgResize() {
var w=parseInt(document.getElementById('irWidth').value),h=parseInt(document.getElementById('irHeight').value);
getCanvasFromImgInput('irFile',function(img,f){
var tw=w||img.naturalWidth,th=h||img.naturalHeight;
if(document.getElementById('irLock').checked&&(w||h)){
var ar=img.naturalWidth/img.naturalHeight;
if(w&&!h)th=Math.round(w/ar);else if(h&&!w)tw=Math.round(h*ar);
}
var c=document.createElement('canvas');c.width=tw;c.height=th;c.getContext('2d').drawImage(img,0,0,tw,th);
c.toBlob(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Resized','png');a.click();
document.getElementById('irResult').innerHTML='<p>Resized to <strong>'+tw+'×'+th+'px</strong> — <strong>'+(blob.size/1024).toFixed(1)+' KB</strong></p>';showNotification('Downloaded!');});
});
}
// ===== IMAGE CONVERTER =====
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }

if (typeof ttEmbedTools === 'function') ttEmbedTools();
