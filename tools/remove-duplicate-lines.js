/* Tantool tool: dedupeLines (remove-duplicate-lines) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.dedupeLines = { title: 'Remove Duplicate Lines', icon: '🧾', added: '2026-10-30', desc: 'Remove duplicate lines from a list instantly, with case, trim and keep-first options', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="ddlIn">Your lines</label><textarea id="ddlIn" oninput="ntDedupe()" placeholder="Paste one item per line" style="min-height:220px"></textarea></div><div class="tool-area"><label for="ddlOut">Result</label><textarea id="ddlOut" readonly style="min-height:220px"></textarea></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlCase" onchange="ntDedupe()"> Case sensitive (Apple and apple are different)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlTrim" checked onchange="ntDedupe()"> Trim spaces at the start and end of each line</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlEmpty" checked onchange="ntDedupe()"> Remove empty lines</label></div><div class="tool-area"><label for="ddlKeep">What to keep</label><select id="ddlKeep" onchange="ntDedupe()"><option value="first">Keep the first copy of each line</option><option value="last">Keep the last copy of each line</option><option value="dups">Show only the lines that repeat</option><option value="unique">Show only lines that appear once</option></select></div><div id="ddlStats" style="margin-bottom:.75rem"></div><button class="action-btn" onclick="ntCopy(\'ddlOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntDownloadId(\'ddlOut\',\'unique-lines.txt\')">⬇ Download .txt</button>' };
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
function ntDedupe(){
var inp=ntEl('ddlIn').value,out=ntEl('ddlOut'),st=ntEl('ddlStats');
if(inp===''){out.value='';st.innerHTML=ntMsg('Paste your list on the left. Duplicates are removed as you type.');return;}
var cs=ntEl('ddlCase').checked,tr=ntEl('ddlTrim').checked,ne=ntEl('ddlEmpty').checked,keep=ntEl('ddlKeep').value;
var lines=inp.split(/\r?\n/),items=[],i;
for(i=0;i<lines.length;i++){
var v=tr?lines[i].trim():lines[i];
if(ne&&v.trim()==='')continue;
items.push({v:v,k:cs?v:v.toLowerCase()});
}
var count={};
for(i=0;i<items.length;i++)count[items[i].k]=(count[items[i].k]||0)+1;
var res=[],seen={};
if(keep==='last'){
for(i=items.length-1;i>=0;i--){if(!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
res.reverse();
}else if(keep==='dups'){
for(i=0;i<items.length;i++){if(count[items[i].k]>1&&!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
}else if(keep==='unique'){
for(i=0;i<items.length;i++){if(count[items[i].k]===1)res.push(items[i].v);}
}else{
for(i=0;i<items.length;i++){if(!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
}
out.value=res.join('\n');
var distinct=0,k;for(k in count)distinct++;
st.innerHTML=ntGrid([ntCard('Input lines',ntFmt(items.length)),ntCard('Distinct lines',ntFmt(distinct)),ntCard('Duplicates removed',ntFmt(items.length-distinct)),ntCard('Output lines',ntFmt(res.length))]);
}
// ===== SORT LINES =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
