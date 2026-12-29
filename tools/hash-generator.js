/* Tantool tool: hash (hash-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.hash = { title: 'Hash Generator', icon: '🔢', content: '<div class="tool-area"><label>Input Text:</label><textarea id="hashInput" placeholder="Enter text to hash"></textarea></div><button class="action-btn" onclick="executeHash(\'SHA-256\')">🔐 Generate SHA-256</button><button class="action-btn secondary" onclick="executeHash(\'SHA-1\')">Generate SHA-1</button><button class="action-btn secondary" onclick="executeHash(\'MD5\')">Generate MD5</button><div class="result-area" id="hashResult"></div>' };
async function generateHash(text, algorithm) {
if (algorithm === 'MD5') { return md5(text); }
const encoder = new TextEncoder();
const data = encoder.encode(text);
const hashBuffer = await crypto.subtle.digest(algorithm, data);
return Array.from(new Uint8Array(hashBuffer)).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
}
function md5(str){
  // UTF-8 encode
  var bytes=[];var s=unescape(encodeURIComponent(str));for(var i=0;i<s.length;i++)bytes.push(s.charCodeAt(i));
  var origLenBits=bytes.length*8;
  bytes.push(0x80);while(bytes.length%64!==56)bytes.push(0);
  for(var j=0;j<8;j++)bytes.push(j<4?((origLenBits>>>(8*j))&0xff):(j===4?(Math.floor(origLenBits/4294967296)&0xff):0));
  var K=[],S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  for(var k=0;k<64;k++)K[k]=Math.floor(Math.abs(Math.sin(k+1))*4294967296)>>>0;
  var a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  for(var off=0;off<bytes.length;off+=64){
    var M=[];for(var m=0;m<16;m++)M[m]=(bytes[off+m*4])|(bytes[off+m*4+1]<<8)|(bytes[off+m*4+2]<<16)|(bytes[off+m*4+3]<<24);
    var A=a0,B=b0,C=c0,D=d0;
    for(var r=0;r<64;r++){
      var F,g;
      if(r<16){F=(B&C)|(~B&D);g=r;}
      else if(r<32){F=(D&B)|(~D&C);g=(5*r+1)%16;}
      else if(r<48){F=B^C^D;g=(3*r+5)%16;}
      else{F=C^(B|~D);g=(7*r)%16;}
      F=(F+A+K[r]+M[g])>>>0;A=D;D=C;C=B;
      B=(B+((F<<S[r])|(F>>>(32-S[r]))))>>>0;
    }
    a0=(a0+A)>>>0;b0=(b0+B)>>>0;c0=(c0+C)>>>0;d0=(d0+D)>>>0;
  }
  var out='';[a0,b0,c0,d0].forEach(function(v){for(var i=0;i<4;i++)out+=('0'+((v>>>(8*i))&0xff).toString(16)).slice(-2);});
  return out;
}
async function executeHash(algorithm) {
const input = document.getElementById('hashInput').value;
if (!input) { showNotification('Enter text', 'error'); return; }
const hash = await generateHash(input, algorithm);
displayTextResult('hashResult', algorithm + ' Hash:', hash);
showNotification('Generated!');
}
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};

if (typeof ttEmbedTools === 'function') ttEmbedTools();
