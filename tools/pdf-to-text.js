/* Tantool tool: pdfToWord (pdf-to-text) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.pdfToWord = { title: 'PDF to Text (.txt)', icon: '📄', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="p2wFile" accept=".pdf" onchange="handleUploadPDF(\'p2wFile\',null,\'p2wName\')"><div class="upload-zone-icon">📄</div><p>Select PDF to extract text</p></div><div class="file-name" id="p2wName"></div></div><p style="font-size:.82rem;color:var(--text-muted);margin:.5rem 0 1rem">Extracts all text from the PDF and exports as a <strong>.txt</strong> file compatible with Word.</p><button class="action-btn" onclick="runPDFToTextTool(\'p2wFile\',\'word\')">📄 Convert to TXT</button><div class="progress-wrap" id="p2wProgress"><div class="progress-bar-bg"><div class="progress-bar" id="p2wBar"></div></div></div>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFJST(cb) { if(pdfjsLoaded){cb();return;} pdfjsCBs.push(cb); if(pdfjsCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfjsCBs=[];showNotification('PDF.js library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload=function(){clearTimeout(t);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';pdfjsLoaded=true;pdfjsCBs.forEach(f=>f());pdfjsCBs=[];}; s.onerror=function(){clearTimeout(t);pdfjsCBs=[];showNotification('Failed to load PDF.js library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function showPDFProgress(wrapId) { var e=document.getElementById(wrapId);if(e)e.style.display='block'; }
function ttPdfLines(items) {
  var its = [];
  items.forEach(function(it) { if (it.str && it.str.trim()) its.push({ x: it.transform[4], y: it.transform[5], r: it.transform[4] + (it.width || 0), s: it.str }); });
  its.sort(function(a, b) { return b.y - a.y || a.x - b.x; });
  var rows = [];
  its.forEach(function(it) {
    var last = rows[rows.length - 1];
    if (last && Math.abs(last.y - it.y) <= 2.5) last.cells.push(it); else rows.push({ y: it.y, cells: [it] });
  });
  return rows.map(function(r) { r.cells.sort(function(a, b) { return a.x - b.x; }); return r.cells; });
}
function ttCellsToColumns(cells) {
  var cols = [], cur = null, prevR = 0;
  cells.forEach(function(c) {
    if (cur === null || c.x - prevR > 10) { cur = { s: c.s }; cols.push(cur); }
    else { cur.s += (c.x - prevR > 1 ? ' ' : '') + c.s; }
    prevR = c.r;
  });
  return cols.map(function(c) { return c.s.trim(); });
}
function runPDFToTextTool(inputId, mode) {
  var file = document.getElementById(inputId).files[0];
  if (!file) { showNotification('Upload PDF', 'error'); return; }
  var progId = inputId.replace('File', 'Progress'), barId = inputId.replace('File', 'Bar');
  showPDFProgress(progId);
  loadPDFJST(function() {
    var fr = new FileReader();
    fr.onload = function(e) {
      pdfjsLib.getDocument({ data: e.target.result }).promise.then(async function(pdf) {
        var all = '';
        for (var i = 1; i <= pdf.numPages; i++) {
          var page = await pdf.getPage(i), tc = await page.getTextContent(), lines = ttPdfLines(tc.items);
          if (mode === 'csv') {
            all += '"--- Page ' + i + ' ---"\n' + lines.map(function(cells) { return ttCellsToColumns(cells).map(function(s) { return '"' + s.replace(/"/g, '""') + '"'; }).join(','); }).join('\n') + '\n';
          } else {
            all += '--- Page ' + i + ' ---\n' + lines.map(function(cells) { return ttCellsToColumns(cells).join('  '); }).join('\n') + '\n';
          }
          setPDFProgress(barId, Math.round((i / pdf.numPages) * 90));
        }
        var ext = mode === 'csv' ? 'csv' : 'txt';
        downloadPDFBlob(new Blob(['\ufeff' + all], { type: mode === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' }), ttOutName(file, 'Extracted', ext));
        setPDFProgress(barId, 100); showNotification('Converted!'); setTimeout(function() { hidePDFProgress(progId); }, 2000);
      }).catch(function(err) { hidePDFProgress(progId); showNotification('Failed: ' + err.message, 'error'); });
    };
    fr.readAsArrayBuffer(file);
  });
}


if (typeof ttEmbedTools === 'function') ttEmbedTools();
