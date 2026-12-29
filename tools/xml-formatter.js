/* Tantool tool: xmlFormat (xml-formatter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.xmlFormat = { title: 'XML Formatter', icon: '📄', content: '<div class="tool-area"><label>XML Input:</label><textarea id="xmlInput" placeholder="Paste your XML here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execXMLFormat()">✨ Format XML</button><button class="action-btn secondary" onclick="execXMLMinify()">📦 Minify XML</button><div class="result-area" id="xmlResult"></div>' };
function execXMLFormat() {
var input=document.getElementById('xmlInput').value.trim();
if(!input){showNotification('Enter XML','error');return;}
try{
var parser=new DOMParser(), doc=parser.parseFromString(input,'text/xml');
if(doc.querySelector('parsererror')){showNotification('Invalid XML','error');return;}
var result=formatXML(input,2);
displayTextResult('xmlResult','Formatted XML:',result);
showNotification('Formatted!');
}catch(e){showNotification('Error: '+e.message,'error');}
}
function execXMLMinify() {
var input=document.getElementById('xmlInput').value;
if(!input){showNotification('Enter XML','error');return;}
var min=input.replace(/>\s+</g,'><').replace(/\s+/g,' ').trim();
displayTextResult('xmlResult','Minified XML:',min);
showNotification('Minified!');
}
function formatXML(xml,indent) {
var pad=0, formatted='';
xml.split(/>\s*</).forEach(function(node){
if(node.match(/^\/\w/))pad-=indent;
formatted+=' '.repeat(pad)+'<'+node+'>\n';
if(!node.match(/^[?\/]/) && !node.match(/\/>$/) && !node.match(/<\/.*>/))pad+=indent;
});
return formatted.trim().replace(/^</,'').replace(/\n$/,'').replace(/\n<\//g,'\n<\/').replace(/ {0,}/,'');
}
// ===== CSV TO JSON =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
