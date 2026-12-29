/* Tantool tool: extractPages (extract-pdf-pages) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.extractPages = { title: 'Extract Pages', icon: '📤', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="extFile" accept=".pdf" onchange="handleUploadPDF(\'extFile\',null,\'extName\')"><div class="upload-zone-icon">📤</div><p>Select PDF</p></div><div class="file-name" id="extName"></div></div><div class="tool-area"><label>Pages to extract (e.g. 1-3, 5)</label><input type="text" id="extRange" placeholder="1-3, 5"></div><button class="action-btn" onclick="runExtractPagesPDF()">📤 Extract</button><div class="progress-wrap" id="extProgress"><div class="progress-bar-bg"><div class="progress-bar" id="extBar"></div></div></div>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function readPDFArrayBuffer(file) { return new Promise((res,rej)=>{var r=new FileReader();r.onload=e=>res(e.target.result);r.onerror=rej;r.readAsArrayBuffer(file);}); }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function setPDFProgress(barId,pct) { var b=document.getElementById(barId);if(b)b.style.width=pct+'%'; }
function showPDFProgress(wrapId) { var e=document.getElementById(wrapId);if(e)e.style.display='block'; }
function hidePDFProgress(wrapId) { var e=document.getElementById(wrapId);if(e)e.style.display='none'; }
function runExtractPagesPDF() { var file=document.getElementById('extFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('extProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var src=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var total=src.getPageCount();var pages=parsePDFPageOrder(document.getElementById('extRange').value||'',total);if(!pages.length){showNotification('Enter ranges','error');hidePDFProgress('extProgress');return;}var doc=await window.PDFLib.PDFDocument.create();var copied=await doc.copyPages(src,pages.map(p=>p-1));copied.forEach(p=>doc.addPage(p));var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Extracted', 'pdf'));setPDFProgress('extBar',100);showNotification('Extracted!');setTimeout(()=>hidePDFProgress('extProgress'),2000);}catch(e){hidePDFProgress('extProgress');showNotification('Failed: '+e.message,'error');} }); }
function parsePDFPageOrder(str, total) {
  var out = [];
  String(str).replace(/[\u2012-\u2015\u2212]/g, '-').split(',').forEach(function(tok) {
    tok = tok.trim(); if (!tok) return;
    var m = /^(\d+)\s*-\s*(\d+)$/.exec(tok);
    if (m) { var a = +m[1], b = +m[2], step = a <= b ? 1 : -1; for (var i = a; step > 0 ? i <= b : i >= b; i += step) { if (i >= 1 && i <= total) out.push(i); } }
    else if (/^\d+$/.test(tok)) { var n = +tok; if (n >= 1 && n <= total) out.push(n); }
  });
  return out;
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
