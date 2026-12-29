/* Tantool tool: faviconGen (favicon-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.faviconGen = { title: 'FavIcon Generator', icon: '⭐', content: '<div class="tool-area"><label>Upload Image OR Enter Emoji</label><div class="upload-zone"><input type="file" id="favFile" accept="image/*" onchange="loadImgPreview(\'favFile\',\'favPreview\')"><div class="upload-zone-icon">⭐</div><p>Click or drag an image</p></div></div><div class="tool-area"><label>Or use an Emoji instead:</label><input type="text" id="favEmoji" placeholder="🛠️" style="font-size:1.5rem;text-align:center" maxlength="2"></div><img id="favPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Sizes to Generate</label><div class="checkbox-group" id="favSizes"><label><input type="checkbox" checked value="16"> 16×16</label><label><input type="checkbox" checked value="32"> 32×32</label><label><input type="checkbox" checked value="48"> 48×48</label><label><input type="checkbox" checked value="64"> 64×64</label><label><input type="checkbox" checked value="128"> 128×128</label></div></div><button class="action-btn" onclick="execFavicon()">⭐ Generate Favicons</button><div class="result-area" id="favResult"></div>' };
function loadImgPreview(inputId,previewId) {
var f=document.getElementById(inputId).files[0];
if(!f)return;
var prev=document.getElementById(previewId);
if(prev){var r=new FileReader();r.onload=function(e){prev.src=e.target.result;prev.style.display='block';};r.readAsDataURL(f);}
}
function execFavicon() {
var emoji=document.getElementById('favEmoji').value.trim();
var sizes=Array.prototype.map.call(document.querySelectorAll('#favSizes input[type=checkbox]:checked'),function(cb){return parseInt(cb.value);});
if(!sizes.length){showNotification('Select at least one size','error');return;}
function genFavs(img) {
var container=document.getElementById('favResult');container.innerHTML='<p style="font-weight:700;margin-bottom:.75rem">Download Favicons:</p><div style="display:flex;flex-wrap:wrap;gap:.5rem">';
sizes.forEach(function(sz){
var c=document.createElement('canvas');c.width=sz;c.height=sz;var ctx=c.getContext('2d');
if(img){ctx.drawImage(img,0,0,sz,sz);}else{ctx.fillStyle='transparent';ctx.clearRect(0,0,sz,sz);ctx.font='bold '+(sz*0.75)+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(emoji,sz/2,sz/2);}
var url=c.toDataURL('image/png');
var a=document.createElement('a');a.href=url;a.download=ttOutName(document.getElementById('favFile').files[0],'Favicon '+sz+'x'+sz,'png');a.style='display:inline-block;text-align:center;font-size:.75rem;color:var(--text-muted)';
var img2=document.createElement('img');img2.src=url;img2.style='width:'+Math.min(sz,64)+'px;height:'+Math.min(sz,64)+'px;display:block;border:1px solid var(--border);border-radius:4px;margin-bottom:.25rem';
a.appendChild(img2);a.appendChild(document.createTextNode(sz+'×'+sz));container.querySelector('div').appendChild(a);
});
container.innerHTML+=container.innerHTML.replace(/.*<div/,'</div>').replace(/<\/div>.*/,'</div>');
container.querySelector('div').style.alignItems='flex-end';
showNotification('Generated!');
}
var f=document.getElementById('favFile').files[0];
if(f){var r=new FileReader();r.onload=function(e){var i=new Image();i.onload=function(){genFavs(i);};i.src=e.target.result;};r.readAsDataURL(f);}
else if(emoji){genFavs(null);}
else{showNotification('Upload image or enter emoji','error');}
}
// ===== SSL CERTIFICATE CHECKER =====
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }

if (typeof ttEmbedTools === 'function') ttEmbedTools();
