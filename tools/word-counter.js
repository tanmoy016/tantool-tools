/* Tantool tool: wordcount (word-counter) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.wordcount = { title: 'Word Counter', icon: '📝', content: '<div class="tool-area"><label>Enter Text:</label><textarea id="wordCountInput" placeholder="Start typing or paste your text here..." oninput="executeWordCount()"></textarea></div><div class="result-area" id="wordCountResult"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:0.75rem"><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-words">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Words</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-chars">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Characters</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-sentences">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Sentences</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-paras">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Paragraphs</div></div></div></div>' };
function executeWordCount() {
const input = document.getElementById('wordCountInput').value;
document.getElementById('wc-words').textContent = input.trim() ? input.trim().split(/\s+/).length : 0;
document.getElementById('wc-chars').textContent = input.length;
document.getElementById('wc-sentences').textContent = input.split(/[.!?]+/).filter(s => s.trim()).length;
document.getElementById('wc-paras').textContent = input.split(/\n+/).filter(p => p.trim()).length || (input.trim() ? 1 : 0);
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
