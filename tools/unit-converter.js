/* Tantool tool: unitConv (unit-converter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.unitConv = { title: 'Unit Converter', icon: '📏', added: '2026-10-30', desc: 'Convert length, weight, area, temperature and volume, with katha, bigha and decimal', content: '<div class="tool-area"><label for="ucCat">Category</label><select id="ucCat" onchange="ntUcCat()"><option value="length" selected>Length / Distance</option><option value="weight">Weight / Mass</option><option value="area">Area (with land units)</option><option value="temp">Temperature</option><option value="volume">Volume / Capacity</option></select></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ucValue">Value</label><input type="number" id="ucValue" value="1" step="any" oninput="ntUcCalc()"></div><div class="tool-area"><label for="ucFrom">From</label><select id="ucFrom" onchange="ntUcCalc()"><option value="m" selected>Metre (m)</option><option value="km">Kilometre (km)</option><option value="cm">Centimetre (cm)</option><option value="mm">Millimetre (mm)</option><option value="in">Inch (in)</option><option value="ft">Foot (ft)</option><option value="yd">Yard / Goj (yd)</option><option value="mi">Mile (mi)</option><option value="nmi">Nautical mile</option><option value="hat">Hat / Cubit (18 in)</option></select></div><div class="tool-area"><label for="ucTo">To</label><select id="ucTo" onchange="ntUcCalc()"><option value="m">Metre (m)</option><option value="km">Kilometre (km)</option><option value="cm">Centimetre (cm)</option><option value="mm">Millimetre (mm)</option><option value="in">Inch (in)</option><option value="ft" selected>Foot (ft)</option><option value="yd">Yard / Goj (yd)</option><option value="mi">Mile (mi)</option><option value="nmi">Nautical mile</option><option value="hat">Hat / Cubit (18 in)</option></select></div></div><div id="ucKathaWrap" style="display:none"><div class="tool-area"><label for="ucKatha">Size of 1 katha in square feet (standard 720, change it if your area uses another size)</label><input type="number" id="ucKatha" value="720" min="1" step="any" oninput="ntUcCalc()"></div></div><button class="action-btn secondary" onclick="ntUcSwap()">🔁 Swap units</button><div class="result-area" id="ucResult"></div><div id="ucAll"></div>' };
function ntEl(id){return document.getElementById(id);}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntBig(text,sub){return '<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem .75rem"><div style="font-size:1.6rem;font-weight:800;color:var(--primary);line-height:1.3">'+text+'</div>'+(sub?'<div style="font-size:.85rem;color:var(--text-muted);margin-top:.35rem">'+sub+'</div>':'')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
var _ntU={"length": {"name": "Length / Distance", "def": ["m", "ft"], "u": {"m": ["Metre (m)", 1], "km": ["Kilometre (km)", 1000], "cm": ["Centimetre (cm)", 0.01], "mm": ["Millimetre (mm)", 0.001], "in": ["Inch (in)", 0.0254], "ft": ["Foot (ft)", 0.3048], "yd": ["Yard / Goj (yd)", 0.9144], "mi": ["Mile (mi)", 1609.344], "nmi": ["Nautical mile", 1852], "hat": ["Hat / Cubit (18 in)", 0.4572]}}, "weight": {"name": "Weight / Mass", "def": ["kg", "lb"], "u": {"kg": ["Kilogram (kg)", 1], "g": ["Gram (g)", 0.001], "mg": ["Milligram (mg)", 1e-06], "t": ["Tonne (metric ton)", 1000], "qt": ["Quintal (100 kg)", 100], "lb": ["Pound (lb)", 0.45359237], "oz": ["Ounce (oz)", 0.028349523125], "maund": ["Maund / Mon (40 seer)", 37.32417216], "seer": ["Seer / Ser (80 tola)", 0.9331043], "tola": ["Tola / Bhori", 0.0116638038], "chhatak": ["Chhatak (1/16 seer)", 0.05831902]}}, "area": {"name": "Area (with land units)", "def": ["katha", "sqft"], "u": {"sqft": ["Square foot (sq ft)", 0.09290304], "sqm": ["Square metre (sq m)", 1], "sqin": ["Square inch", 0.00064516], "sqyd": ["Square yard (sq yd)", 0.83612736], "sqkm": ["Square kilometre", 1000000], "ha": ["Hectare", 10000], "acre": ["Acre", 4046.8564224], "sqmi": ["Square mile", 2589988.110336], "katha": ["Katha (see size box)", 66.8901888], "bigha": ["Bigha (20 katha)", 1337.803776], "decimal": ["Decimal / Shotok (1/100 acre)", 40.468564224]}}, "temp": {"name": "Temperature", "def": ["c", "f"], "u": {"c": ["Celsius (°C)", 1], "f": ["Fahrenheit (°F)", 1], "k": ["Kelvin (K)", 1]}}, "volume": {"name": "Volume / Capacity", "def": ["l", "usgal"], "u": {"l": ["Litre (L)", 1], "ml": ["Millilitre (mL)", 0.001], "m3": ["Cubic metre (m³)", 1000], "cm3": ["Cubic centimetre (cm³)", 0.001], "usgal": ["US gallon", 3.785411784], "ukgal": ["UK gallon", 4.54609], "usfloz": ["US fluid ounce", 0.0295735295625], "ft3": ["Cubic foot (ft³)", 28.316846592]}}};
function ntUcKatha(){var k=parseFloat(ntEl('ucKatha')&&ntEl('ucKatha').value);return (k>0)?k:720;}
function ntUcFactor(cat,u){
if(cat==='area'){var sq=0.09290304;if(u==='katha')return ntUcKatha()*sq;if(u==='bigha')return 20*ntUcKatha()*sq;}
return _ntU[cat].u[u][1];
}
function ntUcConv(cat,v,from,to){
if(cat==='temp'){
var c=from==='c'?v:(from==='f'?(v-32)*5/9:v-273.15);
return to==='c'?c:(to==='f'?c*9/5+32:c+273.15);
}
return v*ntUcFactor(cat,from)/ntUcFactor(cat,to);
}
function ntUcFmt(x){
if(!isFinite(x))return '—';
if(x===0)return '0';
var a=Math.abs(x);
if(a>=1e15||a<1e-9)return x.toExponential(6);
return x.toLocaleString('en-US',{maximumSignificantDigits:10});
}
function ntUcFill(sel,cat,pick){
var h='',u=_ntU[cat].u;
for(var k in u){h+='<option value="'+k+'"'+(k===pick?' selected':'')+'>'+u[k][0]+'</option>';}
sel.innerHTML=h;
}
function ntUcCat(){
var cat=ntEl('ucCat').value;
ntUcFill(ntEl('ucFrom'),cat,_ntU[cat].def[0]);
ntUcFill(ntEl('ucTo'),cat,_ntU[cat].def[1]);
ntEl('ucKathaWrap').style.display=cat==='area'?'block':'none';
ntUcCalc();
}
function ntUcSwap(){
var a=ntEl('ucFrom'),b=ntEl('ucTo'),t=a.value;a.value=b.value;b.value=t;ntUcCalc();
}
function ntUcCalc(){
var out=ntEl('ucResult'),all=ntEl('ucAll');
var cat=ntEl('ucCat').value,raw=ntEl('ucValue').value;
var v=parseFloat(raw);
if(raw===''||isNaN(v)){out.innerHTML=ntMsg('Enter a value to convert.');all.innerHTML='';return;}
var f=ntEl('ucFrom').value,t=ntEl('ucTo').value,U=_ntU[cat].u;
var r=ntUcConv(cat,v,f,t);
out.innerHTML=ntBig(ntUcFmt(v)+' '+U[f][0].replace(/ \(.*$/,'')+' = '+ntUcFmt(r)+' '+U[t][0].replace(/ \(.*$/,''),'1 '+U[f][0].replace(/ \(.*$/,'')+' = '+ntUcFmt(ntUcConv(cat,1,f,t))+' '+U[t][0].replace(/ \(.*$/,''));
var cards=[];
for(var k in U){if(k===f)continue;cards.push(ntCard(U[k][0],ntUcFmt(ntUcConv(cat,v,f,k))));}
all.innerHTML='<p style="margin:1rem 0 0;font-size:.85rem;font-weight:600;color:var(--text)">'+ntUcFmt(v)+' '+U[f][0]+' in other units</p>'+ntGrid(cards);
}
// ===== CGPA / GPA CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
