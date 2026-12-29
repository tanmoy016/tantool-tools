/* Tantool tool: rtfToPDF (rtf-to-pdf) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.rtfToPDF = { title: 'RTF to PDF', icon: '📋', content: '<div class="tool-area"><label>Upload RTF</label><div class="upload-zone"><input type="file" id="rtfFile" accept=".rtf" onchange="handleUploadPDF(\'rtfFile\',null,\'rtfName\')"><div class="upload-zone-icon">📋</div><p>Select RTF</p></div><div class="file-name" id="rtfName"></div></div><button class="action-btn" onclick="runRTFToPDFTool()">📋 Convert</button>' };
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function ttRtfToText(s) {
  var out = [], depth = 0, skipAt = -1, i = 0, atStart = false, uc = 1;
  var dest = /^(fonttbl|colortbl|stylesheet|info|pict|header|footer|footnote|generator|listtable|listoverridetable|revtbl|rsidtbl|themedata|colorschememapping|datastore|latentstyles|xmlnstbl|fldinst|bkmkstart|bkmkend|object|private)$/;
  while (i < s.length) {
    var ch = s.charAt(i);
    if (ch === '{') { depth++; i++; atStart = true; if (s.charAt(i) === '\\' && s.charAt(i + 1) === '*') { if (skipAt < 0) skipAt = depth; i += 2; } continue; }
    if (ch === '}') { if (skipAt === depth) skipAt = -1; depth--; i++; atStart = false; continue; }
    if (ch === '\\') {
      var nx = s.charAt(i + 1);
      if (nx === '\\' || nx === '{' || nx === '}') { if (skipAt < 0) out.push(nx); i += 2; atStart = false; continue; }
      if (nx === "'") { if (skipAt < 0) out.push(String.fromCharCode(parseInt(s.substr(i + 2, 2), 16) || 63)); i += 4; atStart = false; continue; }
      var m = /^\\([a-zA-Z]+)(-?\d+)? ?/.exec(s.slice(i, i + 40));
      if (m) {
        var w = m[1], p = m[2]; i += m[0].length;
        if (atStart && dest.test(w) && skipAt < 0) skipAt = depth;
        atStart = false;
        if (skipAt < 0) {
          if (w === 'par' || w === 'line' || w === 'sect' || w === 'page') out.push('\n');
          else if (w === 'tab') out.push('\t');
          else if (w === 'emdash') out.push('\u2014'); else if (w === 'endash') out.push('\u2013');
          else if (w === 'lquote') out.push('\u2018'); else if (w === 'rquote') out.push('\u2019');
          else if (w === 'ldblquote') out.push('\u201c'); else if (w === 'rdblquote') out.push('\u201d');
          else if (w === 'bullet') out.push('\u2022');
          else if (w === 'uc') uc = parseInt(p, 10) || 1;
          else if (w === 'u' && p !== undefined) { var cp = parseInt(p, 10); if (cp < 0) cp += 65536; out.push(String.fromCharCode(cp)); i += uc; }
        }
        continue;
      }
      i += 2; atStart = false; continue;
    }
    if (ch === '\r' || ch === '\n') { i++; continue; }
    if (skipAt < 0) out.push(ch);
    atStart = false; i++;
  }
  return out.join('').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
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
function runRTFToPDFTool() {
  var file = document.getElementById('rtfFile').files[0];
  if (!file) { showNotification('Upload RTF', 'error'); return; }
  var fr = new FileReader();
  fr.onload = function(e) {
    var text = ttRtfToText(String(e.target.result));
    if (!text) { showNotification('No text found in that RTF file', 'error'); return; }
    loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName(document.getElementById('rtfFile').files[0], 'Converted', 'pdf'), r.replaced); }).catch(function(err) { showNotification('Failed: ' + err.message, 'error'); }); });
  };
  fr.readAsText(file);
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
