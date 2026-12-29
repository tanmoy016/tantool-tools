/* Tantool tool: redactPDF (pdf-black-out) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.redactPDF = { title: 'PDF Black-Out (Visual Only)', icon: '⬛', content: '<div style="background:#fdecea;border:1px solid #f5b8b1;border-radius:8px;padding:.75rem 1rem;font-size:.82rem;margin-bottom:1rem;color:#7a1a13;">⚠️ <strong>Important:</strong> This only draws a black box over the matched text — it does <strong>not</strong> delete the underlying text. Anyone can still select, copy, or extract the text underneath. Do not use this for genuinely sensitive documents (legal, medical, financial); use Adobe Acrobat&#39;s real redaction feature for that.</div><div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="redFile" accept=".pdf" onchange="handleUploadPDF(\'redFile\',null,\'redName\')"><div class="upload-zone-icon">⬛</div><p>Select PDF</p></div><div class="file-name" id="redName"></div></div><div class="tool-area"><label>Text to black out</label><textarea id="redText" placeholder="Text to black out"></textarea></div><button class="action-btn" onclick="runRedactPDF()">⬛ Black Out</button>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function loadPDFJST(cb) { if(pdfjsLoaded){cb();return;} pdfjsCBs.push(cb); if(pdfjsCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfjsCBs=[];showNotification('PDF.js library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload=function(){clearTimeout(t);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';pdfjsLoaded=true;pdfjsCBs.forEach(f=>f());pdfjsCBs=[];}; s.onerror=function(){clearTimeout(t);pdfjsCBs=[];showNotification('Failed to load PDF.js library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function runRedactPDF() {
var file=document.getElementById('redFile').files[0];
if(!file){showNotification('Upload PDF','error');return;}
var terms=document.getElementById('redText').value.trim();
if(!terms){showNotification('Enter text to redact','error');return;}
var words=terms.split('\n').map(s=>s.trim()).filter(Boolean);
loadPDFJST(()=>{loadPDFLibT(async()=>{
try{
var fr=new FileReader();
fr.onload=async e=>{
var srcDoc=await window.PDFLib.PDFDocument.load(e.target.result,{ignoreEncryption:true});
var pdfjs=await pdfjsLib.getDocument({data:e.target.result}).promise;
var pages=srcDoc.getPages();
for(var i=0;i<pages.length;i++){
var pjsPage=await pdfjs.getPage(i+1);
var tc=await pjsPage.getTextContent();
var vp=pjsPage.getViewport({scale:1});
var pg=pages[i];var ph=pg.getHeight();
tc.items.forEach(function(item){
words.forEach(function(w){
if(item.str.toLowerCase().includes(w.toLowerCase())){
var tx=item.transform;
var x=tx[4],y=tx[5];
var sw=item.width,sh=item.height||12;
pg.drawRectangle({x:x,y:tx[5]-sh*0.25,width:sw,height:sh*1.2,color:window.PDFLib.rgb(0,0,0)});
}
});
});
}
var bytes=await srcDoc.save();
downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Redacted', 'pdf'));
showNotification('Redacted!');
};
fr.readAsArrayBuffer(file);
}catch(e){showNotification('Failed: '+e.message,'error');}
});});
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
