/* Tantool tool: numWords (number-to-words-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.numWords = { title: 'Number to Words Converter', icon: '🔢', added: '2026-10-30', desc: 'Write numbers and amounts in words in English and Bangla for cheques and invoices', content: '<div class="tool-area"><label for="nwInput">Number or amount</label><input type="text" id="nwInput" inputmode="decimal" placeholder="e.g. 125000.50 or ১২৫০০০" oninput="ntNumWords()"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="nwCur">Currency</label><select id="nwCur" onchange="ntNwOnCur()"><option value="BDT">Bangladeshi Taka (BDT)</option><option value="INR">Indian Rupee (INR)</option><option value="USD">US Dollar (USD)</option><option value="GBP">British Pound (GBP)</option><option value="EUR">Euro (EUR)</option><option value="none">No currency (plain number)</option></select></div><div class="tool-area"><label for="nwLang">Language</label><select id="nwLang" onchange="ntNumWords()"><option value="both">English and Bangla</option><option value="en">English only</option><option value="bn">Bangla only</option></select></div><div class="tool-area"><label for="nwSys">English number system</label><select id="nwSys" onchange="ntNumWords()"><option value="sa" selected>Lakh and crore (South Asian)</option><option value="intl">Million and billion (International)</option></select></div><div class="tool-area"><label for="nwCase">English letter case</label><select id="nwCase" onchange="ntNumWords()"><option value="title">Title Case</option><option value="sentence">Sentence case</option><option value="upper">UPPER CASE</option><option value="lower">lower case</option></select></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="nwOnly" checked onchange="ntNumWords()"> Add &quot;Only&quot; / &quot;মাত্র&quot; at the end (cheque style)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="nwAnd" onchange="ntNumWords()"> Use &quot;and&quot; inside English numbers (one hundred and five)</label></div><div id="nwResult" style="margin-top:.5rem"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};
var _nwO=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var _nwT=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
var _nwB=['শূন্য','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়','দশ','এগারো','বারো','তেরো','চৌদ্দ','পনেরো','ষোল','সতেরো','আঠারো','ঊনিশ','বিশ','একুশ','বাইশ','তেইশ','চব্বিশ','পঁচিশ','ছাব্বিশ','সাতাশ','আটাশ','ঊনত্রিশ','ত্রিশ','একত্রিশ','বত্রিশ','তেত্রিশ','চৌত্রিশ','পঁয়ত্রিশ','ছত্রিশ','সাঁইত্রিশ','আটত্রিশ','ঊনচল্লিশ','চল্লিশ','একচল্লিশ','বিয়াল্লিশ','তেতাল্লিশ','চুয়াল্লিশ','পঁয়তাল্লিশ','ছেচল্লিশ','সাতচল্লিশ','আটচল্লিশ','ঊনপঞ্চাশ','পঞ্চাশ','একান্ন','বাহান্ন','তিপ্পান্ন','চুয়ান্ন','পঞ্চান্ন','ছাপ্পান্ন','সাতান্ন','আটান্ন','ঊনষাট','ষাট','একষট্টি','বাষট্টি','তেষট্টি','চৌষট্টি','পঁয়ষট্টি','ছেষট্টি','সাতষট্টি','আটষট্টি','ঊনসত্তর','সত্তর','একাত্তর','বাহাত্তর','তিয়াত্তর','চুয়াত্তর','পঁচাত্তর','ছিয়াত্তর','সাতাত্তর','আটাত্তর','ঊনআশি','আশি','একাশি','বিরাশি','তিরাশি','চুরাশি','পঁচাশি','ছিয়াশি','সাতাশি','অষ্টাশি','ঊননব্বই','নব্বই','একানব্বই','বিরানব্বই','তিরানব্বই','চুরানব্বই','পঁচানব্বই','ছিয়ানব্বই','সাতানব্বই','আটানব্বই','নিরানব্বই'];
var _nwCur={
none:{en:['',''],es:['',''],bn:['',''],bs:['','']},
BDT:{en:['Taka','Taka'],es:['Paisa','Paisa'],bn:['টাকা',''],bs:['পয়সা','']},
INR:{en:['Rupee','Rupees'],es:['Paisa','Paise'],bn:['রুপি',''],bs:['পয়সা','']},
USD:{en:['Dollar','Dollars'],es:['Cent','Cents'],bn:['ডলার',''],bs:['সেন্ট','']},
GBP:{en:['Pound','Pounds'],es:['Penny','Pence'],bn:['পাউন্ড',''],bs:['পেনি','']},
EUR:{en:['Euro','Euros'],es:['Cent','Cents'],bn:['ইউরো',''],bs:['সেন্ট','']}
};
function ntNw99(n){if(n<20)return _nwO[n];var o=n%10,t=_nwT[Math.floor(n/10)];return o?t+'-'+_nwO[o]:t;}
function ntNw999(n,useAnd){var h=Math.floor(n/100),r=n%100,s='';if(h)s=_nwO[h]+' hundred';if(r){if(h)s+=useAnd?' and ':' ';s+=ntNw99(r);}return s;}
function ntNwIntl(n,useAnd){
if(n===0)return 'zero';
var sc=['','thousand','million','billion','trillion','quadrillion'],g=[],i=0;
while(n>0){g.push(n%1000);n=Math.floor(n/1000);}
var parts=[];
for(i=g.length-1;i>=0;i--){
if(g[i]===0)continue;
var w=ntNw999(g[i],useAnd);
if(sc[i])w+=' '+sc[i];
if(i===0&&useAnd&&parts.length&&g[0]<100)w='and '+w;
parts.push(w);
}
return parts.join(' ');
}
function ntNwSA(n,useAnd){
if(n===0)return 'zero';
var parts=[],crore=Math.floor(n/1e7),rest=n%1e7;
if(crore>0)parts.push(ntNwSA(crore,useAnd)+' crore');
var lakh=Math.floor(rest/1e5);rest%=1e5;
if(lakh>0)parts.push(ntNw99(lakh)+' lakh');
var th=Math.floor(rest/1e3);rest%=1e3;
if(th>0)parts.push(ntNw99(th)+' thousand');
if(rest>0){var w=ntNw999(rest,useAnd);if(useAnd&&parts.length&&rest<100)w='and '+w;parts.push(w);}
return parts.join(' ');
}
function ntNwBn999(n){var h=Math.floor(n/100),r=n%100,s='';if(h)s=_nwB[h]+'শত';if(r)s+=(h?' ':'')+_nwB[r];return s;}
function ntNwBn(n){
if(n===0)return _nwB[0];
var parts=[],crore=Math.floor(n/1e7),rest=n%1e7;
if(crore>0)parts.push(ntNwBn(crore)+' কোটি');
var lakh=Math.floor(rest/1e5);rest%=1e5;
if(lakh>0)parts.push(_nwB[lakh]+' লাখ');
var th=Math.floor(rest/1e3);rest%=1e3;
if(th>0)parts.push(_nwB[th]+' হাজার');
if(rest>0)parts.push(ntNwBn999(rest));
return parts.join(' ');
}
function ntNwNorm(s){
var bd='০১২৩৪৫৬৭৮৯';
return String(s).replace(/[০-৯]/g,function(c){return String(bd.indexOf(c));}).replace(/[,\s_]/g,'');
}
function ntToBnDigits(s){return String(s).replace(/[0-9]/g,function(c){return '০১২৩৪৫৬৭৮৯'.charAt(+c);});}
function ntGroupIntl(s){return s.replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function ntGroupSA(s){if(s.length<=3)return s;var l=s.slice(-3),r=s.slice(0,-3);return r.replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+l;}
function ntNwCase(s,mode){
if(mode==='upper')return s.toUpperCase();
if(mode==='lower')return s.toLowerCase();
s=s.toLowerCase();
if(mode==='sentence')return s.charAt(0).toUpperCase()+s.slice(1);
return s.replace(/(^|[\s-])([a-z])/g,function(m,a,b){return a+b.toUpperCase();}).replace(/ And /g,' and ');
}
function ntNwOnCur(){
var c=ntEl('nwCur').value;
if(c==='BDT'||c==='INR')ntEl('nwSys').value='sa';else if(c==='USD'||c==='GBP'||c==='EUR')ntEl('nwSys').value='intl';
ntNumWords();
}
function ntNumWords(){
var out=ntEl('nwResult'),raw=ntEl('nwInput').value;
var s=ntNwNorm(raw);
if(s===''){out.innerHTML=ntMsg('Type a number to see it in words.');return;}
var m=/^(-?)(\d*)(?:\.(\d*))?$/.exec(s);
if(!m||(m[2]===''&&(m[3]===undefined||m[3]===''))){out.innerHTML=ntMsg('Please enter a valid number, for example 1250.50');return;}
var neg=m[1]==='-',ip=(m[2]||'0').replace(/^0+(?=\d)/,''),fp=m[3]||'';
if(ip.length>15){out.innerHTML=ntMsg('This tool handles up to 15 digits before the decimal point.');return;}
var cur=ntEl('nwCur').value,C=_nwCur[cur],lang=ntEl('nwLang').value,sys=ntEl('nwSys').value,useAnd=ntEl('nwAnd').checked,only=ntEl('nwOnly').checked,cas=ntEl('nwCase').value;
var n=parseInt(ip,10),sub=0;
if(cur!=='none'){
var f2=(fp+'00').slice(0,2);sub=parseInt(f2,10);
if(fp.length>2&&fp.charAt(2)>='5'){sub++;if(sub===100){sub=0;n++;}}
if(String(n).length>15){out.innerHTML=ntMsg('This tool handles up to 15 digits before the decimal point.');return;}
}
function en(){
var w=(sys==='sa')?ntNwSA(n,useAnd):ntNwIntl(n,useAnd),t;
if(cur==='none'){
t=w;
if(fp!==''){var d=[];for(var i=0;i<fp.length;i++)d.push(_nwO[+fp.charAt(i)]);t+=' point '+d.join(' ');}
}else{
t=w+' '+(n===1?C.en[0]:C.en[1]);
if(sub>0)t+=' and '+ntNw99(sub)+' '+(sub===1?C.es[0]:C.es[1]);
}
if(neg)t='minus '+t;
t=ntNwCase(t,cas);
if(only&&cur!=='none')t+=cas==='upper'?' ONLY':(cas==='lower'?' only':' Only');
return t;
}
function bn(){
var t;
if(cur==='none'){
t=ntNwBn(n);
if(fp!==''){var d=[];for(var i=0;i<fp.length;i++)d.push(_nwB[+fp.charAt(i)]);t+=' দশমিক '+d.join(' ');}
}else{
t=ntNwBn(n)+' '+C.bn[0];
if(sub>0)t+=' '+_nwB[sub]+' '+C.bs[0];
}
if(neg)t='ঋণাত্মক '+t;
if(only&&cur!=='none')t+=' মাত্র';
return t;
}
var h='';
function block(id,label,text,dir){return '<div style="margin-bottom:.7rem"><div style="font-size:.78rem;font-weight:700;color:var(--text-muted);margin-bottom:.3rem">'+label+'</div><div id="'+id+'" style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.85rem 1rem;font-size:1.02rem;line-height:1.7;color:var(--text);word-break:break-word"'+(dir?' lang="bn"':'')+'>'+ntEsc(text)+'</div><button class="action-btn" style="margin-top:.4rem;padding:.4rem .9rem;font-size:.8rem;width:auto" onclick="ntCopy(\''+id+'\')">Copy</button></div>';}
if(lang==='en'||lang==='both')h+=block('nwEnText','English',en(),false);
if(lang==='bn'||lang==='both')h+=block('nwBnText','বাংলা',bn(),true);
var shownInt=ip.replace(/^0+(?=\d)/,'');
var fmt=(cur!=='none'?shownInt+'.'+(String(sub).length<2?'0':'')+sub:shownInt+(fp!==''?'.'+fp:''));
var ints=shownInt;
h+='<div style="font-size:.82rem;color:var(--text-muted);line-height:1.8">'+(neg?'−':'')+'International: <b>'+ntGroupIntl(ints)+'</b> &nbsp;|&nbsp; South Asian: <b>'+ntGroupSA(ints)+'</b> &nbsp;|&nbsp; বাংলা অঙ্ক: <b>'+ntToBnDigits(ntGroupSA(ints))+'</b></div>';
out.innerHTML=h;
}

// ===== BIJOY <-> UNICODE BANGLA CONVERTER =====
// Character tables and re-ordering approach adapted from the MIT-licensed
// "bijoy-to-unicode-file-converter" Python package (c) 2021 Al Mehady, rewritten for JavaScript.

if (typeof ttEmbedTools === 'function') ttEmbedTools();
