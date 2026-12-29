/* Tantool tool: bijoyConv (bijoy-to-unicode-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.bijoyConv = { title: 'Bijoy to Unicode Converter', icon: '🔤', added: '2026-10-30', desc: 'Convert Bijoy (ANSI) Bangla text to Unicode and Unicode to Bijoy, free in your browser', content: '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.9rem"><button class="action-btn" id="bjB2U" style="width:auto;margin:0" onclick="ntBjMode(&quot;b2u&quot;)">Bijoy → Unicode</button><button class="action-btn secondary" id="bjU2B" style="width:auto;margin:0" onclick="ntBjMode(&quot;u2b&quot;)">Unicode → Bijoy</button><button class="action-btn secondary" style="width:auto;margin:0" onclick="ntBjSwap()">⇄ Swap</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="bjIn"><span id="bjInLabel">Paste Bijoy (ANSI) text</span></label><textarea id="bjIn" placeholder="Avwg evsjvq Mvb MvB..." oninput="ntBjRun()" style="min-height:200px"></textarea></div><div class="tool-area"><label for="bjOut"><span id="bjOutLabel">Unicode Bangla result</span></label><textarea id="bjOut" readonly style="min-height:200px"></textarea></div></div><p id="bjHint" style="display:none;font-size:.82rem;color:var(--text-muted);margin:0 0 .8rem">The Bijoy result only looks like Bangla when you paste it into a program set to a Bijoy font such as SutonnyMJ. In a normal text box it appears as strange English-like letters.</p><button class="action-btn" onclick="ntCopy(\'bjOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntBjClear()">Clear</button>' };
function ntEl(id){return document.getElementById(id);}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCopy(id){
var el=ntEl(id);if(!el)return;
var t=(el.tagName==='TEXTAREA'||el.tagName==='INPUT')?el.value:(el.innerText||el.textContent);
if(!t){ntNotify('Nothing to copy','error');return;}
function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ntNotify('Copied!');}catch(e){ntNotify('Copy failed','error');}document.body.removeChild(ta);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ntNotify('Copied!');},fb);}else{fb();}
}
var _ntBj={"pre": [[" +", " "], ["yy", "y"], ["vv", "v"], ["­­", "­"], ["y&", "y"], ["„&", "„"], ["‡u", "u‡"], ["wu", "uw"], [" ,", ","], [" \\|", "\\|"], ["\\\\ ", ""], [" \\\\", ""], ["\\\\", ""], ["\n +", "\n"], [" +\n", "\n"], ["\n\n\n\n\n", "\n\n"], ["\n\n\n\n", "\n\n"], ["\n\n\n", "\n\n"]], "con": [["Av", "আ"], ["A", "অ"], ["B", "ই"], ["C", "ঈ"], ["D", "উ"], ["E", "ঊ"], ["F", "ঋ"], ["G", "এ"], ["H", "ঐ"], ["I", "ও"], ["J", "ঔ"], ["K", "ক"], ["L", "খ"], ["M", "গ"], ["N", "ঘ"], ["O", "ঙ"], ["P", "চ"], ["Q", "ছ"], ["R", "জ"], ["S", "ঝ"], ["T", "ঞ"], ["U", "ট"], ["V", "ঠ"], ["W", "ড"], ["X", "ঢ"], ["Y", "ণ"], ["Z", "ত"], ["_", "থ"], ["`", "দ"], ["a", "ধ"], ["b", "ন"], ["c", "প"], ["d", "ফ"], ["e", "ব"], ["f", "ভ"], ["g", "ম"], ["h", "য"], ["i", "র"], ["j", "ল"], ["k", "শ"], ["l", "ষ"], ["m", "স"], ["n", "হ"], ["o", "ড়"], ["p", "ঢ়"], ["q", "য়"], ["r", "ৎ"], ["s", "ং"], ["t", "ঃ"], ["u", "ঁ"], ["0", "০"], ["1", "১"], ["2", "২"], ["3", "৩"], ["4", "৪"], ["5", "৫"], ["6", "৬"], ["7", "৭"], ["8", "৮"], ["9", "৯"], ["•", "ঙ্"], ["v", "া"], ["w", "ি"], ["x", "ী"], ["y", "ু"], ["z", "ু"], ["“", "ু"], ["–", "ু"], ["~", "ূ"], ["ƒ", "ূ"], ["‚", "ূ"], ["„„", "ৃ"], ["„", "ৃ"], ["…", "ৃ"], ["†", "ে"], ["‡", "ে"], ["ˆ", "ৈ"], ["‰", "ৈ"], ["Š", "ৗ"], ["\\|", "।"], ["\\&", "্‌"], ["\\^", "্ব"], ["‘", "্তু"], ["’", "্থ"], ["‹", "্ক"], ["Œ", "্ক্র"], ["”", "চ্"], ["—", "্ত"], ["˜", "দ্"], ["™", "দ্"], ["š", "ন্"], ["›", "ন্"], ["œ", "্ন"], ["Ÿ", "্ব"], ["¡", "্ব"], ["¢", "্ভ"], ["£", "্ভ্র"], ["¤", "ম্"], ["¥", "্ম"], ["¦", "্ব"], ["§", "্ম"], ["¨", "্য"], ["©", "র্"], ["ª", "্র"], ["«", "্র"], ["¬", "্ল"], ["­", "্ল"], ["®", "ষ্"], ["¯", "স্"], ["°", "ক্ক"], ["±", "ক্ট"], ["²", "ক্ষ্ণ"], ["³", "ক্ত"], ["´", "ক্ম"], ["µ", "ক্র"], ["¶", "ক্ষ"], ["·", "ক্স"], ["¸", "গু"], ["¹", "জ্ঞ"], ["º", "গ্দ"], ["»", "গ্ধ"], ["¼", "ঙ্ক"], ["½", "ঙ্গ"], ["¾", "জ্জ"], ["¿", "্ত্র"], ["À", "জ্ঝ"], ["Á", "জ্ঞ"], ["Â", "ঞ্চ"], ["Ã", "ঞ্ছ"], ["Ä", "ঞ্জ"], ["Å", "ঞ্ঝ"], ["Æ", "ট্ট"], ["Ç", "ড্ড"], ["È", "ণ্ট"], ["É", "ণ্ঠ"], ["Ê", "ণ্ড"], ["Ë", "ত্ত"], ["Ì", "ত্থ"], ["Í", "ত্ম"], ["Î", "ত্র"], ["Ï", "দ্দ"], ["Ð", "-"], ["Ñ", "-"], ["Ò", "\""], ["Ó", "\""], ["Ô", "'"], ["Õ", "'"], ["Ö", "্র"], ["×", "দ্ধ"], ["Ø", "দ্ব"], ["Ù", "দ্ম"], ["Ú", "ন্ঠ"], ["Û", "ন্ড"], ["Ü", "ন্ধ"], ["Ý", "ন্স"], ["Þ", "প্ট"], ["ß", "প্ত"], ["à", "প্প"], ["á", "প্স"], ["â", "ব্জ"], ["ã", "ব্দ"], ["ä", "ব্ধ"], ["å", "ভ্র"], ["æ", "ম্ন"], ["ç", "ম্ফ"], ["è", "্ন"], ["é", "ল্ক"], ["ê", "ল্গ"], ["ë", "ল্ট"], ["ì", "ল্ড"], ["í", "ল্প"], ["î", "ল্ফ"], ["ï", "শু"], ["ð", "শ্চ"], ["ñ", "শ্ছ"], ["ò", "ষ্ণ"], ["ó", "ষ্ট"], ["ô", "ষ্ঠ"], ["õ", "ষ্ফ"], ["ö", "স্খ"], ["÷", "স্ট"], ["ø", "স্ন"], ["ù", "স্ফ"], ["ú", "্প"], ["û", "হু"], ["ü", "হৃ"], ["ý", "হ্ন"], ["þ", "হ্ম"]], "post": [["০ঃ", "০:"], ["১ঃ", "১:"], ["২ঃ", "২:"], ["৩ঃ", "৩:"], ["৪ঃ", "৪:"], ["৫ঃ", "৫:"], ["৬ঃ", "৬:"], ["৭ঃ", "৭:"], ["৮ঃ", "৮:"], ["৯ঃ", "৯:"], [" ঃ", ":"], ["\nঃ", "\n:"], ["]ঃ", "]:"], ["\\[ঃ", "\\[:"], ["  ", " "], ["অা", "আ"], ["্‌্‌", "্‌"]], "pro": [["্্", "্"]], "u2b": [["।", "|"], ["‘", "Ô"], ["’", "Õ"], ["“", "Ò"], ["”", "Ó"], ["্র্য", "ª¨"], ["ম্প্র", "¤cÖ"], ["র‌্য", "i¨"], ["ক্ষ্ম", "²"], ["ক্ক", "°"], ["ক্ট", "±"], ["ক্ত", "³"], ["ক্ব", "K¡"], ["স্ক্র", "¯Œ"], ["ক্র", "µ"], ["ক্ল", "K¬"], ["ক্ষ", "¶"], ["ক্স", "·"], ["গু", "¸"], ["গ্ধ", "»"], ["গ্ন", "Mœ"], ["গ্ম", "M¥"], ["গ্ল", "M­"], ["গ্রু", "Mªy"], ["ঙ্ক", "¼"], ["ঙ্ক্ষ", "•¶"], ["ঙ্খ", "•L"], ["ঙ্গ", "½"], ["ঙ্ঘ", "•N"], ["চ্ছ্ব", "”Q¡"], ["চ্চ", "”P"], ["চ্ছ", "”Q"], ["চ্ঞ", "”T"], ["জ্জ্ব", "¾¡"], ["জ্জ", "¾"], ["জ্ঝ", "À"], ["জ্ঞ", "Á"], ["জ্ব", "R¡"], ["ঞ্চ", "Â"], ["ঞ্ছ", "Ã"], ["ঞ্জ", "Ä"], ["ঞ্ঝ", "Å"], ["ট্ট", "Æ"], ["ট্ব", "U¡"], ["ট্ম", "U¥"], ["ড্ড", "Ç"], ["ণ্ট", "È"], ["ণ্ঠ", "É"], ["ন্স", "Ý"], ["ণ্ড", "Ê"], ["ন্তু", "š‘"], ["ণ্ব", "Y^"], ["ত্ত্ব", "Ë¡"], ["ত্ত", "Ë"], ["ত্থ", "Ì"], ["ত্ন", "Zœ"], ["ত্ম", "Z¥"], ["ন্ত্ব", "š—¡"], ["ত্ব", "Z¡"], ["থ্ব", "_¡"], ["দ্গ", "˜M"], ["দ্ঘ", "˜N"], ["দ্দ", "Ï"], ["দ্ধ", "×"], ["দ্ব", "Ø"], ["দ্ভ", "™¢"], ["দ্ম", "Ù"], ["দ্রু", "`ª“"], ["ধ্ব", "aŸ"], ["ধ্ম", "a¥"], ["ন্ট", "›U"], ["ন্ঠ", "Ú"], ["ন্ড", "Û"], ["ন্ত্র", "š¿"], ["ন্ত", "š—"], ["স্ত্র", "¯¿"], ["ত্র", "Î"], ["ন্থ", "š’"], ["ন্দ", "›`"], ["ন্দ্ব", "›Ø"], ["ন্ধ", "Ü"], ["ন্ন", "bœ"], ["ন্ব", "š^"], ["ন্ম", "b¥"], ["প্ট", "Þ"], ["প্ত", "ß"], ["প্ন", "cœ"], ["প্প", "à"], ["প্ল", "c­"], ["প্স", "á"], ["ফ্ল", "d¬"], ["ব্জ", "â"], ["ব্দ", "ã"], ["ব্ধ", "ä"], ["ব্ব", "eŸ"], ["ব্ল", "e­"], ["ভ্র", "å"], ["ম্ন", "gœ"], ["ম্প", "¤ú"], ["ম্ফ", "ç"], ["ম্ব", "¤^"], ["ম্ভ", "¤¢"], ["ম্ভ্র", "¤£"], ["ম্ম", "¤§"], ["ম্ল", "¤­"], ["্র", "«"], ["রু", "i“"], ["রূ", "iƒ"], ["ল্ক", "é"], ["ল্গ", "ê"], ["ল্ট", "ë"], ["ল্ড", "ì"], ["ল্প", "í"], ["ল্ফ", "î"], ["ল্ব", "j¦"], ["ল্ম", "j¥"], ["ল্ল", "j­"], ["শু", "ï"], ["শ্চ", "ð"], ["শ্ন", "kœ"], ["শ্ব", "k¦"], ["শ্ম", "k¥"], ["শ্ল", "k­"], ["ষ্ক", "®‹"], ["ষ্ক্র", "®Œ"], ["ষ্ট", "ó"], ["ষ্ঠ", "ô"], ["ষ্ণ", "ò"], ["ষ্প", "®ú"], ["ষ্ফ", "õ"], ["ষ্ম", "®§"], ["স্ক", "¯‹"], ["স্ট", "÷"], ["স্খ", "ö"], ["স্ত", "¯—"], ["স্তু", "¯‘"], ["স্থ", "¯’"], ["স্ন", "mœ"], ["স্প", "¯ú"], ["স্ফ", "ù"], ["স্ব", "¯^"], ["স্ম", "¯§"], ["স্ল", "¯­"], ["হু", "û"], ["হ্ণ", "nè"], ["হ্ব", "nŸ"], ["হ্ন", "ý"], ["হ্ম", "þ"], ["হ্ল", "n¬"], ["হৃ", "ü"], ["র্", "©"], ["্য", "¨"], ["্", "&"], ["আ", "Av"], ["অ", "A"], ["ই", "B"], ["ঈ", "C"], ["উ", "D"], ["ঊ", "E"], ["ঋ", "F"], ["এ", "G"], ["ঐ", "H"], ["ও", "I"], ["ঔ", "J"], ["ক", "K"], ["খ", "L"], ["গ", "M"], ["ঘ", "N"], ["ঙ", "O"], ["চ", "P"], ["ছ", "Q"], ["জ", "R"], ["ঝ", "S"], ["ঞ", "T"], ["ট", "U"], ["ঠ", "V"], ["ড", "W"], ["ঢ", "X"], ["ণ", "Y"], ["ত", "Z"], ["থ", "_"], ["দ", "`"], ["ধ", "a"], ["ন", "b"], ["প", "c"], ["ফ", "d"], ["ব", "e"], ["ভ", "f"], ["ম", "g"], ["য", "h"], ["র", "i"], ["ল", "j"], ["শ", "k"], ["ষ", "l"], ["স", "m"], ["হ", "n"], ["ড়", "o"], ["ঢ়", "p"], ["য়", "q"], ["ৎ", "r"], ["০", "0"], ["১", "1"], ["২", "2"], ["৩", "3"], ["৪", "4"], ["৫", "5"], ["৬", "6"], ["৭", "7"], ["৮", "8"], ["৯", "9"], ["া", "v"], ["ি", "w"], ["ী", "x"], ["ু", "y"], ["ূ", "~"], ["ৃ", "…"], ["ে", "‡"], ["ৈ", "‰"], ["ৗ", "Š"], ["ং", "s"], ["ঃ", "t"], ["ঁ", "u"]]};
function ntBg(s,i){if(i<0)i=s.length+i;return (i>=0&&i<s.length)?s.charAt(i):'';}
function ntBHal(c){return c==='্';}
function ntBPre(c){return c==='ি'||c==='ৈ'||c==='ে';}
function ntBPost(c){return c==='া'||c==='ো'||c==='ৌ'||c==='ৗ'||c==='ু'||c==='ূ'||c==='ী'||c==='ৃ';}
function ntBKar(c){return ntBPre(c)||ntBPost(c);}
function ntBBanj(c){return c!==''&&'কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়ৎংঃঁ'.indexOf(c)>=0;}
function ntBNukta(c){return c==='ঁ';}
function ntBMapList(s,list,literal){
for(var i=0;i<list.length;i++){
var k=list[i][0],v=list[i][1];
if(literal){s=s.split(k).join(v);}
else{s=s.replace(new RegExp(k,'g'),function(){return v;});}
}
return s;
}
function ntBReorder(str){
var i=0;
while(i<str.length){
// reph: RA + HALANT must move in front of the consonant (and conjunct) it belongs to
if(i<str.length-1&&ntBg(str,i)==='র'&&ntBHal(ntBg(str,i+1))&&!ntBHal(ntBg(str,i-1))&&ntBg(str,i+2)!=='‌'){
var j=1;
while(true){
if(i-j<0)break;
if(ntBBanj(ntBg(str,i-j))&&ntBHal(ntBg(str,i-j-1)))j+=2;
else if(j===1&&ntBKar(ntBg(str,i-j)))j+=1;
else break;
}
str=str.substring(0,i-j)+ntBg(str,i)+ntBg(str,i+1)+str.substring(i-j,i)+str.substring(i+2);
i+=1;continue;
}
// KAR + HALANT + consonant -> HALANT + consonant + KAR
if(i>0&&ntBHal(ntBg(str,i))&&(ntBKar(ntBg(str,i-1))||ntBNukta(ntBg(str,i-1)))&&i<str.length-1){
str=str.substring(0,i-1)+ntBg(str,i)+ntBg(str,i+1)+ntBg(str,i-1)+str.substring(i+2);
}
// pre-base vowel signs (i-kar, e-kar, oi-kar) are typed before the consonant in Bijoy
if(i<str.length-1&&ntBPre(ntBg(str,i))&&!/\s/.test(ntBg(str,i+1))){
var t=str.substring(0,i),k=1;
while((i+k)<str.length-1&&ntBBanj(ntBg(str,i+k))){
if(ntBHal(ntBg(str,i+k+1)))k+=2;else break;
}
t+=str.substring(i+1,i+k+1);
var l=0,c=ntBg(str,i);
if(c==='ে'&&ntBg(str,i+k+1)==='া'){t+='ো';l=1;}
else if(c==='ে'&&ntBg(str,i+k+1)==='ৗ'){t+='ৌ';l=1;}
else t+=c;
t+=str.substring(i+k+l+1);
str=t;i+=k;
}
// chandrabindu goes after the vowel sign
if(i<str.length-1&&ntBNukta(ntBg(str,i))&&ntBPost(ntBg(str,i+1))){
str=str.substring(0,i)+ntBg(str,i+1)+ntBg(str,i)+str.substring(i+2);
}
i+=1;
}
return str;
}
function ntBijoyToUnicode(s){
if(!s)return s;
s=ntBMapList(s,_ntBj.pre,false);
s=ntBMapList(s,_ntBj.con,false);
s=ntBReorder(s);
s=ntBMapList(s,_ntBj.pro,true);
s=ntBMapList(s,_ntBj.post,false);
return s;
}
function ntBFixAscii(str){
var cY=0,i=0;
while(i<str.length){
if(ntBPre(ntBg(str,i))){
var j=1;
while(ntBBanj(ntBg(str,i-j))){
if(i-j<0)break;
if(i-j<=cY)break;
if(ntBHal(ntBg(str,i-j-1)))j+=2;else break;
}
str=str.substring(0,i-j)+ntBg(str,i)+str.substring(i-j,i)+str.substring(i+1);
cY=i+1;continue;
}
if(i<str.length-1&&ntBHal(ntBg(str,i))&&ntBg(str,i-1)==='র'&&!ntBHal(ntBg(str,i-2))){
var j2=1,aZ=0;
while(true){
if(ntBBanj(ntBg(str,i+j2))&&ntBHal(ntBg(str,i+j2+1)))j2+=2;
else if(ntBBanj(ntBg(str,i+j2))&&ntBPre(ntBg(str,i+j2+1))){aZ=1;break;}
else break;
}
str=str.substring(0,i-1)+str.substring(i+j2+1,i+j2+aZ+1)+str.substring(i+1,i+j2+1)+ntBg(str,i-1)+ntBg(str,i)+str.substring(i+j2+aZ+1);
i+=(j2+aZ+1);cY=i;continue;
}
i+=1;
}
return str;
}
function ntUnicodeToBijoy(s){
if(!s)return s;
s=s.replace(/ো/g,'ো').replace(/ৌ/g,'ৌ');
s=s.replace(/য়/g,'য়').replace(/ড়/g,'ড়').replace(/ঢ়/g,'ঢ়');
s=ntBFixAscii(s);
s=ntBMapList(s,_ntBj.u2b,true);
return s;
}
var _ntBjDir='b2u';
function ntBjMode(m){
_ntBjDir=m;
ntEl('bjB2U').className=m==='b2u'?'action-btn':'action-btn secondary';
ntEl('bjU2B').className=m==='u2b'?'action-btn':'action-btn secondary';
ntEl('bjInLabel').textContent=m==='b2u'?'Paste Bijoy (ANSI) text':'Paste Unicode Bangla text';
ntEl('bjOutLabel').textContent=m==='b2u'?'Unicode Bangla result':'Bijoy (ANSI) result';
ntEl('bjIn').placeholder=m==='b2u'?'Avwg evsjvq Mvb MvB...':'আমি বাংলায় গান গাই...';
ntEl('bjOut').style.fontFamily=m==='b2u'?'inherit':'monospace';
ntEl('bjHint').style.display=m==='u2b'?'block':'none';
ntBjRun();
}
function ntBjRun(){
var v=ntEl('bjIn').value;
ntEl('bjOut').value=_ntBjDir==='b2u'?ntBijoyToUnicode(v):ntUnicodeToBijoy(v);
}
function ntBjSwap(){
var o=ntEl('bjOut').value;
ntBjMode(_ntBjDir==='b2u'?'u2b':'b2u');
ntEl('bjIn').value=o;ntBjRun();
}
function ntBjClear(){ntEl('bjIn').value='';ntEl('bjOut').value='';}

// ===== TEXT COMPARE (DIFF) =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
