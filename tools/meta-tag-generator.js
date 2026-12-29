/* Tantool tool: metaTagGen (meta-tag-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.metaTagGen = { title: 'Meta Tag Generator', icon: '🏷️', content: '<div class="tool-area"><label>Page Title</label><input type="text" id="mtTitle" placeholder="My Awesome Page"></div><div class="tool-area"><label>Description</label><textarea id="mtDesc" placeholder="A short description of the page..." style="min-height:70px"></textarea></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem"><div class="tool-area"><label>Keywords</label><input type="text" id="mtKeywords" placeholder="keyword1, keyword2"></div><div class="tool-area"><label>Author</label><input type="text" id="mtAuthor" placeholder="Your Name"></div></div><div class="tool-area"><label>Canonical URL</label><input type="url" id="mtUrl" placeholder="https://example.com/page"></div><div class="tool-area"><label>OG Image URL</label><input type="url" id="mtImage" placeholder="https://example.com/image.jpg"></div><button class="action-btn" onclick="execMetaTagGen()">🏷️ Generate Meta Tags</button><div class="result-area" id="mtResult"></div>' };
function execMetaTagGen() {
var t=document.getElementById('mtTitle').value,d=document.getElementById('mtDesc').value,k=document.getElementById('mtKeywords').value,a=document.getElementById('mtAuthor').value,u=document.getElementById('mtUrl').value,img=document.getElementById('mtImage').value;
var out='<!-- Primary Meta Tags -->\n';
if(t)out+='<title>'+t+'</title>\n<meta name="title" content="'+t+'">\n';
if(d)out+='<meta name="description" content="'+d+'">\n';
if(k)out+='<meta name="keywords" content="'+k+'">\n';
if(a)out+='<meta name="author" content="'+a+'">\n';
out+='<meta name="robots" content="index, follow">\n';
if(t||d||u||img){out+='\n<!-- Open Graph / Facebook -->\n<meta property="og:type" content="website">\n';
if(u)out+='<meta property="og:url" content="'+u+'">\n';
if(t)out+='<meta property="og:title" content="'+t+'">\n';
if(d)out+='<meta property="og:description" content="'+d+'">\n';
if(img)out+='<meta property="og:image" content="'+img+'">\n';
out+='\n<!-- Twitter -->\n<meta property="twitter:card" content="summary_large_image">\n';
if(u)out+='<meta property="twitter:url" content="'+u+'">\n';
if(t)out+='<meta property="twitter:title" content="'+t+'">\n';
if(d)out+='<meta property="twitter:description" content="'+d+'">\n';
if(img)out+='<meta property="twitter:image" content="'+img+'">\n';}
displayTextResult('mtResult','Generated Meta Tags:',out);
showNotification('Generated!');
}
// ===== IMAGE HELPERS =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
