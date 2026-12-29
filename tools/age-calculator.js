/* Tantool tool: ageCalc (age-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.ageCalc = { title: 'Age Calculator', icon: '🎂', added: '2026-10-30', desc: 'Find your exact age in years, months and days, plus your next birthday', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ageDob">Date of birth</label><input type="date" id="ageDob" onchange="ntAge()"></div><div class="tool-area"><label for="ageOn">Age at (blank = today)</label><input type="date" id="ageOn" onchange="ntAge()"></div></div><button class="action-btn" onclick="ntAge()">🎂 Calculate Age</button><button class="action-btn secondary" onclick="ntAgeToday()">Use today&#39;s date</button><div class="result-area" id="ageResult"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntFmt(n){return Number(n).toLocaleString('en-US');}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntBig(text,sub){return '<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem .75rem"><div style="font-size:1.6rem;font-weight:800;color:var(--primary);line-height:1.3">'+text+'</div>'+(sub?'<div style="font-size:.85rem;color:var(--text-muted);margin-top:.35rem">'+sub+'</div>':'')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
function ntISO(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd;}
function ntD(s){var p=String(s).split('-');if(p.length!==3)return null;var y=+p[0],m=+p[1]-1,d=+p[2];if(isNaN(y)||isNaN(m)||isNaN(d))return null;return new Date(Date.UTC(y,m,d));}
function ntLeap(y){return (y%4===0&&y%100!==0)||y%400===0;}
function ntDim(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate();}
function ntYMD(a,b){
var y=b.getUTCFullYear()-a.getUTCFullYear(),m=b.getUTCMonth()-a.getUTCMonth(),d=b.getUTCDate()-a.getUTCDate();
if(d<0){m--;var pm=b.getUTCMonth()-1,py=b.getUTCFullYear();if(pm<0){pm=11;py--;}d+=ntDim(py,pm);}
if(m<0){y--;m+=12;}
return {y:y,m:m,d:d};
}
function ntPlural(n,w){return n+' '+w+(n===1?'':'s');}
function ntLong(ms){return new Date(ms).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});}
function ntBday(year,m,d){if(m===1&&d===29&&!ntLeap(year))d=28;return Date.UTC(year,m,d);}
// ===== AGE CALCULATOR =====
function ntAge(){
var out=ntEl('ageResult');
var bs=ntEl('ageDob').value,ts=ntEl('ageOn').value;
if(!ts){var n=new Date();ts=ntISO(n);ntEl('ageOn').value=ts;}
if(!bs){out.innerHTML=ntMsg('Please choose a date of birth.');return;}
var A=ntD(bs),B=ntD(ts);
if(!A||!B){out.innerHTML=ntMsg('Please enter valid dates.');return;}
if(B<A){out.innerHTML=ntMsg('The date of birth is after the "age at" date. Please check both dates.');return;}
var r=ntYMD(A,B);
var days=Math.round((B-A)/864e5);
var by=B.getUTCFullYear(),am=A.getUTCMonth(),ad=A.getUTCDate();
var nb=ntBday(by,am,ad);
if(nb<B.getTime())nb=ntBday(by+1,am,ad);
var to=Math.round((nb-B.getTime())/864e5);
var line=to===0?'Today is the birthday! 🎉':'Next birthday in <b>'+ntPlural(to,'day')+'</b> ('+ntLong(nb)+')';
out.innerHTML=ntBig(ntPlural(r.y,'year')+', '+ntPlural(r.m,'month')+', '+ntPlural(r.d,'day'),'Born on '+ntLong(A.getTime()))+
ntGrid([ntCard('Total months',ntFmt(r.y*12+r.m)),ntCard('Total weeks',ntFmt(Math.floor(days/7))),ntCard('Total days',ntFmt(days)),ntCard('Total hours',ntFmt(days*24)),ntCard('Total minutes',ntFmt(days*1440))])+
'<p style="margin:.9rem 0 0;font-size:.9rem;color:var(--text)">'+line+'</p>'+
(am===1&&ad===29?'<p style="margin:.4rem 0 0;font-size:.8rem;color:var(--text-muted)">Born on 29 February: in non-leap years the birthday is counted on 28 February.</p>':'');
}
function ntAgeToday(){ntEl('ageOn').value=ntISO(new Date());ntAge();}
// ===== DATE DIFFERENCE + ADD DAYS =====
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};

if (typeof ttEmbedTools === 'function') ttEmbedTools();
