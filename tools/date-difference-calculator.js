/* Tantool tool: dateDiff (date-difference-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.dateDiff = { title: 'Date Difference Calculator', icon: '📅', added: '2026-10-30', desc: 'Count days, weeks and working days between two dates, or add days to a date', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ddStart">Start date</label><input type="date" id="ddStart"></div><div class="tool-area"><label for="ddEnd">End date</label><input type="date" id="ddEnd"></div></div><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddInclude"> Count the end date as well</label><div class="tool-area"><label for="ddWeekend">Weekend days (for working days)</label><select id="ddWeekend"><option value="sat-sun">Saturday and Sunday</option><option value="fri-sat">Friday and Saturday (Bangladesh)</option><option value="none">No weekend (count all days)</option></select></div><button class="action-btn" onclick="ntDiff()">📅 Calculate Difference</button><div class="result-area" id="ddResult"></div><h3 style="font-size:1rem;font-weight:700;margin:1.5rem 0 .6rem;color:var(--text)">Add or subtract time from a date</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="adStart">Start date</label><input type="date" id="adStart"></div><div class="tool-area"><label for="adDir">Action</label><select id="adDir"><option value="add">Add</option><option value="sub">Subtract</option></select></div><div class="tool-area"><label for="adN">Amount</label><input type="number" id="adN" value="30" step="1"></div><div class="tool-area"><label for="adUnit">Unit</label><select id="adUnit"><option value="days">Days</option><option value="weeks">Weeks</option><option value="months">Months</option><option value="years">Years</option></select></div></div><button class="action-btn" onclick="ntAdd()">➕ Calculate New Date</button><div class="result-area" id="adResult"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntFmt(n){return Number(n).toLocaleString('en-US');}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntBig(text,sub){return '<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem .75rem"><div style="font-size:1.6rem;font-weight:800;color:var(--primary);line-height:1.3">'+text+'</div>'+(sub?'<div style="font-size:.85rem;color:var(--text-muted);margin-top:.35rem">'+sub+'</div>':'')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
function ntD(s){var p=String(s).split('-');if(p.length!==3)return null;var y=+p[0],m=+p[1]-1,d=+p[2];if(isNaN(y)||isNaN(m)||isNaN(d))return null;return new Date(Date.UTC(y,m,d));}
function ntDim(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate();}
function ntYMD(a,b){
var y=b.getUTCFullYear()-a.getUTCFullYear(),m=b.getUTCMonth()-a.getUTCMonth(),d=b.getUTCDate()-a.getUTCDate();
if(d<0){m--;var pm=b.getUTCMonth()-1,py=b.getUTCFullYear();if(pm<0){pm=11;py--;}d+=ntDim(py,pm);}
if(m<0){y--;m+=12;}
return {y:y,m:m,d:d};
}
function ntPlural(n,w){return n+' '+w+(n===1?'':'s');}
function ntLong(ms){return new Date(ms).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});}
function ntWeekendSet(v){return v==='fri-sat'?[5,6]:(v==='none'?[]:[6,0]);}
function ntDiff(){
var out=ntEl('ddResult');
var a=ntEl('ddStart').value,b=ntEl('ddEnd').value;
if(!a||!b){out.innerHTML=ntMsg('Choose both a start date and an end date.');return;}
var A=ntD(a),B=ntD(b);
if(!A||!B){out.innerHTML=ntMsg('Please enter valid dates.');return;}
var swapped=false;
if(B<A){var t=A;A=B;B=t;swapped=true;}
var inc=ntEl('ddInclude').checked;
var endForYMD=inc?new Date(B.getTime()+864e5):B;
var r=ntYMD(A,endForYMD);
var days=Math.round((B-A)/864e5)+(inc?1:0);
var wk=ntWeekendSet(ntEl('ddWeekend').value);
var biz=0,last=Math.round((B-A)/864e5);
for(var i=0;i<=last;i++){
if(i===last&&!inc)break;
var wd=new Date(A.getTime()+i*864e5).getUTCDay();
if(wk.indexOf(wd)<0)biz++;
}
var weeks=Math.floor(days/7),rem=days%7;
out.innerHTML=ntBig(ntPlural(r.y,'year')+', '+ntPlural(r.m,'month')+', '+ntPlural(r.d,'day'),ntFmt(days)+' days in total'+(inc?' (end date included)':''))+
ntGrid([ntCard('Total days',ntFmt(days)),ntCard('Weeks and days',ntFmt(weeks)+'w '+rem+'d'),ntCard('Total hours',ntFmt(days*24)),ntCard('Working days',ntFmt(biz)),ntCard('Weekend / off days',ntFmt(days-biz))])+
'<p style="margin:.9rem 0 0;font-size:.85rem;color:var(--text-muted)">From '+ntLong(A.getTime())+' to '+ntLong(B.getTime())+(swapped?' (the dates were swapped so the result is positive)':'')+'. Public holidays are not excluded from working days.</p>';
}
function ntAddMonths(d,n){
var y=d.getUTCFullYear(),m=d.getUTCMonth()+n,day=d.getUTCDate();
y+=Math.floor(m/12);m=((m%12)+12)%12;
var dim=ntDim(y,m);if(day>dim)day=dim;
return Date.UTC(y,m,day);
}
function ntAdd(){
var out=ntEl('adResult');
var s=ntEl('adStart').value,n=parseInt(ntEl('adN').value,10),u=ntEl('adUnit').value,sign=ntEl('adDir').value==='sub'?-1:1;
if(!s||isNaN(n)){out.innerHTML=ntMsg('Choose a start date and enter a number.');return;}
var A=ntD(s);if(!A){out.innerHTML=ntMsg('Please enter a valid date.');return;}
n=n*sign;var ms;
if(u==='days')ms=A.getTime()+n*864e5;
else if(u==='weeks')ms=A.getTime()+n*7*864e5;
else if(u==='months')ms=ntAddMonths(A,n);
else ms=ntAddMonths(A,n*12);
out.innerHTML=ntBig(ntLong(ms),ntLong(A.getTime())+(sign>0?' + ':' − ')+Math.abs(n)+' '+u+' ('+new Date(ms).toISOString().slice(0,10)+')');
}

// ===== UNIT CONVERTER (incl. Bangladesh land and weight units) =====
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};

if (typeof ttEmbedTools === 'function') ttEmbedTools();
