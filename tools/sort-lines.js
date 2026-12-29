/* Tantool tool: sortLines (sort-lines) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.sortLines = { title: 'Sort Lines Alphabetically', icon: '🔠', added: '2026-10-30', desc: 'Sort lines A to Z, Z to A, by length or number, in English and Bangla', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="slIn">Your lines</label><textarea id="slIn" oninput="ntSortLines()" placeholder="Paste one item per line" style="min-height:220px"></textarea></div><div class="tool-area"><label for="slOut">Result</label><textarea id="slOut" readonly style="min-height:220px"></textarea></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="slMode">Sort order</label><select id="slMode" onchange="ntSortLines()"><option value="az">A to Z (ascending)</option><option value="za">Z to A (descending)</option><option value="numAsc">Numbers, smallest first</option><option value="numDesc">Numbers, largest first</option><option value="lenAsc">Length, shortest first</option><option value="lenDesc">Length, longest first</option><option value="reverse">Reverse the order</option><option value="shuffle">Shuffle randomly</option></select></div><div class="tool-area"><label for="slLoc">Language rules</label><select id="slLoc" onchange="ntSortLines()"><option value="">Browser default</option><option value="en">English</option><option value="bn">Bangla (বাংলা)</option></select></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slIc" checked onchange="ntSortLines()"> Ignore upper / lower case</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slNat" checked onchange="ntSortLines()"> Natural number order (item2 before item10)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slTrim" checked onchange="ntSortLines()"> Trim spaces around each line</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slEmpty" checked onchange="ntSortLines()"> Remove empty lines</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slDedupe" onchange="ntSortLines()"> Also remove duplicate lines</label></div><div id="slStats" style="margin-bottom:.75rem"></div><button class="action-btn" onclick="ntCopy(\'slOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntDownloadId(\'slOut\',\'sorted-lines.txt\')">⬇ Download .txt</button>' };
function ntEl(id){return document.getElementById(id);}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCopy(id){
var el=ntEl(id);if(!el)return;
var t=(el.tagName==='TEXTAREA'||el.tagName==='INPUT')?el.value:(el.innerText||el.textContent);
if(!t){ntNotify('Nothing to copy','error');return;}
function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ntNotify('Copied!');}catch(e){ntNotify('Copy failed','error');}document.body.removeChild(ta);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ntNotify('Copied!');},fb);}else{fb();}
}
function ntDownload(name,text,mime){
var b=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;
document.body.appendChild(a);a.click();
setTimeout(function(){URL.revokeObjectURL(a.href);if(a.parentNode)a.parentNode.removeChild(a);},500);
}
function ntDownloadId(id,name){var el=ntEl(id);if(!el||!el.value){ntNotify('Nothing to download','error');return;}ntDownload(name,el.value);}
function ntFmt(n){return Number(n).toLocaleString('en-US');}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
function ntSortLines(){
var inp=ntEl('slIn').value,out=ntEl('slOut'),st=ntEl('slStats');
if(inp===''){out.value='';st.innerHTML=ntMsg('Paste your lines on the left. They are sorted as you type.');return;}
var mode=ntEl('slMode').value,ic=ntEl('slIc').checked,tr=ntEl('slTrim').checked,ne=ntEl('slEmpty').checked,dd=ntEl('slDedupe').checked,nat=ntEl('slNat').checked,loc=ntEl('slLoc').value;
var lines=inp.split(/\r?\n/),a=[],i;
for(i=0;i<lines.length;i++){var v=tr?lines[i].trim():lines[i];if(ne&&v.trim()==='')continue;a.push(v);}
if(dd){var seen={},b=[];for(i=0;i<a.length;i++){var k=ic?a[i].toLowerCase():a[i];if(!seen[k]){seen[k]=1;b.push(a[i]);}}a=b;}
var col;
try{col=new Intl.Collator(loc||undefined,{sensitivity:ic?'base':'variant',numeric:nat});}catch(e){col=new Intl.Collator(undefined,{numeric:nat});}
function num(s){var m=/-?\d[\d,]*\.?\d*|-?\.\d+/.exec(s);return m?parseFloat(m[0].replace(/,/g,'')):null;}
if(mode==='az')a.sort(function(x,y){return col.compare(x,y);});
else if(mode==='za')a.sort(function(x,y){return col.compare(y,x);});
else if(mode==='lenAsc')a.sort(function(x,y){return x.length-y.length||col.compare(x,y);});
else if(mode==='lenDesc')a.sort(function(x,y){return y.length-x.length||col.compare(x,y);});
else if(mode==='numAsc'||mode==='numDesc'){
var d=mode==='numAsc'?1:-1;
a.sort(function(x,y){var p=num(x),q=num(y);if(p===null&&q===null)return col.compare(x,y);if(p===null)return 1;if(q===null)return -1;return (p-q)*d||col.compare(x,y);});
}
else if(mode==='reverse')a.reverse();
else if(mode==='shuffle'){for(i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}}
out.value=a.join('\n');
st.innerHTML=ntGrid([ntCard('Input lines',ntFmt(lines.length)),ntCard('Output lines',ntFmt(a.length))]);
}
// ===== HEIC TO JPG =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
