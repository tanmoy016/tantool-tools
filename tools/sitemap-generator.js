/* Tantool tool: sitemapGen (sitemap-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.sitemapGen = { title: 'Sitemap Generator', icon: '🗺️', content: '<div class="tool-area"><label>Website Base URL</label><input type="url" id="smBase" placeholder="https://example.com"></div><div class="tool-area"><label>URLs (one per line)</label><textarea id="smUrls" placeholder="https://example.com/&#10;https://example.com/about&#10;https://example.com/contact" style="min-height:120px;font-family:monospace;font-size:.88rem"></textarea></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem"><div class="tool-area"><label>Change Frequency</label><select id="smFreq"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></div><div class="tool-area"><label>Priority</label><select id="smPriority"><option value="1.0">1.0 – Homepage</option><option value="0.8" selected>0.8 – Important</option><option value="0.6">0.6 – Regular</option><option value="0.4">0.4 – Low</option></select></div></div><button class="action-btn" onclick="execSitemapGen()">🗺️ Generate Sitemap</button><div class="result-area" id="smResult"></div>' };
function execSitemapGen() {
var base=document.getElementById('smBase').value.replace(/\/+$/,''),urls=document.getElementById('smUrls').value.trim().split('\n').filter(function(u){return u.trim();}),freq=document.getElementById('smFreq').value,priority=document.getElementById('smPriority').value;
if(!urls.length){showNotification('Enter URLs','error');return;}
var today=new Date().toISOString().split('T')[0];
var xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
urls.forEach(function(url){url=url.trim();if(!url)return;if(url.indexOf('http')<0)url=(base||'https://example.com')+'/'+url.replace(/^\//,'');xml+='  <url>\n    <loc>'+url+'</loc>\n    <lastmod>'+today+'</lastmod>\n    <changefreq>'+freq+'</changefreq>\n    <priority>'+priority+'</priority>\n  </url>\n';});
xml+='</urlset>';
displayTextResult('smResult','sitemap.xml',xml);showNotification('Generated!');
}
// ===== ROBOTS.TXT GENERATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
