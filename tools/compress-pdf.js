/* Tantool tool: compressPDF (compress-pdf) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.compressPDF = { title: 'Compress PDF', icon: '🗜️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="cmpFile" accept=".pdf" onchange="handleUploadPDF(\'cmpFile\',\'cmpZone\',\'cmpName\')"><div class="upload-zone-icon">📄</div><p>Select PDF</p></div><div class="file-name" id="cmpName"></div></div><div class="tool-area"><label>Compression mode</label><select id="cmpQ"><option value="text" selected>Keep text &amp; links (small savings)</option><option value="screen">Smallest — pages become images (low quality)</option><option value="ebook">Balanced — pages become images (medium)</option><option value="printer">Higher quality — pages become images</option></select></div><button class="action-btn" onclick="runCompressPDF()">🗜️ Compress</button><div class="result-area" id="cmpResult" style="display:none"></div>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function loadPDFJST(cb) { if(pdfjsLoaded){cb();return;} pdfjsCBs.push(cb); if(pdfjsCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfjsCBs=[];showNotification('PDF.js library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload=function(){clearTimeout(t);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';pdfjsLoaded=true;pdfjsCBs.forEach(f=>f());pdfjsCBs=[];}; s.onerror=function(){clearTimeout(t);pdfjsCBs=[];showNotification('Failed to load PDF.js library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function readPDFArrayBuffer(file) { return new Promise((res,rej)=>{var r=new FileReader();r.onload=e=>res(e.target.result);r.onerror=rej;r.readAsArrayBuffer(file);}); }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function runCompressPDF() {
  var f = document.getElementById('cmpFile').files[0];
  if (!f) { showNotification('Upload PDF', 'error'); return; }
  var q = document.getElementById('cmpQ') ? document.getElementById('cmpQ').value : 'text';
  var res = document.getElementById('cmpResult');
  if (res) { res.style.display = 'block'; res.innerHTML = '<p>Working…</p>'; }
  function report(bytes, note) {
    var origKB = (f.size / 1024).toFixed(1), newKB = (bytes.byteLength / 1024).toFixed(1);
    if (bytes.byteLength >= f.size) {
      res.innerHTML = '<p>Original: <strong>' + origKB + ' KB</strong>. This mode could not make it smaller (' + newKB + ' KB), so nothing was downloaded. ' + (q === 'text' ? 'If this PDF is mostly scanned pages or photos, try one of the &quot;pages become images&quot; modes.' : 'This PDF is probably text-based and already compact.') + '</p>';
      showNotification('No smaller file possible', 'error'); return;
    }
    downloadPDFBlob(new Blob([bytes], { type: 'application/pdf' }), ttOutName(f, 'Compressed', 'pdf'));
    res.innerHTML = '<p>Original: <strong>' + origKB + ' KB</strong> → New: <strong>' + newKB + ' KB</strong> <span style="color:var(--primary)">(' + Math.round((1 - bytes.byteLength / f.size) * 100) + '% smaller)</span></p>' + note;
    showNotification('Compressed!');
  }
  if (q === 'text') {
    loadPDFLibT(async function() {
      try {
        var ab = await readPDFArrayBuffer(f);
        var doc = await window.PDFLib.PDFDocument.load(ab, { ignoreEncryption: true });
        var bytes = await doc.save({ useObjectStreams: true });
        report(bytes, '<p style="font-size:.82rem;color:var(--text-muted)">Text, links and layout are kept. This mode only removes redundant structure, so savings are usually small.</p>');
      } catch (e) { if (res) res.innerHTML = ''; showNotification('Failed: ' + e.message, 'error'); }
    });
    return;
  }
  var cfg = { screen: { s: 1, q: 0.5 }, ebook: { s: 1.5, q: 0.65 }, printer: { s: 2, q: 0.8 } }[q] || { s: 1.5, q: 0.65 };
  loadPDFJST(function() { loadPDFLibT(async function() {
    try {
      var ab = await readPDFArrayBuffer(f);
      var pdf = await pdfjsLib.getDocument({ data: ab.slice(0) }).promise;
      var out = await window.PDFLib.PDFDocument.create();
      for (var i = 1; i <= pdf.numPages; i++) {
        var page = await pdf.getPage(i), base = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: cfg.s });
        var cv = document.createElement('canvas'); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
        var ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        var bin = atob(cv.toDataURL('image/jpeg', cfg.q).split(',')[1]), u8 = new Uint8Array(bin.length);
        for (var k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
        var img = await out.embedJpg(u8), np = out.addPage([base.width, base.height]);
        np.drawImage(img, { x: 0, y: 0, width: base.width, height: base.height });
        if (res) res.innerHTML = '<p>Working… page ' + i + ' of ' + pdf.numPages + '</p>';
      }
      report(await out.save(), '<p style="font-size:.82rem;color:var(--text-muted)">Each page was saved as an image, so text can no longer be selected, searched or clicked.</p>');
    } catch (e) { if (res) res.innerHTML = ''; showNotification('Failed: ' + e.message, 'error'); }
  }); });
}


if (typeof ttEmbedTools === 'function') ttEmbedTools();
