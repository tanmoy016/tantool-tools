/* Tantool tool: bmiCalc (bmi-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.bmiCalc = { title: 'BMI Calculator', icon: '⚖️', content: '<div class="tool-area"><div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem"><div><label>Height (cm)</label><input id="bmiHeight" min="50" placeholder="170" type="number"/></div><div><label>Weight (kg)</label><input id="bmiWeight" min="1" placeholder="70" type="number"/></div><div><label>Age</label><input id="bmiAge" min="2" placeholder="25" type="number"/></div></div></div><button class="action-btn" onclick="execBMI()" style="margin-top:1rem">⚡ Calculate BMI</button><div class="result-area" id="bmiResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">BMI is a general screening number, not a diagnosis. It does not measure body fat, muscle or overall health. Talk to a doctor for medical advice.</p>' };
function execBMI() {
var h=parseFloat(document.getElementById('bmiHeight').value)/100, w=parseFloat(document.getElementById('bmiWeight').value), age=parseInt(document.getElementById('bmiAge').value);
if(!h||!w){showNotification('Enter height & weight','error');return;}
var bmi=w/(h*h); var cat,col;
if(bmi<18.5){cat='Underweight';col='#3b82f6';}
else if(bmi<25){cat='Normal weight';col='var(--success)';}
else if(bmi<30){cat='Overweight';col='#f59e0b';}
else{cat='Obese';col='var(--danger)';}
var pct=Math.min(100,Math.max(0,((bmi-10)/40)*100));
document.getElementById('bmiResult').innerHTML='<div style="text-align:center;padding:1rem;background:var(--surface);border-radius:12px;border:1px solid var(--border)"><div style="font-size:3rem;font-weight:900;color:'+col+'">'+bmi.toFixed(1)+'</div><div style="font-size:1rem;font-weight:700;color:'+col+'">'+cat+'</div><div style="margin:1rem 0;background:var(--border);border-radius:99px;height:10px"><div style="width:'+pct+'%;height:100%;border-radius:99px;background:'+col+'"></div></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.25rem;font-size:.7rem;color:var(--text-muted)"><div>&lt;18.5<br>Under</div><div>18.5–25<br>Normal</div><div>25–30<br>Over</div><div>&gt;30<br>Obese</div></div></div>';
if(age&&age<18){document.getElementById('bmiResult').insertAdjacentHTML('beforeend','<p style="font-size:.82rem;margin-top:.75rem;color:var(--text-muted)">Note: these categories are for adults. For children and teenagers, BMI is judged against age- and sex-based percentile charts, so please ask a doctor or school health service.</p>');}
showNotification('Calculated!');
}
// ===== CALORIE CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
