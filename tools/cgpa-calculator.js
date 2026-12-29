/* Tantool tool: cgpaCalc (cgpa-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.cgpaCalc = { title: 'CGPA and GPA Calculator', icon: '🎓', added: '2026-10-30', desc: 'Calculate GPA and CGPA for Bangladesh universities, SSC, HSC and US 4.0 grading', content: '<div class="tool-area"><label for="cgScale">Grading scale</label><select id="cgScale" onchange="ntCgScale()"><option value="bd4" selected>University 4.00 scale (Bangladesh UGC style)</option><option value="bd5">SSC / HSC 5.00 scale (Bangladesh boards)</option><option value="us4">US style 4.0 scale (with plus and minus)</option></select></div><div class="tool-area" id="cgRows"><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div></div><button class="action-btn secondary" onclick="ntCgAdd()">➕ Add another course</button><div id="cgPrev"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="cgPrevC">Previous CGPA (optional)</label><input type="number" id="cgPrevC" step="0.01" min="0" placeholder="e.g. 3.45"></div><div class="tool-area"><label for="cgPrevCr">Credits already completed (optional)</label><input type="number" id="cgPrevCr" step="0.5" min="0" placeholder="e.g. 60"></div></div></div></div><button class="action-btn" onclick="ntCgCalc()">🎓 Calculate</button><p id="cgNote" style="font-size:.8rem;color:var(--text-muted);margin:.5rem 0 0">Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript.</p><div class="result-area" id="cgResult"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntBig(text,sub){return '<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem .75rem"><div style="font-size:1.6rem;font-weight:800;color:var(--primary);line-height:1.3">'+text+'</div>'+(sub?'<div style="font-size:.85rem;color:var(--text-muted);margin-top:.35rem">'+sub+'</div>':'')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};
function ntCgGradeOptions(scale,sel){
var g=_ntG[scale].grades,old=sel.value,h='<option value="">Grade</option>';
for(var i=0;i<g.length;i++){h+='<option value="'+g[i][1]+'">'+g[i][0]+' ('+g[i][1].toFixed(2)+')</option>';}
sel.innerHTML=h;
if(old)sel.value=old;
}
function ntCgScale(){
var s=ntEl('cgScale').value,rows=ntEl('cgRows').querySelectorAll('.cg-row');
for(var i=0;i<rows.length;i++){
var sel=rows[i].querySelector('.cg-grade');sel.value='';sel.innerHTML='';
ntCgGradeOptions(s,sel);
rows[i].querySelector('.cg-credit').style.display=s==='bd5'?'none':'block';
rows[i].querySelector('.cg-fourth').style.display=s==='bd5'?'inline-flex':'none';
rows[i].querySelector('.cg-4').checked=false;
}
ntEl('cgPrev').style.display=s==='bd5'?'none':'block';
ntEl('cgNote').innerHTML=_ntG[s].note;
ntEl('cgResult').innerHTML='';
}
function ntCgAdd(){
var c=ntEl('cgRows'),rows=c.querySelectorAll('.cg-row');
var n=rows[rows.length-1].cloneNode(true);
n.querySelector('.cg-name').value='';
n.querySelector('.cg-grade').value='';
n.querySelector('.cg-4').checked=false;
c.appendChild(n);
}
function ntCgDel(btn){
var c=ntEl('cgRows'),rows=c.querySelectorAll('.cg-row');
if(rows.length<=1){ntNotify('Keep at least one row','error');return;}
var r=btn;while(r&&!(r.className&&String(r.className).indexOf('cg-row')>=0))r=r.parentNode;
if(r)c.removeChild(r);
}
function ntCgLetter5(g){return g>=5?'A+':g>=4?'A':g>=3.5?'A-':g>=3?'B':g>=2?'C':g>=1?'D':'F';}
function ntCgCalc(){
var out=ntEl('cgResult'),s=ntEl('cgScale').value;
var rows=ntEl('cgRows').querySelectorAll('.cg-row');
if(s==='bd5'){
var sum=0,n=0,fail=false,fourth=null,used=0;
for(var i=0;i<rows.length;i++){
var gv=rows[i].querySelector('.cg-grade').value;if(gv==='')continue;
var gp=parseFloat(gv);
if(rows[i].querySelector('.cg-4').checked&&fourth===null){fourth=gp;continue;}
sum+=gp;n++;if(gp===0)fail=true;
}
if(!n){out.innerHTML=ntMsg('Select a grade for at least one subject.');return;}
if(fail){out.innerHTML=ntBig('GPA 0.00 (Fail)','At least one compulsory subject has grade F, so the result is a fail.');return;}
var extra=fourth!==null?Math.max(0,fourth-2):0;
var gpa=Math.min(5,(sum+extra)/n);
var plain=Math.min(5,sum/n);
out.innerHTML=ntBig('GPA '+gpa.toFixed(2)+' ('+ntCgLetter5(gpa)+')',n+' compulsory subject'+(n===1?'':'s')+(fourth!==null?', 4th subject adds '+extra.toFixed(2)+' (points above 2.00)':', no 4th subject'))+
ntGrid([ntCard('GPA without 4th subject',plain.toFixed(2)),ntCard('Total grade points',(sum+extra).toFixed(2)),ntCard('Subjects counted',String(n))]);
return;
}
var pts=0,cr=0,cnt=0;
for(var j=0;j<rows.length;j++){
var g=rows[j].querySelector('.cg-grade').value,c=parseFloat(rows[j].querySelector('.cg-credit').value);
if(g===''||isNaN(c)||c<=0)continue;
pts+=parseFloat(g)*c;cr+=c;cnt++;
}
if(!cnt){out.innerHTML=ntMsg('Enter credits and choose a grade for at least one course.');return;}
var term=pts/cr,cards=[ntCard('Courses counted',String(cnt)),ntCard('Total credits',String(+cr.toFixed(2))),ntCard('Total grade points',pts.toFixed(2))];
var html=ntBig('GPA '+term.toFixed(2),'for the courses entered (out of '+_ntG[s].max.toFixed(2)+')');
var pc=parseFloat(ntEl('cgPrevC').value),pr=parseFloat(ntEl('cgPrevCr').value);
if(!isNaN(pc)&&!isNaN(pr)&&pr>0){
var cum=(pc*pr+term*cr)/(pr+cr);
html+='<div style="height:.6rem"></div>'+ntBig('Cumulative CGPA '+cum.toFixed(2),'previous '+pc.toFixed(2)+' over '+pr+' credits + these '+(+cr.toFixed(2))+' credits');
}
out.innerHTML=html+ntGrid(cards);
}
// ===== NUMBER TO WORDS (English + Bangla) =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
