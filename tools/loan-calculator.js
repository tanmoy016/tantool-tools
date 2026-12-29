/* Tantool tool: loanCalc (loan-calculator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.loanCalc = { title: 'Loan Calculator', icon: '🏦', content: '<div class="tool-area"><label>Loan Amount ($)</label><input type="number" id="loanAmt" value="10000" min="0"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Annual Interest Rate (%)</label><input type="number" id="loanRate" value="5.5" step="0.1" min="0"></div><div class="tool-area"><label>Loan Term (Years)</label><input type="number" id="loanYears" value="5" min="1" max="50"></div></div><button class="action-btn" onclick="execLoanCalc()">🏦 Calculate Loan</button><div class="result-area" id="loanResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">Estimate only. It assumes a fixed rate and equal monthly payments, and does not include fees, insurance or taxes. Your lender&#39;s figures may differ. This is not financial advice.</p>' };
function execLoanCalc() {
var P=parseFloat(document.getElementById('loanAmt').value), r=parseFloat(document.getElementById('loanRate').value)/100/12, n=parseInt(document.getElementById('loanYears').value)*12;
if(!P||isNaN(r)||!n){showNotification('Enter values','error');return;}
var monthly = r===0 ? P/n : P*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
var total=monthly*n, interest=total-P;
document.getElementById('loanResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;text-align:center"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--primary)">$'+monthly.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Monthly Payment</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">$'+total.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Total Payment</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--danger)">$'+interest.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Total Interest</div></div></div>';
showNotification('Calculated!');
}
// ===== MORTGAGE CALCULATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
