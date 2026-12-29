/* Tantool tool: fileConvert (file-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.fileConvert = { title: 'File Converter', icon: '🔄', content: '<div class="tool-area"><label>Upload File (TXT, HTML, or Markdown)</label><div class="upload-zone"><input type="file" id="fcFile" accept=".txt,.html,.htm,.md,.markdown" onchange="loadTextFilePreview()"><div class="upload-zone-icon">📄</div><p>Click or drag a file</p></div></div><div id="fcPreviewArea" style="display:none"><div class="tool-area"><label>File Content Preview / Edit:</label><textarea id="fcContent" style="min-height:120px;font-family:monospace;font-size:.85rem"></textarea></div></div><div class="tool-area"><label>Convert To</label><select id="fcFormat"><option value="pdf">PDF</option><option value="txt">Plain Text (.txt)</option><option value="html">HTML (.html)</option></select></div><button class="action-btn" onclick="execFileConvert()">🔄 Convert & Download</button><div class="result-area" id="fcResult"></div>' };
function loadTextFilePreview() {
var f=document.getElementById('fcFile').files[0];if(!f)return;
var r=new FileReader();r.onload=function(e){document.getElementById('fcContent').value=e.target.result;document.getElementById('fcPreviewArea').style.display='block';};r.readAsText(f);
}
function execFileConvert() {
var content=document.getElementById('fcContent').value;
var format=document.getElementById('fcFormat').value;
if(!content){showNotification('Upload a file or load content','error');return;}
if(format==='txt'){var b=new Blob([content],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=ttOutName('','Converted','txt');a.click();showNotification('Downloaded!');return;}
if(format==='html'){var html='<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Converted</title></head>\n<body>\n<pre style="font-family:sans-serif;white-space:pre-wrap">'+content.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</pre>\n</body>\n</html>';var b2=new Blob([html],{type:'text/html'});var a2=document.createElement('a');a2.href=URL.createObjectURL(b2);a2.download=ttOutName('','Converted','html');a2.click();showNotification('Downloaded!');return;}
if(format==='pdf'){loadPDFLibT(function(){ttMakeTextPdf(content).then(function(r){ttPdfDone(r.bytes,ttOutName('', 'Converted', 'pdf'),r.replaced);}).catch(function(e){showNotification('Failed: '+e.message,'error');});});}
}
// ===== ZIP EXTRACTOR =====
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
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

if (typeof ttEmbedTools === 'function') ttEmbedTools();
