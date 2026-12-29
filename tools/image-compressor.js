/* Tantool tool: imgCompress (image-compressor) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.imgCompress = { title: 'Image Compressor', icon: '🗜️', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="icFile" accept="image/*" onchange="loadImgPreview(\'icFile\',\'icPreview\')"><div class="upload-zone-icon">🖼️</div><p>Click or drag an image</p></div></div><img id="icPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Quality: <strong id="icQualVal">80</strong>%</label><input type="range" class="slider" id="icQual" min="10" max="99" value="80" oninput="document.getElementById(\'icQualVal\').textContent=this.value"></div><button class="action-btn" onclick="execImgCompress()">🗜️ Compress & Download</button><div class="result-area" id="icResult"></div>' };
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
function execImgCompress() {
var qual=parseInt(document.getElementById('icQual').value)/100;
getCanvasFromImgInput('icFile',function(img,f){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
var ctx=c.getContext('2d');ctx.drawImage(img,0,0);
var mime=f.type==='image/png'&&qual>0.95?'image/png':'image/jpeg';
c.toBlob(function(blob){
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Compressed',mime.split('/')[1]);a.click();
document.getElementById('icResult').innerHTML='<p>Original: <strong>'+(f.size/1024).toFixed(1)+' KB</strong> → Compressed: <strong>'+(blob.size/1024).toFixed(1)+' KB</strong> '+(blob.size<f.size?'<span style="color:var(--primary)">('+Math.round((1-blob.size/f.size)*100)+'% saved)</span>':'<span style="color:var(--text-muted)">(no size reduction — this image is already small or already efficiently compressed)</span>')+'</p>';
showNotification('Downloaded!');
},mime,qual);
});
}
// ===== IMAGE RESIZER =====
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }

if (typeof ttEmbedTools === 'function') ttEmbedTools();
