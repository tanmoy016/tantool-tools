/* Tantool tool: odtToPDF (odt-to-pdf) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.odtToPDF = { title: 'ODT to PDF', icon: '📝', content: '<div class="tool-area"><label>Upload ODT</label><div class="upload-zone"><input type="file" id="odtFile" accept=".odt" onchange="handleUploadPDF(\'odtFile\',null,\'odtName\')"><div class="upload-zone-icon">📝</div><p>Select ODT</p></div><div class="file-name" id="odtName"></div></div><button class="action-btn" onclick="runODTToPDFTool()">📝 Convert</button>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function loadJSZipT(cb) { if(window.JSZip){cb();return;} var s=document.createElement('script'); var t=setTimeout(function(){showNotification('ZIP library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'; s.onload=function(){clearTimeout(t);cb();}; s.onerror=function(){clearTimeout(t);showNotification('Failed to load ZIP library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function ttOdtToText(xml) {
  var b = /<office:body[\s\S]*<\/office:body>/.exec(xml); xml = b ? b[0] : xml;
  var t = xml
    .replace(/<text:line-break\s*\/>/g, '\n').replace(/<text:tab\s*\/>/g, '\t')
    .replace(/<text:s(?:\s[^>]*)?\/>/g, ' ')
    .replace(/<text:list-item[^>]*>/g, '\n\u2022 ')
    .replace(/<\/text:(p|h)>/g, '\n')
    .replace(/<[^>]+>/g, '');
  var ta = document.createElement('textarea'); ta.innerHTML = t;
  return ta.value.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function ttMakeTextPdf(text) {
  var PL = window.PDFLib;
  return PL.PDFDocument.create().then(function(doc) {
    return doc.embedFont(PL.StandardFonts.Helvetica).then(function(font) {
      var allowed = {}, replaced = 0, cs = font.getCharacterSet();
      for (var a = 0; a < cs.length; a++) allowed[cs[a]] = true;
      var clean = '';
      text = String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '    ');
      for (var j = 0; j < text.length; j++) {
        var cp = text.codePointAt(j); var chs = String.fromCodePoint(cp); if (cp > 0xffff) j++;
        if (cp === 10 || allowed[cp]) clean += chs; else { clean += '?'; replaced++; }
      }
      var size = 11, lh = 15.5, mx = 50, top = 790, bottom = 50, maxW = 595 - 2 * mx;
      var page = doc.addPage([595, 842]), y = top;
      function flush(line) { if (y < bottom) { page = doc.addPage([595, 842]); y = top; } if (line) page.drawText(line, { x: mx, y: y, size: size, font: font, color: PL.rgb(0, 0, 0) }); y -= lh; }
      clean.split('\n').forEach(function(para) {
        if (!para.trim()) { flush(''); return; }
        var words = para.split(' '), line = '';
        words.forEach(function(w) {
          while (font.widthOfTextAtSize(w, size) > maxW) {
            var cut = w.length; while (cut > 1 && font.widthOfTextAtSize(w.slice(0, cut), size) > maxW) cut--;
            if (line) { flush(line); line = ''; }
            flush(w.slice(0, cut)); w = w.slice(cut);
          }
          var test = line ? line + ' ' + w : w;
          if (font.widthOfTextAtSize(test, size) <= maxW) line = test; else { flush(line); line = w; }
        });
        if (line) flush(line);
      });
      return doc.save().then(function(bytes) { return { bytes: bytes, replaced: replaced }; });
    });
  });
}
function ttPdfNote(msg) {
  var host = document.querySelector('.tool-area-standalone') || document.getElementById('modalBody');
  if (!host) return;
  var el = document.getElementById('ttPdfWarn');
  if (!el) {
    el = document.createElement('p'); el.id = 'ttPdfWarn'; el.style.cssText = 'font-size:.85rem;color:var(--text-muted);margin:.75rem 0 0';
    var ex = host.querySelector('div[style*="border-top"]');
    if (ex) host.insertBefore(el, ex); else host.appendChild(el);
  }
  el.textContent = msg; el.style.display = msg ? 'block' : 'none';
}
function ttPdfDone(bytes, name, replaced) {
  downloadPDFBlob(new Blob([bytes], { type: 'application/pdf' }), name);
  if (replaced) { ttPdfNote('Note: ' + replaced + ' character(s) from scripts this PDF font cannot show (for example Bengali or Arabic) were replaced with ?.'); showNotification('Downloaded (some characters replaced)'); }
  else { ttPdfNote(''); showNotification('Converted!'); }
}
function runODTToPDFTool() {
  var file = document.getElementById('odtFile').files[0];
  if (!file) { showNotification('Upload ODT', 'error'); return; }
  loadJSZipT(function() {
    var fr = new FileReader();
    fr.onload = function(e) {
      JSZip.loadAsync(e.target.result).then(function(zip) { return zip.file('content.xml').async('string'); }).then(function(xml) {
        var text = ttOdtToText(xml);
        if (!text) { showNotification('No text found in that ODT file', 'error'); return; }
        loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName(document.getElementById('odtFile').files[0], 'Converted', 'pdf'), r.replaced); }); });
      }).catch(function(err) { showNotification('Failed: ' + err.message, 'error'); });
    };
    fr.readAsArrayBuffer(file);
  });
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
