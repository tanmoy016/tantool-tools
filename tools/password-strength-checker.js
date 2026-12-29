/* Tantool tool: passStrength (password-strength-checker) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.passStrength = { title: 'Password Strength Checker', icon: '🛡️', content: '<div class="tool-area"><label>Enter Password</label><div style="position:relative"><input type="text" id="psInput" placeholder="Type your password..." oninput="execPassStrength()" autocomplete="off" style="font-family:monospace"><button onclick="var i=document.getElementById(\'psInput\');i.type=i.type===\'password\'?\'text\':\'password\'" style="position:absolute;right:.75rem;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:1rem">👁️</button></div></div><div class="result-area" id="psResult"></div><div id="psStrengthBar" style="height:8px;border-radius:99px;margin-top:.5rem;background:var(--border);display:none"><div id="psBar" style="height:100%;border-radius:99px;transition:width .3s,background .3s;width:0%"></div></div>' };
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};
function execPassStrength() {
var pw=document.getElementById('psInput').value;
var r=document.getElementById('psResult'),bar=document.getElementById('psBar'),wrap=document.getElementById('psStrengthBar');
if(!pw){r.innerHTML='';wrap.style.display='none';return;}
var score=0,feedback=[];
if(pw.length>=8)score++;else feedback.push('Use at least 8 characters');
if(pw.length>=12)score++;else if(pw.length>=8)feedback.push('12+ chars is much stronger');
if(/[a-z]/.test(pw))score++;else feedback.push('Add lowercase letters');
if(/[A-Z]/.test(pw))score++;else feedback.push('Add uppercase letters');
if(/\d/.test(pw))score++;else feedback.push('Add numbers');
if(/[^a-zA-Z\d]/.test(pw))score++;else feedback.push('Add symbols (!@#$%...)');
var labels=['Very Weak','Weak','Fair','Good','Strong','Very Strong'],colors=['#ef4444','#f97316','#eab308','#84cc16','#22c55e','#00b341'];
var lbl=labels[Math.min(score,5)],col=colors[Math.min(score,5)];
wrap.style.display='block';bar.style.width=Math.round((score/6)*100)+'%';bar.style.background=col;
var entropy=Math.round(pw.length*Math.log2(Math.max(1,(/[a-z]/.test(pw)?26:0)+(/[A-Z]/.test(pw)?26:0)+(/\d/.test(pw)?10:0)+(/[^a-zA-Z\d]/.test(pw)?32:0))));
r.innerHTML='<div style="background:var(--surface);border:2px solid '+col+';border-radius:10px;padding:1rem"><p style="font-size:1.1rem;font-weight:800;color:'+col+'">'+lbl+'</p><p style="font-size:.82rem;color:var(--text-muted);margin-top:.25rem">Entropy: ~'+entropy+' bits | Length: '+pw.length+'</p>'+(feedback.length?'<ul style="margin-top:.75rem;padding-left:1.2rem;font-size:.85rem;color:var(--text-muted)">'+feedback.map(function(f){return'<li>'+f+'</li>';}).join('')+'</ul>':'<p style="margin-top:.5rem;color:var(--success);font-size:.88rem">✅ Great password!</p>')+'</div>';
}
// ===== KEYWORD DENSITY =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
