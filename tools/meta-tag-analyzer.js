/* Tantool tool: metaAnalyze (meta-tag-analyzer) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.metaAnalyze = { title: 'Meta Tag Analyzer', icon: '📊', content: '<div class="tool-area"><p style="font-size:.88rem;color:var(--text-muted);margin-bottom:1rem">Enter your page\'s meta tag HTML or paste meta content directly to analyze it.</p><label>Paste Meta Tags HTML:</label><textarea id="maInput" placeholder=\'&lt;title&gt;My Page&lt;/title&gt;&#10;&lt;meta name="description" content="..."&gt;\' style="min-height:140px;font-family:monospace;font-size:.85rem"></textarea></div><button class="action-btn" onclick="execMetaAnalyze()">📊 Analyze Meta Tags</button><div class="result-area" id="maResult"></div>' };
function execMetaAnalyze() {
var input=document.getElementById('maInput').value.trim();
if(!input){showNotification('Paste HTML tags','error');return;}
function getContent(pattern){var m=input.match(pattern);return m?m[1]||m[2]||'':''}
var title=getContent(/<title[^>]*>([^<]+)<\/title>/i)||getContent(/content="([^"]+)"[^>]*name="title"/i);
var desc=getContent(/name="description"[^>]*content="([^"]+)"/i)||getContent(/content="([^"]+)"[^>]*name="description"/i);
var ogTitle=getContent(/property="og:title"[^>]*content="([^"]+)"/i)||getContent(/content="([^"]+)"[^>]*property="og:title"/i);
var ogDesc=getContent(/property="og:description"[^>]*content="([^"]+)"/i)||getContent(/content="([^"]+)"[^>]*property="og:description"/i);
var robots=getContent(/name="robots"[^>]*content="([^"]+)"/i);
var checks=[
{label:'Title tag',value:title,ok:title.length>=30&&title.length<=60,hint:'Ideal: 30–60 characters ('+title.length+')',score:title.length>=30&&title.length<=60},
{label:'Meta description',value:desc,ok:desc.length>=120&&desc.length<=160,hint:'Ideal: 120–160 characters ('+desc.length+')',score:desc.length>=120&&desc.length<=160},
{label:'OG Title',value:ogTitle,ok:!!ogTitle,hint:ogTitle?'Present':'Missing — add for social sharing',score:!!ogTitle},
{label:'OG Description',value:ogDesc,ok:!!ogDesc,hint:ogDesc?'Present':'Missing — add for social sharing',score:!!ogDesc},
{label:'Robots tag',value:robots||'Not found',ok:!!(robots&&!robots.includes('noindex')),hint:robots||'Not found — defaults to indexable',score:!!(robots&&!robots.includes('noindex'))}
];
var score=checks.filter(function(c){return c.score;}).length;
var html='<div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem"><div style="font-size:2.5rem;font-weight:900;color:var(--primary)">'+score+'/'+checks.length+'</div><div><p style="font-weight:700">SEO Score</p><p style="font-size:.82rem;color:var(--text-muted)">'+(score>=4?'Great!':score>=3?'Good, room to improve':'Needs improvement')+'</p></div></div>';
checks.forEach(function(c){html+='<div style="display:flex;gap:.5rem;padding:.5rem 0;border-bottom:1px solid var(--border)"><span style="font-size:1rem">'+(c.ok?'✅':'❌')+'</span><div style="flex:1"><p style="font-weight:700;font-size:.88rem">'+c.label+'</p><p style="font-size:.78rem;color:var(--text-muted)">'+c.hint+'</p></div></div>';});
document.getElementById('maResult').innerHTML=html;showNotification('Analyzed!');
}
// ===== SITEMAP GENERATOR =====

if (typeof ttEmbedTools === 'function') ttEmbedTools();
