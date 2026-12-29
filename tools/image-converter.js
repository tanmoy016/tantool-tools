/* Tantool tool: imgConvert (image-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.imgConvert = { title: 'Image Converter', icon: '🔄', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="imgCvFile" accept="image/*" onchange="loadImgPreview(\'imgCvFile\',\'imgCvPreview\')"><div class="upload-zone-icon">🔄</div><p>Click or drag an image</p></div></div><img id="imgCvPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Convert To</label><select id="imgCvFormat"><option value="image/png">PNG</option><option value="image/jpeg">JPG/JPEG</option><option value="image/webp">WebP</option></select></div><button class="action-btn" onclick="execImgConvert()">🔄 Convert & Download</button><div class="result-area" id="imgCvResult"></div>' };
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
function execImgConvert() {
var fmt=document.getElementById('imgCvFormat').value;
getCanvasFromImgInput('imgCvFile',function(img,f){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);
c.toBlob(function(blob){var ext=fmt.split('/')[1].replace('jpeg','jpg');var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Converted',ext);a.click();
document.getElementById('imgCvResult').innerHTML='<p>Converted to <strong>'+fmt.toUpperCase().split('/')[1]+'</strong> — <strong>'+(blob.size/1024).toFixed(1)+' KB</strong></p>';showNotification('Downloaded!');},fmt,0.92);
});
}
// ===== FAVICON GENERATOR =====
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }

if (typeof ttEmbedTools === 'function') ttEmbedTools();
