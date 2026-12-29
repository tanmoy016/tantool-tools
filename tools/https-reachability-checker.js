/* Tantool tool: sslCheck (https-reachability-checker) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.sslCheck = { title: 'HTTPS Reachability Checker', icon: '🔒', content: '<div class="tool-area"><label>Domain Name</label><input type="text" id="sslDomain" placeholder="example.com"></div><button class="action-btn" onclick="execSSLCheck()">🔒 Check HTTPS</button><div class="result-area" id="sslResult"></div>' };
function execSSLCheck() {
var domain=document.getElementById('sslDomain').value.trim().replace(/^https?:\/\//,'').replace(/\/.*/,'');
if(!domain){showNotification('Enter a domain','error');return;}
var r=document.getElementById('sslResult');
r.innerHTML='<p style="color:var(--text-muted)">🔍 Checking SSL for <strong>'+domain+'</strong>...</p>';
// Use a CORS proxy approach + direct check
fetch('https://'+domain,{mode:'no-cors',cache:'no-store'}).then(function(){
// Domain responded - now try to get more info via SSLShopper link
r.innerHTML='<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><p style="color:var(--success);font-weight:700;font-size:1rem">✅ HTTPS is active for <strong>'+domain+'</strong></p><p style="margin-top:.75rem;font-size:.88rem;color:var(--text-muted)">The domain responded successfully over HTTPS.</p><p style="margin-top:.5rem;font-size:.85rem;color:var(--text-muted)">To view full SSL certificate details including expiry date and issuer, open <a href="https://'+domain+'" target="_blank" style="color:var(--primary)">https://'+domain+'</a> in your browser and click the 🔒 lock icon in the address bar → "Certificate".</p><p style="margin-top:.75rem;font-size:.82rem;color:var(--text-muted)">For detailed certificate analysis, use: <a href="https://www.sslshopper.com/ssl-checker.html#hostname='+domain+'" target="_blank" style="color:var(--primary)">SSLShopper</a> or <a href="https://www.ssllabs.com/ssltest/analyze.html?d='+domain+'" target="_blank" style="color:var(--primary)">SSL Labs</a></p></div>';
showNotification('Done!');
}).catch(function(){
// Try HTTP as fallback
fetch('http://'+domain,{mode:'no-cors',cache:'no-store'}).then(function(){
r.innerHTML='<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><p style="color:var(--warning);font-weight:700">⚠️ Domain reachable but HTTPS check inconclusive</p><p style="margin-top:.75rem;font-size:.85rem;color:var(--text-muted)"><strong>'+domain+'</strong> responded over HTTP. SSL status could not be verified from the browser.</p><p style="margin-top:.5rem;font-size:.82rem;color:var(--text-muted)">Check with external tools: <a href="https://www.sslshopper.com/ssl-checker.html#hostname='+domain+'" target="_blank" style="color:var(--primary)">SSLShopper</a> or <a href="https://www.ssllabs.com/ssltest/analyze.html?d='+domain+'" target="_blank" style="color:var(--primary)">SSL Labs</a></p></div>';
}).catch(function(){
r.innerHTML='<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><p style="color:var(--danger);font-weight:700">❌ Could not reach domain</p><p style="margin-top:.75rem;font-size:.85rem;color:var(--text-muted)"><strong>'+domain+'</strong> did not respond. The domain may be offline, incorrect, or blocking requests.</p><p style="margin-top:.5rem;font-size:.82rem;color:var(--text-muted)">Try checking with: <a href="https://www.sslshopper.com/ssl-checker.html#hostname='+domain+'" target="_blank" style="color:var(--primary)">SSLShopper</a></p></div>';
});
});
}
// ===== PASSWORD STRENGTH CHECKER =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
