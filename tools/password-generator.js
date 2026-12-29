/* Tantool tool: password (password-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.password = { title: 'Password Generator', icon: '🔐', content: '<div class="tool-area"><label>Password Length: <strong id="lengthValue">16</strong></label><input type="range" class="slider" id="passLength" min="8" max="64" value="16" oninput="document.getElementById(\'lengthValue\').textContent=this.value"></div><div class="tool-area"><label>Options:</label><div class="checkbox-group"><label><input type="checkbox" id="useUpper" checked> Uppercase A-Z</label><label><input type="checkbox" id="useLower" checked> Lowercase a-z</label><label><input type="checkbox" id="useNumbers" checked> Numbers 0-9</label><label><input type="checkbox" id="useSymbols" checked> Symbols !@#$</label></div></div><button class="action-btn" onclick="executePassword()">⚡ Generate Password</button><div class="result-area" id="passResult"></div>' };
function generatePassword(length, useUpper, useLower, useNums, useSyms) {
  var sets = [];
  if (useUpper) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if (useLower) sets.push('abcdefghijklmnopqrstuvwxyz');
  if (useNums) sets.push('0123456789');
  if (useSyms) sets.push('!@#$%^&*()_+-=[]{}|;:,.<>?');
  if (!sets.length) sets.push('abcdefghijklmnopqrstuvwxyz');
  var all = sets.join('');
  // Cryptographically secure, unbiased random integer in [0, max)
  function rnd(max) {
    var cr = window.crypto || window.msCrypto;
    var buf = new Uint32Array(1), limit = Math.floor(4294967296 / max) * max;
    do { cr.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
  }
  var out = [];
  // guarantee at least one character from every selected group
  for (var s = 0; s < sets.length && out.length < length; s++) out.push(sets[s].charAt(rnd(sets[s].length)));
  while (out.length < length) out.push(all.charAt(rnd(all.length)));
  // Fisher-Yates shuffle so the guaranteed characters are not predictable positions
  for (var k = out.length - 1; k > 0; k--) { var r = rnd(k + 1), t = out[k]; out[k] = out[r]; out[r] = t; }
  return out.join('');
}
function checkPasswordStrength(pw) {
let s = 0;
if (pw.length >= 8) s++; if (pw.length >= 12) s++;
if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
if (/\d/.test(pw)) s++; if (/[^a-zA-Z\d]/.test(pw)) s++;
if (s <= 2) return { text: '⚠️ Weak Password', cls: 'strength-weak' };
if (s <= 4) return { text: '⚡ Medium Password', cls: 'strength-medium' };
return { text: '✅ Strong Password', cls: 'strength-strong' };
}
function executePassword() {
const length = parseInt(document.getElementById('passLength').value);
const pw = generatePassword(length, document.getElementById('useUpper').checked, document.getElementById('useLower').checked, document.getElementById('useNumbers').checked, document.getElementById('useSymbols').checked);
const strength = checkPasswordStrength(pw);
const id = _storeClip(pw);
const result = document.getElementById('passResult');
result.innerHTML = '<p style="font-weight:600;margin-bottom:0.5rem">Password:</p><p style="font-family:monospace;word-break:break-all;padding:0.75rem;background:var(--surface);border:1px solid var(--border);border-radius:8px;">' + pw.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</p><div class="password-strength ' + strength.cls + '">' + strength.text + '</div><button class="copy-btn" onclick="copyStored(\'' + id + '\')">📋 Copy</button>';
showNotification('Generated!');
}
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};

if (typeof ttEmbedTools === 'function') ttEmbedTools();
