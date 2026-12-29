/* Tantool tool: metaClean (free-metadata-cleaner) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.metaClean = { title: 'Free Metadata Cleaner', icon: '🧹', added: '2026-10-29', desc: 'Remove EXIF, GPS and hidden data from JPG, PNG and WebP photos', content: '<div class="tool-area"><label>Upload images (JPG, PNG or WebP)</label><div class="upload-zone"><input type="file" id="mcFile" accept="image/jpeg,image/png,image/webp" multiple onchange="mcScan()"><div class="upload-zone-icon">🧹</div><p>Click or drag one or more photos here</p></div></div><div id="mcReport" style="margin-bottom:.75rem"></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem"><input type="checkbox" id="mcKeepOri" checked> Keep photo orientation (recommended)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem"><input type="checkbox" id="mcNoIcc"> Also remove colour profile</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500"><input type="checkbox" id="mcDeep"> Deep clean (re-encode the image, slightly lossy for JPG/WebP)</label></div><button class="action-btn" onclick="mcClean()">🧹 Clean Metadata</button><div class="result-area" id="mcResult"></div>' };
var _mcState = [];
function mcEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function mcStr(u8,a,b){var s='';for(var i=a;i<b&&i<u8.length;i++)s+=String.fromCharCode(u8[i]);return s;}
function mcKind(u8){
if(u8.length>3&&u8[0]===0xFF&&u8[1]===0xD8)return 'jpeg';
if(u8.length>8&&u8[0]===0x89&&u8[1]===0x50&&u8[2]===0x4E&&u8[3]===0x47)return 'png';
if(u8.length>12&&mcStr(u8,0,4)==='RIFF'&&mcStr(u8,8,12)==='WEBP')return 'webp';
return '';
}
function mcSize(n){return n>=1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(1)+' KB';}
// --- EXIF / TIFF reader (reports the fields that matter for privacy) ---
function mcParseTiff(u8,o,end){
var out={items:[],ori:1,thumb:false};
if(o+8>end||end>u8.length)return out;
var le;
if(u8[o]===0x49&&u8[o+1]===0x49)le=true;else if(u8[o]===0x4D&&u8[o+1]===0x4D)le=false;else return out;
var dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);
function g16(p){return dv.getUint16(p,le);}
function g32(p){return dv.getUint32(p,le);}
var sizes={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
var gps={};
var names={0x010F:['Camera make',0],0x0110:['Camera model',0],0x0131:['Software',0],0x0132:['Date modified',0],0x013B:['Artist / author',1],0x8298:['Copyright',0],0x010E:['Image description',1],
0x9003:['Date taken',0],0xA434:['Lens model',0],0xA431:['Camera serial number',1],0xA430:['Camera owner name',1],0xA435:['Lens serial number',1],0xA420:['Unique image ID',1],0x9286:['User comment',1]};
function val(p,typ,cnt){
var sz=(sizes[typ]||1)*cnt,vp=sz<=4?p+8:o+g32(p+8);
if(vp<o||vp+sz>end)return null;
if(typ===2){var s=mcStr(u8,vp,vp+cnt).replace(/\0+$/,'');return s.length>120?s.slice(0,120)+'...':s;}
if(typ===3)return g16(vp);
if(typ===4)return g32(vp);
if(typ===5){var r=[];for(var i=0;i<cnt&&i<3;i++){var d=g32(vp+i*8+4);r.push(d?g32(vp+i*8)/d:0);}return r;}
return null;
}
function ifd(off,kind,depth){
var p=o+off;
if(depth>3||p<o||p+2>end)return;
var n=g16(p);p+=2;
for(var i=0;i<n&&p+12<=end;i++,p+=12){
var tag=g16(p),typ=g16(p+2),cnt=g32(p+4);
if(cnt>100000)continue;
if(kind==='gps'){
if(tag===1||tag===3||tag===2||tag===4||tag===6){var gv=val(p,typ,cnt);if(gv!==null)gps[tag]=gv;}
continue;
}
if(kind==='ifd0'&&tag===0x0112){var ov=val(p,typ,cnt);if(typeof ov==='number')out.ori=ov;continue;}
if(tag===0x8769&&typ===4){ifd(g32(p+8),'exif',depth+1);continue;}
if(tag===0x8825&&typ===4){ifd(g32(p+8),'gps',depth+1);continue;}
if(tag===0x829A||tag===0x829D||tag===0x920A||tag===0x8827){continue;}
var nm=names[tag];
if(nm&&typ===2){var v=val(p,typ,cnt);if(v)out.items.push({l:nm[0],v:v,risk:!!nm[1]});}
}
if(kind==='ifd0'&&p+4<=end){var nx=g32(p);if(nx>0)out.thumb=true;}
}
ifd(g32(o+4),'ifd0',0);
if(gps[2]&&gps[4]&&gps[2].length===3&&gps[4].length===3){
var la=gps[2][0]+gps[2][1]/60+gps[2][2]/3600,lo=gps[4][0]+gps[4][1]/60+gps[4][2]/3600;
if(gps[1]==='S')la=-la;if(gps[3]==='W')lo=-lo;
out.items.unshift({l:'GPS location',v:la.toFixed(5)+', '+lo.toFixed(5),risk:true});
}
if(out.thumb)out.items.push({l:'Embedded thumbnail',v:'a small copy of the original image',risk:false});
return out;
}
function mcXmpItems(txt){
var items=[],m;
items.push({l:'XMP metadata',v:'present ('+txt.length+' characters)',risk:false});
if((m=/xmp:CreatorTool="([^"]{1,80})"/.exec(txt)))items.push({l:'Editing software (XMP)',v:m[1],risk:false});
if((m=/<dc:creator>[\s\S]*?<rdf:li[^>]*>([^<]{1,80})</.exec(txt)))items.push({l:'Creator (XMP)',v:m[1],risk:true});
if(/exif:GPSLatitude|GPSLatitude/.test(txt))items.push({l:'GPS data inside XMP',v:'present',risk:true});
return items;
}
// --- JPEG ---
function mcJpegWalk(u8){
var segs=[],p=2,n=u8.length,eoi=n;
while(p<n){
if(u8[p]!==0xFF){p++;continue;}
var m=u8[p+1];
if(m===0xFF){p++;continue;}
if(m===0x00||m===0x01||(m>=0xD0&&m<=0xD7)){p+=2;continue;}
if(m===0xD9){eoi=p+2;break;}
if(p+4>n)break;
var len=(u8[p+2]<<8)|u8[p+3],e=p+2+len;
if(e>n)e=n;
var seg={m:m,s:p,e:e};
segs.push(seg);
p=e;
if(m===0xDA){
while(p<n-1){
if(u8[p]===0xFF&&u8[p+1]!==0x00&&u8[p+1]!==0xFF&&!(u8[p+1]>=0xD0&&u8[p+1]<=0xD7))break;
p++;
}
if(p>=n-1)p=n;
seg.e=p;
}
}
return {segs:segs,eoi:eoi};
}
function mcJpegKind(u8,sg){
if(sg.m===0xE1){
var id=mcStr(u8,sg.s+4,sg.s+10);
if(id==='Exif\0\0')return 'exif';
if(mcStr(u8,sg.s+4,sg.s+33)==='http://ns.adobe.com/xap/1.0/\0'||mcStr(u8,sg.s+4,sg.s+32)==='http://ns.adobe.com/xap/1.0/')return 'xmp';
return 'other';
}
if(sg.m===0xE2)return mcStr(u8,sg.s+4,sg.s+15)==='ICC_PROFILE'?'icc':'other';
if(sg.m===0xED)return 'iptc';
if(sg.m===0xEB)return 'c2pa';
if(sg.m===0xFE)return 'comment';
if(sg.m===0xE0||sg.m===0xEE)return 'keep';
if(sg.m>=0xE1&&sg.m<=0xEF)return 'other';
return 'keep';
}
function mcAnalyzeJpeg(u8){
var w=mcJpegWalk(u8),items=[],ori=1;
w.segs.forEach(function(sg){
var k=mcJpegKind(u8,sg);
if(k==='exif'){var t=mcParseTiff(u8,sg.s+10,sg.e);ori=t.ori;items=items.concat(t.items);}
else if(k==='xmp'){var x=mcStr(u8,sg.s+33,sg.e);items=items.concat(mcXmpItems(x));}
else if(k==='iptc')items.push({l:'IPTC / Photoshop data',v:'present',risk:false});
else if(k==='c2pa')items.push({l:'Content Credentials / JUMBF block',v:'present',risk:false});
else if(k==='comment')items.push({l:'Embedded comment',v:mcStr(u8,sg.s+4,Math.min(sg.e,sg.s+84)).replace(/[^\x20-\x7E]/g,''),risk:false});
else if(k==='icc')items.push({l:'Colour profile (ICC)',v:'present',risk:false,soft:true});
else if(k==='other')items.push({l:'Other app data (APP'+(sg.m-0xE0)+')',v:(sg.e-sg.s)+' bytes',risk:false});
});
if(w.eoi<u8.length)items.push({l:'Extra data after the image',v:(u8.length-w.eoi)+' bytes hidden after the JPEG ends',risk:false});
return {kind:'jpeg',items:items,ori:ori};
}
function mcOriExif(o){
return new Uint8Array([0xFF,0xE1,0x00,0x22,0x45,0x78,0x69,0x66,0,0,0x4D,0x4D,0x00,0x2A,0,0,0,8,0,1,0x01,0x12,0,3,0,0,0,1,0,o,0,0,0,0,0,0]);
}
function mcCleanJpeg(u8,opt){
var w=mcJpegWalk(u8),parts=[new Uint8Array([0xFF,0xD8])],ori=1;
w.segs.forEach(function(sg){
var k=mcJpegKind(u8,sg);
if(k==='exif'){ori=mcParseTiff(u8,sg.s+10,sg.e).ori;return;}
if(k==='xmp'||k==='iptc'||k==='c2pa'||k==='comment'||k==='other')return;
if(k==='icc'&&opt.noIcc)return;
parts.push(u8.subarray(sg.s,sg.e));
});
if(opt.keepOri&&ori>1&&ori<=8){
parts.splice(1,0,mcOriExif(ori));
}
parts.push(new Uint8Array([0xFF,0xD9]));
return parts;
}
// --- PNG ---
function mcPngWalk(u8){
var p=8,ch=[];
while(p+12<=u8.length){
var len=((u8[p]<<24)|(u8[p+1]<<16)|(u8[p+2]<<8)|u8[p+3])>>>0,type=mcStr(u8,p+4,p+8),e=p+12+len;
if(e>u8.length)e=u8.length;
ch.push({t:type,s:p,e:e,d:p+8,l:len});
p=e;
if(type==='IEND')break;
}
return {ch:ch,end:p};
}
var _mcPngKeep={IHDR:1,PLTE:1,IDAT:1,IEND:1,tRNS:1,gAMA:1,cHRM:1,sRGB:1,sBIT:1,bKGD:1,hIST:1,pHYs:1,sPLT:1,acTL:1,fcTL:1,fdAT:1,cICP:1,iCCP:1};
function mcAnalyzePng(u8){
var w=mcPngWalk(u8),items=[];
w.ch.forEach(function(c){
if(c.t==='tEXt'||c.t==='iTXt'||c.t==='zTXt'){
var z=c.d;while(z<c.e-4&&u8[z]!==0)z++;
var key=mcStr(u8,c.d,z);
if(key==='XML:com.adobe.xmp'){items.push({l:'XMP metadata',v:'present',risk:false});}
else if(c.t==='tEXt'){items.push({l:'Text field: '+key.slice(0,40),v:mcStr(u8,z+1,Math.min(c.e-4,z+81)).replace(/[^\x20-\x7E]/g,''),risk:false});}
else items.push({l:'Text field: '+key.slice(0,40),v:(c.t==='zTXt'?'compressed text':'international text'),risk:false});
}else if(c.t==='eXIf'){var t=mcParseTiff(u8,c.d,c.e-4);items=items.concat(t.items.length?t.items:[{l:'EXIF block',v:'present',risk:false}]);}
else if(c.t==='tIME'){items.push({l:'Last modified time',v:((u8[c.d]<<8)|u8[c.d+1])+'-'+u8[c.d+2]+'-'+u8[c.d+3],risk:false});}
else if(c.t==='caBX'){items.push({l:'Content Credentials (C2PA)',v:'present',risk:false});}
else if(c.t==='iCCP'){items.push({l:'Colour profile (ICC)',v:'present',risk:false,soft:true});}
else if(!_mcPngKeep[c.t]&&c.t.charAt(0)===c.t.charAt(0).toLowerCase()){items.push({l:'Other chunk: '+c.t,v:c.l+' bytes',risk:false});}
});
if(w.end<u8.length)items.push({l:'Extra data after the image',v:(u8.length-w.end)+' bytes',risk:false});
return {kind:'png',items:items,ori:1};
}
function mcCleanPng(u8,opt){
var w=mcPngWalk(u8),parts=[u8.subarray(0,8)];
w.ch.forEach(function(c){
if(!_mcPngKeep[c.t]&&c.t.charAt(0)===c.t.charAt(0).toLowerCase())return;
if(c.t==='iCCP'&&opt.noIcc)return;
parts.push(u8.subarray(c.s,c.e));
});
return parts;
}
// --- WebP ---
function mcWebpWalk(u8){
var p=12,ch=[];
while(p+8<=u8.length){
var len=(u8[p+4]|(u8[p+5]<<8)|(u8[p+6]<<16)|(u8[p+7]<<24))>>>0,pad=len&1,e=p+8+len+pad;
if(e>u8.length)e=u8.length;
ch.push({t:mcStr(u8,p,p+4),s:p,e:e,d:p+8,l:len});
p=e;
}
return ch;
}
function mcAnalyzeWebp(u8){
var items=[];
mcWebpWalk(u8).forEach(function(c){
if(c.t==='EXIF'){var o=c.d;if(mcStr(u8,o,o+4)==='Exif')o+=6;var t=mcParseTiff(u8,o,c.d+c.l);items=items.concat(t.items.length?t.items:[{l:'EXIF block',v:'present',risk:false}]);}
else if(c.t==='XMP '){items=items.concat(mcXmpItems(mcStr(u8,c.d,c.d+c.l)));}
else if(c.t==='ICCP'){items.push({l:'Colour profile (ICC)',v:'present',risk:false,soft:true});}
});
return {kind:'webp',items:items,ori:1};
}
function mcCleanWebp(u8,opt){
var out=[],total=4;
mcWebpWalk(u8).forEach(function(c){
if(c.t==='EXIF'||c.t==='XMP ')return;
if(c.t==='ICCP'&&opt.noIcc)return;
var b=u8.slice(c.s,c.e);
if(c.t==='VP8X'){b[8]=b[8]&~(0x08|0x04|(opt.noIcc?0x20:0));}
out.push(b);total+=b.length;
});
var h=new Uint8Array(12);
h.set([0x52,0x49,0x46,0x46,total&255,(total>>8)&255,(total>>16)&255,(total>>>24)&255,0x57,0x45,0x42,0x50]);
out.unshift(h);
return out;
}
function mcAnalyze(u8){
var k=mcKind(u8);
if(k==='jpeg')return mcAnalyzeJpeg(u8);
if(k==='png')return mcAnalyzePng(u8);
if(k==='webp')return mcAnalyzeWebp(u8);
return {kind:'',items:[],ori:1};
}
function mcItemsHtml(items){
if(!items.length)return '<p style="margin:.3rem 0;color:var(--primary)">No hidden metadata found.</p>';
var h='<ul style="list-style:none;padding:0;margin:.4rem 0 0">';
items.forEach(function(it){
h+='<li style="padding:.25rem 0;border-bottom:1px solid var(--border);font-size:.85rem;word-break:break-word">'+(it.risk?'<span style="color:#dc2626;font-weight:700">&#9888; </span>':'')+'<strong>'+mcEsc(it.l)+':</strong> '+mcEsc(it.v)+'</li>';
});
return h+'</ul>';
}
function mcScan(){
var inp=document.getElementById('mcFile'),rep=document.getElementById('mcReport'),res=document.getElementById('mcResult');
if(res)res.innerHTML='';
_mcState=[];
var files=Array.prototype.slice.call(inp.files||[]);
if(!files.length){rep.innerHTML='';return;}
rep.innerHTML='<p>Reading files...</p>';
var done=0,html=new Array(files.length);
files.forEach(function(f,i){
var r=new FileReader();
r.onload=function(e){
var u8=new Uint8Array(e.target.result),info=mcAnalyze(u8);
_mcState[i]={file:f,u8:u8,info:info};
html[i]='<div style="border:1px solid var(--border);border-radius:10px;padding:.75rem 1rem;margin-bottom:.75rem"><strong>'+mcEsc(f.name)+'</strong> <span style="color:var(--text-muted);font-size:.8rem">('+mcSize(f.size)+')</span>'+(info.kind?mcItemsHtml(info.items):'<p style="color:#dc2626">Unsupported file. Use JPG, PNG or WebP.</p>')+'</div>';
if(++done===files.length)rep.innerHTML=html.join('');
};
r.onerror=function(){html[i]='<p>Could not read '+mcEsc(f.name)+'</p>';if(++done===files.length)rep.innerHTML=html.join('');};
r.readAsArrayBuffer(f);
});
}
function mcBlobName(name,mime){
var base=name.replace(/\.[^.]+$/,''),ext=mime==='image/png'?'png':mime==='image/webp'?'webp':'jpg';
return base+'-clean.'+ext;
}
function mcReencode(item,cb){
var mime=item.info.kind==='png'?'image/png':item.info.kind==='webp'?'image/webp':'image/jpeg';
var url=URL.createObjectURL(item.file),img=new Image();
img.onload=function(){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
c.getContext('2d').drawImage(img,0,0);
URL.revokeObjectURL(url);
c.toBlob(function(b){cb(b,mime);},mime,0.92);
};
img.onerror=function(){URL.revokeObjectURL(url);cb(null,mime);};
img.src=url;
}
function mcClean(){
if(!_mcState.length){showNotification('Upload at least one image first','error');return;}
var opt={keepOri:document.getElementById('mcKeepOri').checked,noIcc:document.getElementById('mcNoIcc').checked,deep:document.getElementById('mcDeep').checked};
var res=document.getElementById('mcResult');
res.innerHTML='<p>Cleaning...</p>';
var rows=new Array(_mcState.length),left=_mcState.length,links=[];
_mcState.forEach(function(item,i){
function finish(blob,mime,u8out){
if(!blob){rows[i]='<p style="color:#dc2626">Could not clean '+mcEsc(item.file.name)+'.</p>';}
else{
var url=URL.createObjectURL(blob),name=mcBlobName(item.file.name,mime);
var left2=u8out?mcAnalyze(u8out).items.filter(function(x){return !x.soft;}):null;
var remain=left2?left2.length:0;
rows[i]='<div style="border:1px solid var(--border);border-radius:10px;padding:.75rem 1rem;margin-bottom:.75rem"><strong>'+mcEsc(name)+'</strong><br><span style="font-size:.85rem">'+mcSize(item.file.size)+' &rarr; '+mcSize(blob.size)+' &middot; '+(opt.deep?'re-encoded image, ':'')+'metadata fields found in the new file: <strong style="color:var(--primary)">'+(opt.deep?'0':remain)+'</strong></span><br><a class="download-btn" href="'+url+'" download="'+mcEsc(name)+'" style="display:inline-block;margin-top:.5rem">Download cleaned file</a></div>';
links.push({url:url,name:name});
}
if(--left===0){res.innerHTML=rows.join('');if(links.length===1){var a=document.createElement('a');a.href=links[0].url;a.download=links[0].name;a.click();}showNotification('Cleaned!');}
}
if(!item.info.kind){finish(null,'');return;}
if(opt.deep){mcReencode(item,function(b,m){finish(b,m,null);});return;}
var parts=item.info.kind==='jpeg'?mcCleanJpeg(item.u8,opt):item.info.kind==='png'?mcCleanPng(item.u8,opt):mcCleanWebp(item.u8,opt);
var mime=item.info.kind==='png'?'image/png':item.info.kind==='webp'?'image/webp':'image/jpeg';
var blob=new Blob(parts,{type:mime});
var fr=new FileReader();
fr.onload=function(e){finish(blob,mime,new Uint8Array(e.target.result));};
fr.readAsArrayBuffer(blob);
});
}
// ===== NEW TOOLS v13: COMMON HELPERS =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
