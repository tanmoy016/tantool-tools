/* Tantool tool: textCompare (text-compare) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.textCompare = { title: 'Text Compare (Diff Checker)', icon: '🆚', added: '2026-10-30', desc: 'Compare two texts and see added, removed and unchanged lines, words or characters', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="tcA">Original text</label><textarea id="tcA" oninput="ntCompare()" placeholder="Paste the original text here" style="min-height:180px"></textarea></div><div class="tool-area"><label for="tcB">Changed text</label><textarea id="tcB" oninput="ntCompare()" placeholder="Paste the changed text here" style="min-height:180px"></textarea></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="tcMode">Compare by</label><select id="tcMode" onchange="ntCompare()"><option value="line">Lines</option><option value="word">Words</option><option value="char">Characters</option></select></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="tcIc" onchange="ntCompare()"> Ignore upper / lower case</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="tcWs" onchange="ntCompare()"> Ignore extra spaces</label></div></div><button class="action-btn" onclick="ntCompare()">🆚 Compare</button><button class="action-btn secondary" onclick="ntCompareSwap()">⇄ Swap texts</button><div class="result-area" id="tcResult"></div><textarea id="tcText" style="display:none"></textarea><div style="margin-top:.6rem"><button class="action-btn secondary" onclick="ntCopy(\'tcText\')">📋 Copy diff as text</button></div>' };
function ntEl(id){return document.getElementById(id);}
function ntEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCopy(id){
var el=ntEl(id);if(!el)return;
var t=(el.tagName==='TEXTAREA'||el.tagName==='INPUT')?el.value:(el.innerText||el.textContent);
if(!t){ntNotify('Nothing to copy','error');return;}
function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ntNotify('Copied!');}catch(e){ntNotify('Copy failed','error');}document.body.removeChild(ta);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ntNotify('Copied!');},fb);}else{fb();}
}
function ntFmt(n){return Number(n).toLocaleString('en-US');}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};
function ntTcTokens(s,mode){
if(mode==='line')return s.split(/\r?\n/);
if(mode==='word')return s.split(/(\s+)/).filter(function(x){return x!=='';});
return Array.from(s);
}
function ntTcKey(t,o){
var k=t;
if(o.ws)k=k.replace(/\s+/g,' ').trim();
if(o.ic)k=k.toLowerCase();
return k;
}
function ntDiffOps(a,b,ka,kb){
var s=0,ea=a.length,eb=b.length;
while(s<ea&&s<eb&&ka[s]===kb[s])s++;
while(ea>s&&eb>s&&ka[ea-1]===kb[eb-1]){ea--;eb--;}
var n=ea-s,m=eb-s,ops=[],i;
for(i=0;i<s;i++)ops.push({t:'=',v:b[i]});
if(n*m>16000000)return null;
var W=m+1,L=new Uint16Array((n+1)*W);
for(i=n-1;i>=0;i--){
for(var j=m-1;j>=0;j--){
L[i*W+j]=(ka[s+i]===kb[s+j])?L[(i+1)*W+j+1]+1:Math.max(L[(i+1)*W+j],L[i*W+j+1]);
}
}
var x=0,y=0;
while(x<n&&y<m){
if(ka[s+x]===kb[s+y]){ops.push({t:'=',v:b[s+y]});x++;y++;}
else if(L[(x+1)*W+y]>=L[x*W+y+1]){ops.push({t:'-',v:a[s+x]});x++;}
else{ops.push({t:'+',v:b[s+y]});y++;}
}
while(x<n){ops.push({t:'-',v:a[s+x]});x++;}
while(y<m){ops.push({t:'+',v:b[s+y]});y++;}
for(i=ea;i<a.length;i++)ops.push({t:'=',v:b[eb+(i-ea)]});
return ops;
}
function ntCompare(){
var out=ntEl('tcResult'),A=ntEl('tcA').value,B=ntEl('tcB').value;
if(A===''&&B===''){out.innerHTML=ntMsg('Paste the original text on the left and the changed text on the right.');ntEl('tcText').value='';return;}
var mode=ntEl('tcMode').value,o={ic:ntEl('tcIc').checked,ws:ntEl('tcWs').checked};
var a=ntTcTokens(A,mode),b=ntTcTokens(B,mode),ka=[],kb=[],i;
for(i=0;i<a.length;i++)ka.push(ntTcKey(a[i],o));
for(i=0;i<b.length;i++)kb.push(ntTcKey(b[i],o));
var ops=ntDiffOps(a,b,ka,kb);
if(!ops){out.innerHTML=ntMsg('These texts are very large for this mode. Try "Line" mode or compare smaller parts.');return;}
var add=0,del=0,same=0,html='',txt=[];
var sep=mode==='line'?'\n':'';
if(mode==='line'){
html='<div style="font-family:monospace;font-size:.85rem;line-height:1.6;border:1px solid var(--border);border-radius:10px;overflow:auto;max-height:480px;background:var(--surface)">';
for(i=0;i<ops.length;i++){
var p=ops[i],bg='transparent',sg='&nbsp;&nbsp;',col='var(--text-muted)';
if(p.t==='+'){add++;bg='rgba(34,197,94,.18)';sg='+&nbsp;';col='var(--text)';}
else if(p.t==='-'){del++;bg='rgba(239,68,68,.18)';sg='−&nbsp;';col='var(--text)';}
else same++;
txt.push((p.t==='='?'  ':p.t+' ')+p.v);
html+='<div style="background:'+bg+';color:'+col+';padding:.05rem .6rem;white-space:pre-wrap;word-break:break-word">'+sg+ntEsc(p.v)+'</div>';
}
html+='</div>';
}else{
html='<div style="border:1px solid var(--border);border-radius:10px;padding:.8rem 1rem;line-height:1.9;white-space:pre-wrap;word-break:break-word;background:var(--surface);max-height:480px;overflow:auto">';
for(i=0;i<ops.length;i++){
var q=ops[i];
if(q.t==='+'){if(q.v.trim()!=='')add++;html+='<span style="background:rgba(34,197,94,.28);border-radius:3px">'+ntEsc(q.v)+'</span>';txt.push('[+'+q.v+'+]');}
else if(q.t==='-'){if(q.v.trim()!=='')del++;html+='<span style="background:rgba(239,68,68,.28);text-decoration:line-through;border-radius:3px">'+ntEsc(q.v)+'</span>';txt.push('[-'+q.v+'-]');}
else{if(q.v.trim()!=='')same++;html+=ntEsc(q.v);txt.push(q.v);}
}
html+='</div>';
}
var total=add+del+same,sim=(add+del===0)?100:(same*2/((same+del)+(same+add)))*100;
var unit=mode==='line'?'lines':(mode==='word'?'words':'characters');
ntEl('tcText').value=txt.join(sep);
out.innerHTML=ntGrid([ntCard('Similarity',sim.toFixed(1)+'%'),ntCard('Added '+unit,ntFmt(add)),ntCard('Removed '+unit,ntFmt(del)),ntCard('Unchanged '+unit,ntFmt(same))])+
(add+del===0?'<p style="margin:.8rem 0 0;font-weight:600;color:var(--primary)">The two texts are identical with the options selected.</p>':'')+
'<div style="margin-top:.8rem">'+html+'</div>'+
'<p style="margin:.6rem 0 0;font-size:.78rem;color:var(--text-muted)">Green = only in the right text, red = only in the left text.</p>';
}
function ntCompareSwap(){var a=ntEl('tcA'),b=ntEl('tcB'),t=a.value;a.value=b.value;b.value=t;ntCompare();}
// ===== REMOVE DUPLICATE LINES =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
