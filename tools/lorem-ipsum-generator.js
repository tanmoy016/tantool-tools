/* Tantool tool: lorem (lorem-ipsum-generator) v20261229-1 - generated, do not hand-edit */
window.toolTemplates = window.toolTemplates || {};
window.toolTemplates.lorem = { title: 'Lorem Ipsum Generator', icon: '📄', content: '<div class="tool-area"><label>Number of Paragraphs:</label><input type="number" id="loremCount" value="3" min="1" max="20"></div><button class="action-btn" onclick="executeLoremIpsum()">✨ Generate Lorem Ipsum</button><div class="result-area" id="loremResult"></div>' };
function generateLoremIpsum(paragraphs) {
const lorem = [
"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
];
let result = [];
for (let i = 0; i < paragraphs; i++) {
let para = [];
for (let j = 0; j < Math.floor(Math.random() * 3) + 3; j++) { para.push(lorem[Math.floor(Math.random() * lorem.length)]); }
result.push(para.join(' '));
}
return result.join('\n');
}
function executeLoremIpsum() {
displayTextResult('loremResult', 'Text:', generateLoremIpsum(parseInt(document.getElementById('loremCount').value)));
showNotification('Generated!');
}

if (typeof ttEmbedTools === 'function') ttEmbedTools();
