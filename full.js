/* Tantool full tool bundle v20261229-1 - homepage/tool.html only, generated */
window.toolTemplates = {
qrcode: { title: 'QR Code Generator', icon: '📱', content: '<div class="tool-area"><label>Enter text or URL:</label><textarea id="qrInput" placeholder="https://example.com"></textarea></div><button class="action-btn" onclick="executeQRCode()">⚡ Generate QR Code</button><div class="result-area" id="qrResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A QR (Quick Response) code is a two-dimensional barcode that smartphones can scan to open a URL, read text, connect to Wi-Fi or save a contact. Our free generator creates a PNG image in seconds with no sign-up required.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Type or paste your URL, text, email, or phone number into the box. Click Generate QR Code. Right-click the image that appears to save it to your device.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Sharing a website link in print (flyers, posters). Adding a contactless menu link for a restaurant. Linking to an app download page. Directing customers to a payment page. Encoding Wi-Fi credentials so guests can connect without typing a password.</p></div>' },
password: { title: 'Password Generator', icon: '🔐', content: '<div class="tool-area"><label>Password Length: <strong id="lengthValue">16</strong></label><input type="range" class="slider" id="passLength" min="8" max="64" value="16" oninput="document.getElementById(\'lengthValue\').textContent=this.value"></div><div class="tool-area"><label>Options:</label><div class="checkbox-group"><label><input type="checkbox" id="useUpper" checked> Uppercase A-Z</label><label><input type="checkbox" id="useLower" checked> Lowercase a-z</label><label><input type="checkbox" id="useNumbers" checked> Numbers 0-9</label><label><input type="checkbox" id="useSymbols" checked> Symbols !@#$</label></div></div><button class="action-btn" onclick="executePassword()">⚡ Generate Password</button><div class="result-area" id="passResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A strong, unique password is the single most effective way to protect your online accounts. This generator creates cryptographically random passwords using any mix of uppercase, lowercase, numbers, and symbols. All generation happens in your browser — nothing is sent to any server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Use the slider to choose a length (8–64 characters). Check or uncheck the character types you want. Click Generate Password and copy the result straight into your password manager.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Creating a new account password for email, banking, or social media. Generating a master password for a password manager. Setting secure API keys or database passwords. Producing temporary passwords for shared accounts. Creating strong Wi-Fi passphrases.</p></div>' },
base64: { title: 'Base64 Encoder/Decoder', icon: '🔤', content: '<div class="tool-area"><label>Input Text:</label><textarea id="base64Input" placeholder="Enter text to encode/decode"></textarea></div><button class="action-btn" onclick="executeBase64Encode()">🔒 Encode to Base64</button><button class="action-btn secondary" onclick="executeBase64Decode()">🔓 Decode from Base64</button><div class="result-area" id="base64Result"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Base64 encodes binary data into safe ASCII text. It is used in web development to embed images in CSS, transmit data in JSON, and handle email attachments. Decoding reverses the process back to the original content.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">To encode: paste your text and click Encode to Base64. To decode: paste a Base64 string (long chain of letters, numbers, + / and =) and click Decode. Results appear instantly.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Embedding small images as data URIs in CSS. Encoding binary content for safe transmission in JSON or XML. Decoding API tokens to inspect raw content. Storing cryptographic keys as plain text in config files. Debugging web apps that use Base64 tokens.</p></div>' },
json: { title: 'JSON Formatter & Validator', icon: '📋', content: '<div class="tool-area"><label>JSON Input:</label><textarea id="jsonInput" placeholder=\'{"key": "value"}\'></textarea></div><button class="action-btn" onclick="executeJSONFormat()">✨ Format JSON</button><button class="action-btn secondary" onclick="executeJSONMinify()">📦 Minify JSON</button><div class="result-area" id="jsonResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">JSON (JavaScript Object Notation) is the most widely used format for web APIs and config files. Minified or poorly structured JSON is hard to read. Our formatter instantly beautifies messy JSON with proper indentation and validates it to catch syntax errors.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your raw JSON into the input. Click Format JSON to beautify it with clear indentation, or Minify JSON to compress it into one line. Validation happens automatically — errors are highlighted.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Debugging API responses from REST or GraphQL endpoints. Cleaning up minified production JSON logs. Validating config files before deploying. Formatting JSON payloads for documentation. Minifying JSON for smaller payload sizes in web apps.</p></div>' },
color: { title: 'Color Picker & Converter', icon: '🎨', content: '<div class="tool-area"><label>Pick a Color:</label><input type="color" id="colorPicker" value="#00b341" style="width:100%;height:70px;cursor:pointer;border-radius:10px;border:2px solid var(--border);"><div class="color-preview" id="colorPreview" style="background:#00b341"></div></div><button class="action-btn" onclick="executeColorConvert()">🎨 Get Color Codes</button><div class="result-area" id="colorResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Colors on the web exist in multiple formats: HEX (#00b341), RGB (red, green, blue 0–255), and HSL (hue, saturation, lightness). Designers and developers often need to switch between them when working across different tools.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the color swatch to open your browser&#39;s color picker. Choose any color. Click Get Color Codes to see the HEX, RGB, and HSL values all at once. Copy whichever format your project needs.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a brand color from HEX to RGB for a React component. Matching a designer&#39;s Figma color to CSS variables. Picking accessible color combinations by experimenting with HSL lightness. Checking exact HEX codes for color consistency across a design system.</p></div>' },
textcase: { title: 'Text Case Converter', icon: '🔡', content: '<div class="tool-area"><label>Enter Text:</label><textarea id="textCaseInput" placeholder="Enter your text here"></textarea></div><button class="action-btn" onclick="executeTextCase(\'upper\')">UPPERCASE</button><button class="action-btn secondary" onclick="executeTextCase(\'lower\')">lowercase</button><button class="action-btn secondary" onclick="executeTextCase(\'title\')">Title Case</button><button class="action-btn secondary" onclick="executeTextCase(\'sentence\')">Sentence case</button><div class="result-area" id="textCaseResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Text case conversion is a daily task in writing, programming, SEO, and data processing. Whether you need UPPERCASE, lowercase, Title Case, or Sentence case, this tool handles it instantly — no manual editing required.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your text into the input area. Choose your conversion: UPPERCASE, lowercase, Title Case, or Sentence case. The converted text appears immediately in the result box.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Fixing text accidentally typed with Caps Lock on. Converting blog titles to proper Title Case. Preparing lowercase usernames or email fields for databases. Formatting SQL keyword conventions. Processing CSV exports with inconsistent casing.</p></div>' },
wordcount: { title: 'Word Counter', icon: '📝', content: '<div class="tool-area"><label>Enter Text:</label><textarea id="wordCountInput" placeholder="Start typing or paste your text here..." oninput="executeWordCount()"></textarea></div><div class="result-area" id="wordCountResult"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:0.75rem"><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-words">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Words</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-chars">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Characters</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-sentences">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Sentences</div></div><div style="text-align:center;padding:1rem 0.5rem;background:var(--surface);border-radius:10px;border:1px solid var(--border)"><div style="font-size:1.8rem;font-weight:800;color:var(--primary)" id="wc-paras">0</div><div style="font-size:0.78rem;color:var(--text-muted)">Paragraphs</div></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Word count is essential for writers, students, and content creators who need to meet specific length requirements — whether it&#39;s a 500-word essay, a 1,500-word article, or an academic paper. This tool gives a real-time breakdown of words, characters, sentences, and paragraphs.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Start typing or paste your text into the area above. The counters update automatically with every keystroke — no button click needed. You will see words, characters, sentences, and paragraphs all at a glance.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Checking blog post length before publishing. Verifying a college essay stays within the word limit. Counting characters for Twitter/X (280 chars) or LinkedIn headlines. Estimating speech length (around 130 words per minute). Tracking novel chapter progress.</p></div>' },
url: { title: 'URL Encoder/Decoder', icon: '🔗', content: '<div class="tool-area"><label>Input URL:</label><textarea id="urlInput" placeholder="Enter URL to encode/decode"></textarea></div><button class="action-btn" onclick="executeURLEncode()">🔒 Encode URL</button><button class="action-btn secondary" onclick="executeURLDecode()">🔓 Decode URL</button><div class="result-area" id="urlResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">URL encoding (percent-encoding) replaces characters not allowed in URLs — spaces, ampersands, special symbols — with a % followed by their hex code. For example, a space becomes %20. This is essential for passing query parameters safely through web addresses.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">To encode: paste a URL or text with special characters and click Encode URL. Each unsafe character becomes its percent-encoded form. To decode: paste an already-encoded URL with %XX sequences and click Decode URL to restore it.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Encoding query string parameters before appending them to a URL. Decoding percent-encoded URLs from API requests or server logs. Fixing broken links that contain spaces or special characters. Encoding file paths before using them in REST API calls. Troubleshooting form submission issues with special characters.</p></div>' },
hash: { title: 'Hash Generator', icon: '🔢', content: '<div class="tool-area"><label>Input Text:</label><textarea id="hashInput" placeholder="Enter text to hash"></textarea></div><button class="action-btn" onclick="executeHash(\'SHA-256\')">🔐 Generate SHA-256</button><button class="action-btn secondary" onclick="executeHash(\'SHA-1\')">Generate SHA-1</button><button class="action-btn secondary" onclick="executeHash(\'MD5\')">Generate MD5</button><div class="result-area" id="hashResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A cryptographic hash function converts any input into a fixed-length fingerprint. The same input always produces the same hash, but a single character change produces a completely different result. Hashes are one-way — you cannot reverse them. SHA-256 is the industry standard; MD5 is used for file integrity checks.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your text and click Generate SHA-256 for a modern 256-bit hash, Generate SHA-1 for the older 160-bit version, or Generate MD5 for a 128-bit checksum. All results are shown in lowercase hex and can be copied.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Verifying a downloaded file&#39;s integrity by comparing its hash to the publisher&#39;s checksum. Hashing passwords before storing them in a database. Generating fingerprints for cache keys. Creating digital signatures. Checking whether two text strings are identical without direct comparison.</p></div>' },
lorem: { title: 'Lorem Ipsum Generator', icon: '📄', content: '<div class="tool-area"><label>Number of Paragraphs:</label><input type="number" id="loremCount" value="3" min="1" max="20"></div><button class="action-btn" onclick="executeLoremIpsum()">✨ Generate Lorem Ipsum</button><div class="result-area" id="loremResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Lorem Ipsum has been the standard placeholder text for designers and typographers since the 1500s. It mimics natural language with varying word and sentence lengths, making it ideal for filling layouts without distracting readers with real content.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter the number of paragraphs you need (1–20) and click Generate Lorem Ipsum. The placeholder text appears immediately and can be copied to your clipboard in one click.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Filling a webpage wireframe or Figma mockup with realistic-looking placeholder text. Testing how a font looks with a body of text before real copy is written. Populating a database with dummy data for development. Demonstrating UI components like blog cards or article previews. Creating sample documents for presentations.</p></div>' },
htmlentity: { title: 'HTML Entity Encoder/Decoder', icon: '💻', content: '<div class="tool-area"><label>Input Text:</label><textarea id="htmlEntityInput" placeholder="Enter HTML to encode/decode"></textarea></div><button class="action-btn" onclick="executeHTMLEncode()">🔒 Encode to Entities</button><button class="action-btn secondary" onclick="executeHTMLDecode()">🔓 Decode from Entities</button><div class="result-area" id="htmlEntityResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">HTML entities encode special characters — like &lt;, &gt;, &amp;, and &quot; — that have reserved meaning in HTML. Without encoding them, browsers interpret them as HTML syntax instead of displaying them literally. This tool handles encoding and decoding instantly.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">To encode: paste HTML or text and click Encode to Entities. Characters like &lt;, &gt;, and &amp; become their safe entity equivalents. To decode: paste entity-encoded HTML and click Decode from Entities to restore the originals.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Safely displaying code snippets on a web page without the browser interpreting the HTML tags. Encoding user content before inserting it into HTML to prevent XSS attacks. Converting HTML source code for embedding in a blog post. Decoding HTML from a CMS before processing. Preparing HTML fragments to store as text in a database.</p></div>' },
uuid: { title: 'UUID Generator', icon: '🆔', content: '<div class="tool-area"><label>Number of UUIDs:</label><input type="number" id="uuidCount" value="1" min="1" max="100"></div><button class="action-btn" onclick="executeUUID()">⚡ Generate UUIDs</button><div class="result-area" id="uuidResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A UUID (Universally Unique Identifier) is a 128-bit random identifier in the format xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx. The probability of generating two identical UUIDs is astronomically small. UUIDs are used in software development to identify database records, API resources, and session tokens without a central authority.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter the number of UUIDs you need (1–100) and click Generate UUIDs. Results appear one per line in standard lowercase format. Click Copy to copy all of them to your clipboard at once.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Generating primary keys for database records when you want to avoid sequential integer IDs. Creating unique session tokens for user authentication. Assigning stable identifiers to REST API resources. Generating unique file names to prevent naming collisions. Creating correlation IDs for distributed system request tracing.</p></div>' },
// ===== TEXT TOOLS =====
// ===== CALCULATOR TOOLS =====
basicCalc: { title: 'Basic Calculator', icon: '🔢', content: '<div class="tool-area" style="padding:0"><div id="calcDisplay" style="background:var(--surface2);border:2px solid var(--border);border-radius:10px;padding:1rem 1.25rem;font-size:1.8rem;font-weight:700;text-align:right;min-height:64px;word-break:break-all;letter-spacing:-0.02em;color:var(--text);margin-bottom:0.75rem;font-family:\'Poppins\',sans-serif">0</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.4rem"><button class="calc-btn calc-op" onclick="calcInput(\'C\')">C</button><button class="calc-btn calc-op" onclick="calcInput(\'+/-\')">+/-</button><button class="calc-btn calc-op" onclick="calcInput(\'%\')">%</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'/\')">÷</button><button class="calc-btn" onclick="calcInput(\'7\')">7</button><button class="calc-btn" onclick="calcInput(\'8\')">8</button><button class="calc-btn" onclick="calcInput(\'9\')">9</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'*\')">×</button><button class="calc-btn" onclick="calcInput(\'4\')">4</button><button class="calc-btn" onclick="calcInput(\'5\')">5</button><button class="calc-btn" onclick="calcInput(\'6\')">6</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'-\')">−</button><button class="calc-btn" onclick="calcInput(\'1\')">1</button><button class="calc-btn" onclick="calcInput(\'2\')">2</button><button class="calc-btn" onclick="calcInput(\'3\')">3</button><button class="calc-btn calc-op calc-eq" onclick="calcInput(\'+\')" style="grid-row:span 2">+</button><button class="calc-btn" onclick="calcInput(\'0\')" style="grid-column:span 2">0</button><button class="calc-btn" onclick="calcInput(\'.\')">.</button><button class="calc-btn calc-primary" onclick="calcInput(\'=\')">＝</button></div></div><style>.calc-btn{padding:.9rem;font-size:1.1rem;font-weight:700;border:2px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);cursor:pointer;transition:.15s;font-family:\'Poppins\',sans-serif;min-height:52px}.calc-btn:hover{background:var(--primary-light);border-color:var(--primary)}.calc-op{background:var(--surface2);color:var(--primary)}.calc-primary{background:var(--primary);color:#fff;border-color:var(--primary)}.calc-primary:hover{background:var(--primary-dark)}</style><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A clean, touch-friendly calculator for everyday arithmetic: addition, subtraction, multiplication, division, percentages, and sign inversion. Works entirely in your browser — no app download, no ads, no distractions.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the number buttons to build your expression. Use the operator buttons for arithmetic. Press % for percentage, +/- to toggle the sign, = for the result, and C to clear and start over.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Quickly checking a calculation while working on a project. Calculating tips, discounts, or tax amounts while shopping. Doing quick arithmetic during a meeting or phone call. Splitting bills when out with friends. Verifying spreadsheet math by computing values manually.</p></div>' },
sciCalc: { title: 'Scientific Calculator', icon: '🧮', content: '<div class="tool-area" style="padding:0"><div id="sciDisplay" style="background:var(--surface2);border:2px solid var(--border);border-radius:10px;padding:0.75rem 1rem;font-size:1.5rem;font-weight:700;text-align:right;min-height:56px;word-break:break-all;color:var(--text);margin-bottom:0.75rem;font-family:\'Poppins\',sans-serif">0</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.3rem"><button class="sci-btn" onclick="sciCalcFn(\'sin\')">sin</button><button class="sci-btn" onclick="sciCalcFn(\'cos\')">cos</button><button class="sci-btn" onclick="sciCalcFn(\'tan\')">tan</button><button class="sci-btn sci-op" onclick="sciInput(\'C\')">C</button><button class="sci-btn sci-op" onclick="sciInput(\'⌫\')">⌫</button><button class="sci-btn" onclick="sciCalcFn(\'log\')">log</button><button class="sci-btn" onclick="sciCalcFn(\'ln\')">ln</button><button class="sci-btn" onclick="sciCalcFn(\'sqrt\')">√</button><button class="sci-btn" onclick="sciInput(\'^\')">xʸ</button><button class="sci-btn sci-op" onclick="sciInput(\'(\')"> ( </button><button class="sci-btn" onclick="sciInput(\'π\')">π</button><button class="sci-btn" onclick="sciInput(\'e\')">e</button><button class="sci-btn" onclick="sciCalcFn(\'abs\')">|x|</button><button class="sci-btn" onclick="sciCalcFn(\'fact\')">n!</button><button class="sci-btn sci-op" onclick="sciInput(\')\')"> ) </button><button class="sci-btn" onclick="sciInput(\'7\')">7</button><button class="sci-btn" onclick="sciInput(\'8\')">8</button><button class="sci-btn" onclick="sciInput(\'9\')">9</button><button class="sci-btn sci-op" onclick="sciInput(\'/\')">÷</button><button class="sci-btn sci-op" onclick="sciInput(\'%\')">%</button><button class="sci-btn" onclick="sciInput(\'4\')">4</button><button class="sci-btn" onclick="sciInput(\'5\')">5</button><button class="sci-btn" onclick="sciInput(\'6\')">6</button><button class="sci-btn sci-op" onclick="sciInput(\'*\')">×</button><button class="sci-btn sci-op" onclick="sciInput(\'-\')">−</button><button class="sci-btn" onclick="sciInput(\'1\')">1</button><button class="sci-btn" onclick="sciInput(\'2\')">2</button><button class="sci-btn" onclick="sciInput(\'3\')">3</button><button class="sci-btn sci-op" onclick="sciInput(\'+\')">+</button><button class="sci-btn sci-primary" onclick="sciInput(\'=\')" style="grid-row:span 2">＝</button><button class="sci-btn" onclick="sciInput(\'0\')" style="grid-column:span 2">0</button><button class="sci-btn" onclick="sciInput(\'.\')">.</button><button class="sci-btn sci-op" onclick="sciInput(\'+/-\')">+/-</button></div></div><style>.sci-btn{padding:.6rem .25rem;font-size:.88rem;font-weight:700;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);cursor:pointer;transition:.15s;font-family:\'Poppins\',sans-serif;min-height:44px}.sci-btn:hover{background:var(--primary-light);border-color:var(--primary)}.sci-op{background:var(--surface2);color:var(--primary)}.sci-primary{background:var(--primary);color:#fff;border-color:var(--primary)}</style><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A full-featured scientific calculator for students, engineers, and mathematicians. It handles trigonometric functions (sin, cos, tan), logarithms (log, ln), exponents (x^y), square roots, factorials, absolute values, and constants pi and e — all in a clean browser-based interface.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Use the number pad for digits and operators for arithmetic. Click function buttons (sin, cos, tan, log, ln, sqrt) to apply them to the current value. Use ^ to raise to a power. Press ( and ) to group expressions. Press = to evaluate.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Solving trigonometry problems for physics or navigation. Computing logarithms for chemistry or pH calculations. Calculating compound exponents for finance or population models. Evaluating statistical formulas involving factorials. Verifying scientific calculations without opening specialized software.</p></div>' },
percentCalc: { title: 'Percentage Calculator', icon: '💯', content: '<div class="tool-area"><p style="font-weight:700;margin-bottom:1rem;color:var(--text)">What is X% of Y?</p><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0.5rem;align-items:center"><input type="number" id="pct1a" placeholder="X %" style="text-align:center"><span style="text-align:center;font-weight:700;color:var(--text-muted)">% of</span><input type="number" id="pct1b" placeholder="Y number" style="text-align:center"></div><button class="action-btn" style="margin-top:.5rem" onclick="execPct1()">Calculate →</button><div class="result-area" id="pct1Result"></div></div><div class="tool-area" style="margin-top:0"><p style="font-weight:700;margin-bottom:1rem;color:var(--text)">X is what % of Y?</p><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0.5rem;align-items:center"><input type="number" id="pct2a" placeholder="X" style="text-align:center"><span style="text-align:center;font-weight:700;color:var(--text-muted)">is % of</span><input type="number" id="pct2b" placeholder="Y" style="text-align:center"></div><button class="action-btn" style="margin-top:.5rem" onclick="execPct2()">Calculate →</button><div class="result-area" id="pct2Result"></div></div><div class="tool-area" style="margin-top:0"><p style="font-weight:700;margin-bottom:1rem;color:var(--text)">% change from X to Y?</p><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0.5rem;align-items:center"><input type="number" id="pct3a" placeholder="From" style="text-align:center"><span style="text-align:center;font-weight:700;color:var(--text-muted)">→</span><input type="number" id="pct3b" placeholder="To" style="text-align:center"></div><button class="action-btn" style="margin-top:.5rem" onclick="execPct3()">Calculate →</button><div class="result-area" id="pct3Result"></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Percentage calculations appear everywhere — discounts, tax rates, tips, grade scores, interest rates, and profit margins. This calculator handles three common types: finding a percentage of a number, calculating what percentage one number is of another, and computing the percentage change between two values.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose the type of calculation you need. For &#39;What is X% of Y?&#39;: enter the percentage and the number. For &#39;X is what % of Y?&#39;: enter both numbers. For &#39;% change from X to Y?&#39;: enter the starting and ending values. Click Calculate to see the result.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Calculating a 15% tip on a restaurant bill. Finding how much a 30% discount saves on a purchase. Calculating a student&#39;s grade as a percentage of total possible score. Working out the monthly revenue change compared to last month. Determining what percentage of a project budget has been spent.</p></div>' },
loanCalc: { title: 'Loan Calculator', icon: '🏦', content: '<div class="tool-area"><label>Loan Amount ($)</label><input type="number" id="loanAmt" value="10000" min="0"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Annual Interest Rate (%)</label><input type="number" id="loanRate" value="5.5" step="0.1" min="0"></div><div class="tool-area"><label>Loan Term (Years)</label><input type="number" id="loanYears" value="5" min="1" max="50"></div></div><button class="action-btn" onclick="execLoanCalc()">🏦 Calculate Loan</button><div class="result-area" id="loanResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">Estimate only. It assumes a fixed rate and equal monthly payments, and does not include fees, insurance or taxes. Your lender&#39;s figures may differ. This is not financial advice.</p><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A loan calculator computes your monthly payment (EMI) for any loan based on the principal amount, annual interest rate, and repayment term. Understanding your monthly payment before taking a loan helps you plan your budget, compare lenders, and avoid overcommitting.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter the loan amount, annual interest rate, and loan term in years. Click Calculate Loan. The result shows your monthly payment, total amount paid over the life of the loan, and total interest charged. Adjust the values to compare scenarios.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Calculating the monthly repayment on a car loan before visiting a dealership. Estimating payments for a personal loan or credit card balance transfer. Comparing the cost of a 3-year versus 5-year loan term for the same principal. Planning a business loan repayment schedule. Checking whether a proposed loan fits within your monthly income budget.</p></div>' },
mortgageCalc: { title: 'Mortgage Calculator', icon: '🏠', content: '<div class="tool-area"><label>Home Price ($)</label><input type="number" id="mortPrice" value="300000" min="0"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Down Payment ($)</label><input type="number" id="mortDown" value="60000" min="0"></div><div class="tool-area"><label>Loan Term (Years)</label><select id="mortYears"><option value="30">30 Years</option><option value="20">20 Years</option><option value="15">15 Years</option><option value="10">10 Years</option></select></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Interest Rate (%)</label><input type="number" id="mortRate" value="6.5" step="0.1" min="0"></div><div class="tool-area"><label>Property Tax/yr ($)</label><input type="number" id="mortTax" value="3000" min="0"></div></div><button class="action-btn" onclick="execMortgageCalc()">🏠 Calculate Mortgage</button><div class="result-area" id="mortResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">Estimate only. Real mortgage offers include fees, insurance and rate changes that are not modelled here. This is not financial advice.</p><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Buying a home is the largest financial decision most people ever make. This calculator estimates your monthly payment by factoring in home price, down payment, loan term, interest rate, and annual property tax — breaking it down into principal, interest, and tax components.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter the home price, down payment, loan term, annual interest rate, and estimated annual property tax. Click Calculate Mortgage. The result shows your total monthly payment broken down into principal and interest plus the monthly tax portion. Adjust the down payment or term to see how payments change.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Estimating how much house you can afford based on your income and savings. Comparing the monthly cost of a 15-year versus 30-year mortgage. Calculating how a larger down payment affects monthly payments. Planning a home purchase budget including mortgage and tax costs. Evaluating whether it is cheaper to buy or continue renting.</p></div>' },
// ===== UNIT CONVERSION TOOLS =====
// ===== WEB/DEV TOOLS =====
cssMinify: { title: 'CSS Minifier', icon: '🎨', content: '<div class="tool-area"><label>CSS Input:</label><textarea id="cssInput" placeholder="Paste your CSS code here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execCSSMinify()">⚡ Minify CSS</button><button class="action-btn secondary" onclick="execCSSBeautify()">✨ Beautify CSS</button><div class="result-area" id="cssResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">CSS minification removes all whitespace, comments, and unnecessary characters from a stylesheet without changing its functionality. A minified CSS file loads faster because it is smaller — saving bandwidth, reducing page load time, and improving Core Web Vitals scores.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your CSS code into the input area and click Minify. The minified version appears in the result area with all whitespace and comments stripped. Copy it and replace your original CSS file on your production server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Preparing a CSS stylesheet for production deployment to reduce page load time. Minifying a third-party CSS library before self-hosting it. Compressing a large theme stylesheet to improve site performance. Reducing CSS payload size to improve Google PageSpeed Insights scores. Minifying CSS before embedding it inline in an HTML email template.</p></div>' },
jsMinify: { title: 'JavaScript Minifier', icon: '⚙️', content: '<div class="tool-area"><label>JavaScript Input:</label><textarea id="jsMinInput" placeholder="Paste your JavaScript code here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execJSMinify()">⚡ Minify JS</button><div class="result-area" id="jsMinResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">JavaScript minification reduces file size by removing comments and unnecessary whitespace without changing what the code does. This tool does not rename variables or rewrite your code. Smaller JS files parse faster, reduce Time to Interactive, and improve Core Web Vitals scores.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your JavaScript source code into the input area. Click Minify. The compressed version appears in the result area. Copy it and use the minified file on your production website or application.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Preparing a custom JavaScript file for production deployment. Minifying a small utility script before embedding it in HTML. Reducing the script size of a Blogger theme&#39;s custom JavaScript. Compressing JavaScript before adding it to an HTML email. Verifying that a minified script is below a performance budget threshold.</p></div>' },
xmlFormat: { title: 'XML Formatter', icon: '📄', content: '<div class="tool-area"><label>XML Input:</label><textarea id="xmlInput" placeholder="Paste your XML here..." style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execXMLFormat()">✨ Format XML</button><button class="action-btn secondary" onclick="execXMLMinify()">📦 Minify XML</button><div class="result-area" id="xmlResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">XML is used for config files, data exchange APIs, RSS feeds, and sitemaps. Unformatted or minified XML is nearly impossible to read. Our formatter adds proper indentation, line breaks, and structure to make even deeply nested XML instantly readable.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your raw or minified XML into the input area and click Format XML. The tool adds proper indentation, line breaks between tags, and organizes nested elements clearly. The result can be copied to your clipboard.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Debugging an API response that returns XML by formatting it to inspect its structure. Reading a sitemap.xml or RSS feed file in minified format. Formatting a config file like pom.xml or AndroidManifest.xml for human review. Validating XML structure by inspecting formatted output for missing tags. Reformatting XML data from a legacy system before processing.</p></div>' },
csvToJson: { title: 'CSV to JSON Converter', icon: '🔄', content: '<div class="tool-area"><label>CSV Input:</label><textarea id="csvInput" placeholder="name,age,city&#10;Alice,30,NYC&#10;Bob,25,LA" style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><div class="tool-area"><label>Delimiter</label><select id="csvDelim"><option value=",">Comma (,)</option><option value=";">Semicolon (;)</option><option value="\t">Tab</option><option value="|">Pipe (|)</option></select></div><button class="action-btn" onclick="execCSVtoJSON()">🔄 Convert to JSON</button><div class="result-area" id="csvResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">CSV is the most common tabular data export format from spreadsheets and databases. JSON is the most common format for web APIs and JavaScript apps. Converting between the two is a frequent task when integrating systems, feeding data to front-end apps, or transforming exports for different tools.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your CSV content into the input area — the first row should contain column headers. Click Convert. Each CSV row becomes a JSON object with keys taken from the headers. The resulting JSON array can be copied or downloaded.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a spreadsheet export to JSON for a React or Vue front-end app. Transforming a product catalog CSV into a JSON array for a website. Converting a database export CSV to JSON for use in an API mock. Transforming survey results from a Google Forms CSV export. Converting a customer list CSV to JSON for import into a CRM or email platform.</p></div>' },
jsonToCsv: { title: 'JSON to CSV Converter', icon: '🔄', content: '<div class="tool-area"><label>JSON Input (array of objects):</label><textarea id="jtcInput" placeholder=\'[{"name":"Alice","age":30},{"name":"Bob","age":25}]\' style="min-height:140px;font-family:monospace;font-size:.88rem"></textarea></div><button class="action-btn" onclick="execJSONtoCSV()">🔄 Convert to CSV</button><div class="result-area" id="jtcResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">JSON to CSV transforms a JSON array of objects into a flat, spreadsheet-compatible CSV file. Useful when you receive JSON data from an API and want to analyze it in Excel or Google Sheets, or when sharing structured data with non-technical stakeholders in a familiar tabular format.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your JSON array (a list of objects like [{"name":"Alice","age":30},...]) into the input area. Click Convert. The tool extracts all unique keys as column headers and maps each object&#39;s values into rows. Download the resulting CSV file.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a JSON API response into a CSV to analyze in Excel or Google Sheets. Exporting structured data from a JavaScript app into a spreadsheet for a client report. Converting a JSON config file into a tabular format for editing by a non-developer. Transforming a JSON database backup into CSV for import into a different system. Converting JSON analytics data into a format suitable for a business intelligence tool.</p></div>' },
ipLookup: { title: 'IP Address Lookup', icon: '🌐', content: '<div class="tool-area"><label>IP Address (leave blank to use your IP)</label><input type="text" id="ipInput" placeholder="e.g. 8.8.8.8" style="font-family:monospace"></div><button class="action-btn" onclick="execIPLookup()">🌐 Lookup IP</button><div class="result-area" id="ipResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">An IP address lookup reveals the geographic location, ISP, organization, timezone, and other metadata associated with any IPv4 or IPv6 address. Useful for network security, fraud detection, content geo-targeting, and debugging.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Leave the field blank to look up your own current IP address, or type any IPv4 or IPv6 address. Click Lookup IP. Results show the country, city, region, ISP, organization, timezone, and latitude/longitude.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Identifying the geographic origin of a suspicious login attempt in your access logs. Checking your own public IP when setting up a VPN, firewall rule, or server whitelist. Verifying that a VPN is masking your true IP. Debugging content geo-restrictions by checking which country an IP appears to be from. Investigating the source of scraping or spam traffic in your server logs.</p></div>' },
uaParser: { title: 'User Agent Parser', icon: '🖥️', content: '<div class="tool-area"><label>User Agent String:</label><textarea id="uaInput" style="font-family:monospace;font-size:.85rem;min-height:80px"></textarea></div><button class="action-btn secondary" style="margin-bottom:.5rem" onclick="document.getElementById(\'uaInput\').value=navigator.userAgent">📋 Use My Browser</button><button class="action-btn" onclick="execUAParser()">🖥️ Parse User Agent</button><div class="result-area" id="uaResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A User Agent string is sent by every browser with each HTTP request, identifying the browser name and version, rendering engine, OS, and device type. Parsing user agent strings is essential for analytics, compatibility testing, and debugging browser-specific issues.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">The input field is pre-populated with your own browser&#39;s user agent string. Click Parse User Agent to see a full breakdown. To analyze a different user agent, clear the field and paste the UA string you want to examine.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Identifying the browser and OS of a user who reported a bug you cannot reproduce. Analyzing server access logs to understand which browsers visit your website. Testing how your web app behaves for a specific browser. Verifying that server-side device detection logic correctly identifies device types. Debugging a mobile website issue by checking whether a request was identified as mobile.</p></div>' },
metaTagGen: { title: 'Meta Tag Generator', icon: '🏷️', content: '<div class="tool-area"><label>Page Title</label><input type="text" id="mtTitle" placeholder="My Awesome Page"></div><div class="tool-area"><label>Description</label><textarea id="mtDesc" placeholder="A short description of the page..." style="min-height:70px"></textarea></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem"><div class="tool-area"><label>Keywords</label><input type="text" id="mtKeywords" placeholder="keyword1, keyword2"></div><div class="tool-area"><label>Author</label><input type="text" id="mtAuthor" placeholder="Your Name"></div></div><div class="tool-area"><label>Canonical URL</label><input type="url" id="mtUrl" placeholder="https://example.com/page"></div><div class="tool-area"><label>OG Image URL</label><input type="url" id="mtImage" placeholder="https://example.com/image.jpg"></div><button class="action-btn" onclick="execMetaTagGen()">🏷️ Generate Meta Tags</button><div class="result-area" id="mtResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Meta tags are HTML snippets in the head of a webpage that tell search engines and social media platforms about the page&#39;s title, description, and sharing image. Well-crafted meta tags improve SEO rankings, increase click-through rates from search results, and ensure your content looks great when shared on Facebook or Twitter.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Fill in the Page Title, Description, Keywords, Author, Canonical URL, and OG Image URL fields. Click Generate Meta Tags. The complete meta tag HTML appears in the result area, ready to copy and paste into the head section of your webpage.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Generating meta tags for a new blog post or landing page before publishing. Creating Open Graph tags to control how a page looks when shared on Facebook or LinkedIn. Generating Twitter Card tags to customize how a link appears in a tweet. Checking that all required meta tags are present before submitting a page for indexing. Generating meta tags for a client&#39;s website as part of an SEO audit deliverable.</p></div>' },
// ===== IMAGE TOOLS =====
imgCompress: { title: 'Image Compressor', icon: '🗜️', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="icFile" accept="image/*" onchange="loadImgPreview(\'icFile\',\'icPreview\')"><div class="upload-zone-icon">🖼️</div><p>Click or drag an image</p></div></div><img id="icPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Quality: <strong id="icQualVal">80</strong>%</label><input type="range" class="slider" id="icQual" min="10" max="99" value="80" oninput="document.getElementById(\'icQualVal\').textContent=this.value"></div><button class="action-btn" onclick="execImgCompress()">🗜️ Compress & Download</button><div class="result-area" id="icResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Large image files are one of the top causes of slow websites. A high-quality photo can be 5–10 MB, but the same image optimized for the web should be under 200 KB without any visible quality loss. Our compressor reduces file size by adjusting image quality — making your website faster and better ranked by Google.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your image by clicking the upload area or dragging the file in. Use the Quality slider to choose a compression level (80% is a good starting balance). Click Compress and Download. Check the before/after file sizes in the result.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Optimizing product photos before uploading to an e-commerce store. Compressing blog post hero images to improve page speed. Reducing profile or portfolio images before uploading to a website. Compressing images before attaching to emails. Optimizing screenshots and UI images for app store listings or documentation.</p></div>' },
imgResize: { title: 'Image Resizer', icon: '↔️', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="irFile" accept="image/*" onchange="loadImgPreview(\'irFile\',\'irPreview\')"><div class="upload-zone-icon">↔️</div><p>Click or drag an image</p></div></div><img id="irPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:.75rem;align-items:end"><div class="tool-area"><label>Width (px)</label><input type="number" id="irWidth" placeholder="800" min="1"></div><div style="padding-bottom:.5rem"><label><input type="checkbox" id="irLock" checked> 🔒</label></div><div class="tool-area"><label>Height (px)</label><input type="number" id="irHeight" placeholder="600" min="1"></div></div><button class="action-btn" onclick="execImgResize()">↔️ Resize & Download</button><div class="result-area" id="irResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Resizing an image changes its pixel dimensions while keeping the content. This is different from compression, which reduces file size while keeping dimensions. Resizing is needed when an image is too large for a specific use case — like a thumbnail, email header, or social media post — or when a platform has strict dimension requirements.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your image. The tool detects and displays the original dimensions. Enter your desired width or height in pixels. If the aspect ratio lock is enabled, the other dimension adjusts automatically to prevent distortion. Click Resize and Download.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Resizing a product photo to fit a specific image slot in an e-commerce template. Scaling down a photo to meet an upload size restriction on a government portal. Resizing a logo to exact pixel dimensions required by a social media platform. Creating thumbnail versions of large photos for a website gallery. Resizing screenshots to standard dimensions for documentation or a slideshow.</p></div>' },
imgConvert: { title: 'Image Converter', icon: '🔄', content: '<div class="tool-area"><label>Upload Image</label><div class="upload-zone"><input type="file" id="imgCvFile" accept="image/*" onchange="loadImgPreview(\'imgCvFile\',\'imgCvPreview\')"><div class="upload-zone-icon">🔄</div><p>Click or drag an image</p></div></div><img id="imgCvPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Convert To</label><select id="imgCvFormat"><option value="image/png">PNG</option><option value="image/jpeg">JPG/JPEG</option><option value="image/webp">WebP</option></select></div><button class="action-btn" onclick="execImgConvert()">🔄 Convert & Download</button><div class="result-area" id="imgCvResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Different image formats serve different purposes. JPG is best for photographs due to compact size. PNG is best for images with transparency or sharp edges like logos. WebP offers superior compression to both — making it the best choice for web images. This converter lets you switch between formats instantly in your browser.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your image by clicking the upload area or dragging it in. A preview appears. Select the target format — PNG, JPG, or WebP — from the dropdown. Click Convert and Download. The converted image downloads immediately.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a JPG photo to PNG when you need to overlay it on a transparent background. Converting a PNG screenshot to JPG to reduce file size before emailing. Converting images to WebP for use on a website to improve page load speed. Converting a logo from JPG to PNG to preserve transparency. Converting a WebP image to JPG for compatibility with older software.</p></div>' },
faviconGen: { title: 'FavIcon Generator', icon: '⭐', content: '<div class="tool-area"><label>Upload Image OR Enter Emoji</label><div class="upload-zone"><input type="file" id="favFile" accept="image/*" onchange="loadImgPreview(\'favFile\',\'favPreview\')"><div class="upload-zone-icon">⭐</div><p>Click or drag an image</p></div></div><div class="tool-area"><label>Or use an Emoji instead:</label><input type="text" id="favEmoji" placeholder="🛠️" style="font-size:1.5rem;text-align:center" maxlength="2"></div><img id="favPreview" style="display:none;max-width:100%;border-radius:8px;margin-bottom:.75rem"><div class="tool-area"><label>Sizes to Generate</label><div class="checkbox-group" id="favSizes"><label><input type="checkbox" checked value="16"> 16×16</label><label><input type="checkbox" checked value="32"> 32×32</label><label><input type="checkbox" checked value="48"> 48×48</label><label><input type="checkbox" checked value="64"> 64×64</label><label><input type="checkbox" checked value="128"> 128×128</label></div></div><button class="action-btn" onclick="execFavicon()">⭐ Generate Favicons</button><div class="result-area" id="favResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A favicon is the small icon in browser tabs, bookmarks, and app shortcuts — one of the first visual branding elements users notice. Our generator creates multiple favicon sizes (16x16, 32x32, 48x48, 64x64, 128x128) from any image or emoji, saving you from manually resizing in Photoshop or Illustrator.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload a square image (a logo works best) or type a single emoji into the emoji field. Select the sizes you want to generate. Click Generate Favicons. Each size downloads as a separate PNG. Upload them to your website&#39;s root directory and add the link rel=icon tags to your HTML.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Creating a branded favicon for a new website using a company logo. Generating a quick favicon from a single emoji for a personal website or side project. Producing multiple favicon sizes at once to cover all browser and device requirements. Creating a simple, recognizable icon for a web app that users will see in their bookmarks. Updating a favicon without needing design software.</p></div>' },
// ===== SECURITY TOOLS =====
sslCheck: { title: 'HTTPS Reachability Checker', icon: '🔒', content: '<div class="tool-area"><label>Domain Name</label><input type="text" id="sslDomain" placeholder="example.com"></div><button class="action-btn" onclick="execSSLCheck()">🔒 Check HTTPS</button><div class="result-area" id="sslResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">An SSL certificate enables HTTPS on a website — encrypting data between the visitor&#39;s browser and the server. This tool checks whether a domain responds correctly over HTTPS from your browser and points you to full certificate-detail tools for anything deeper.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter your domain name without http or https (for example: tantool.online). Click Check. The result tells you whether the site responds over HTTPS from your browser, and links you to SSLShopper or SSL Labs for the certificate&#39;s issuer, expiry date, and full validity report — browsers do not expose those details to JavaScript directly, so this tool cannot show them itself.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Quickly checking whether a site loads over HTTPS at all before sharing sensitive data with it. A fast first check before digging into a full certificate report on SSL Labs. Spotting a site that only serves plain HTTP. Confirming your own domain is reachable over HTTPS after setup. Getting a one-click link straight to a deeper certificate audit tool.</p></div>' },
passStrength: { title: 'Password Strength Checker', icon: '🛡️', content: '<div class="tool-area"><label>Enter Password</label><div style="position:relative"><input type="text" id="psInput" placeholder="Type your password..." oninput="execPassStrength()" autocomplete="off" style="font-family:monospace"><button onclick="var i=document.getElementById(\'psInput\');i.type=i.type===\'password\'?\'text\':\'password\'" style="position:absolute;right:.75rem;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:1rem">👁️</button></div></div><div class="result-area" id="psResult"></div><div id="psStrengthBar" style="height:8px;border-radius:99px;margin-top:.5rem;background:var(--border);display:none"><div id="psBar" style="height:100%;border-radius:99px;transition:width .3s,background .3s;width:0%"></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Password strength is determined by length, character variety, and unpredictability. Weak passwords can be cracked in seconds using brute force or dictionary attacks. Our checker evaluates your password against established security criteria and gives you a score, a classification, and specific tips to make it stronger. No password you enter is ever sent to any server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Type your password into the input field. The strength meter updates in real time as you type, showing a score and a color-coded bar. The toggle button lets you show or hide the characters.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Checking whether a password you created meets modern security standards. Testing a randomly generated password to verify it is classified as strong. Training users to understand what makes a password weak or strong. Evaluating a password policy by testing sample passwords. Verifying that a password meets a specific complexity requirement before setting it on a system.</p></div>' },
// ===== SEO/MARKETING TOOLS =====
keywordDensity: { title: 'Keyword Density Checker', icon: '🔍', content: '<div class="tool-area"><label>Paste Your Content:</label><textarea id="kdContent" placeholder="Paste article or webpage content here..." style="min-height:150px"></textarea></div><div class="tool-area"><label>Target Keyword (optional)</label><input type="text" id="kdKeyword" placeholder="e.g. digital marketing"></div><button class="action-btn" onclick="execKeywordDensity()">🔍 Analyze Density</button><div class="result-area" id="kdResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Keyword density is the percentage of times a specific keyword appears in content relative to the total word count. In SEO, analyzing keyword density helps ensure content is relevant and well-optimized for a target keyword while avoiding keyword stuffing, which search engines penalize. A density of 1–3% is generally considered optimal.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your article, blog post, or webpage content into the large text area. Optionally enter a specific target keyword in the second field to highlight it in the analysis. Click Analyze Density. The tool shows word count, top recurring words, their frequency, and density percentages.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Analyzing a blog post to check whether a target SEO keyword appears at a healthy frequency before publishing. Identifying prominent keywords in a competitor&#39;s article for competitive research. Checking whether content has been over-optimized by an outsourced writer. Finding opportunities to naturally increase an under-used keyword. Providing keyword density data as part of a content audit or SEO report.</p></div>' },
metaAnalyze: { title: 'Meta Tag Analyzer', icon: '📊', content: '<div class="tool-area"><p style="font-size:.88rem;color:var(--text-muted);margin-bottom:1rem">Enter your page\'s meta tag HTML or paste meta content directly to analyze it.</p><label>Paste Meta Tags HTML:</label><textarea id="maInput" placeholder=\'&lt;title&gt;My Page&lt;/title&gt;&#10;&lt;meta name="description" content="..."&gt;\' style="min-height:140px;font-family:monospace;font-size:.85rem"></textarea></div><button class="action-btn" onclick="execMetaAnalyze()">📊 Analyze Meta Tags</button><div class="result-area" id="maResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Meta tags — title, description, Open Graph, Twitter Card — directly control how your page appears in Google search results and when shared on social media. Our analyzer checks your meta tags against SEO best practices and gives you a clear pass/fail report with actionable recommendations.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your page&#39;s meta tag HTML into the input area above — just the meta tag lines from your head section. Click Analyze Meta Tags. The tool parses each tag, checks it against best practice requirements, and flags issues like titles that are too long, missing descriptions, or absent Open Graph tags.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Auditing a webpage&#39;s meta tags before submitting it for Google indexing. Checking that a blog post has a meta description under 160 characters. Verifying Open Graph and Twitter Card tags before sharing a URL on social media. Reviewing a client&#39;s website pages as part of an SEO audit. Comparing meta tags before and after optimization to verify improvements.</p></div>' },
sitemapGen: { title: 'Sitemap Generator', icon: '🗺️', content: '<div class="tool-area"><label>Website Base URL</label><input type="url" id="smBase" placeholder="https://example.com"></div><div class="tool-area"><label>URLs (one per line)</label><textarea id="smUrls" placeholder="https://example.com/&#10;https://example.com/about&#10;https://example.com/contact" style="min-height:120px;font-family:monospace;font-size:.88rem"></textarea></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem"><div class="tool-area"><label>Change Frequency</label><select id="smFreq"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></div><div class="tool-area"><label>Priority</label><select id="smPriority"><option value="1.0">1.0 – Homepage</option><option value="0.8" selected>0.8 – Important</option><option value="0.6">0.6 – Regular</option><option value="0.4">0.4 – Low</option></select></div></div><button class="action-btn" onclick="execSitemapGen()">🗺️ Generate Sitemap</button><div class="result-area" id="smResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">An XML sitemap lists all the important pages of your website, helping search engines like Google discover and index your content faster. Without a sitemap, deeply nested pages may never be found by crawlers. Our generator creates a standards-compliant XML sitemap ready to submit to Google Search Console.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Enter your website&#39;s base URL (e.g., https://www.tantool.online). Add all the URLs you want to include, one per line. Set the change frequency and priority for each page. Click Generate Sitemap. Copy the XML output and save it as sitemap.xml in your website&#39;s root directory.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Creating a sitemap for a new website before submitting it to Google Search Console. Generating a sitemap for a Blogger site that does not create one automatically. Updating a sitemap after adding new pages or blog posts. Creating a sitemap for a small static HTML website without a CMS. Providing a sitemap recommendation as part of an SEO audit for a client.</p></div>' },
// ===== FILE TOOLS =====
fileConvert: { title: 'File Converter', icon: '🔄', content: '<div class="tool-area"><label>Upload File (TXT, HTML, or Markdown)</label><div class="upload-zone"><input type="file" id="fcFile" accept=".txt,.html,.htm,.md,.markdown" onchange="loadTextFilePreview()"><div class="upload-zone-icon">📄</div><p>Click or drag a file</p></div></div><div id="fcPreviewArea" style="display:none"><div class="tool-area"><label>File Content Preview / Edit:</label><textarea id="fcContent" style="min-height:120px;font-family:monospace;font-size:.85rem"></textarea></div></div><div class="tool-area"><label>Convert To</label><select id="fcFormat"><option value="pdf">PDF</option><option value="txt">Plain Text (.txt)</option><option value="html">HTML (.html)</option></select></div><button class="action-btn" onclick="execFileConvert()">🔄 Convert & Download</button><div class="result-area" id="fcResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">The File Converter loads a plain-text, HTML or Markdown file as text and exports it as a PDF, a .txt file or a simple .html page. It does not render Markdown or HTML: PDF output is plain text, and the HTML output wraps your text in a basic page.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the upload area or drag in your file (TXT, HTML, or Markdown). A preview of the content appears in an editor where you can make last-minute changes. Select the output format from the dropdown. Click Convert and Download. The converted file downloads immediately.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Saving plain text notes as a PDF before sending them. Turning a text file into a basic HTML page. Exporting the text of an HTML or Markdown file as a PDF or .txt file. Quickly changing the format of a text file on a shared computer without installing software.</p></div>' },
compressPDF: { title: 'Compress PDF', icon: '🗜️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="cmpFile" accept=".pdf" onchange="handleUploadPDF(\'cmpFile\',\'cmpZone\',\'cmpName\')"><div class="upload-zone-icon">📄</div><p>Select PDF</p></div><div class="file-name" id="cmpName"></div></div><div class="tool-area"><label>Compression mode</label><select id="cmpQ"><option value="text" selected>Keep text &amp; links (small savings)</option><option value="screen">Smallest — pages become images (low quality)</option><option value="ebook">Balanced — pages become images (medium)</option><option value="printer">Higher quality — pages become images</option></select></div><button class="action-btn" onclick="runCompressPDF()">🗜️ Compress</button><div class="result-area" id="cmpResult" style="display:none"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Large PDF files are slow to upload and email. This tool offers two ways to make a PDF smaller. &quot;Keep text &amp; links&quot; does a light clean-up and usually saves little. The other modes turn every page into a compressed image, which can shrink scanned or photo-heavy PDFs a lot, but the text can then no longer be selected or searched. If a mode cannot make the file smaller, nothing is downloaded. Your PDF is never uploaded to any server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the upload box and choose your PDF. Pick a compression mode, then click Compress. If a smaller file could be made it downloads automatically, and the result shows the before and after sizes.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Reducing a PDF resume before emailing to a recruiter. Shrinking a scanned document to fit an email size limit. Compressing a product brochure before uploading to a website. Reducing storage used by a large PDF archive. Preparing a PDF for faster loading when embedded on a web page.</p></div>' },
mergePDF: { title: 'Merge PDF', icon: '🔀', content: '<div class="tool-area"><label>Select PDFs</label><div class="upload-zone"><input type="file" id="mergeFiles" accept=".pdf" multiple onchange="handleMultiUploadPDF(\'mergeFiles\',\'mergeZone\',\'mergeList\')"><div class="upload-zone-icon">📄</div><p>Select multiple PDFs</p></div><div id="mergeList"></div></div><button class="action-btn" onclick="runMergePDF()">🔀 Merge</button><div class="progress-wrap" id="mergeProgress"><div class="progress-bar-bg"><div class="progress-bar" id="mergeBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Merging PDFs combines several separate files into one document — from combining invoices into an expense report to assembling book chapters into one file. Pages are copied as they are, in order, and everything is processed locally in your browser. Very large sets are limited only by your device&#39;s memory.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the upload box and select two or more PDF files at once. They are joined in the order your browser lists them, so rename files 01, 02, 03… if the order matters. Click Merge and your browser downloads merged.pdf.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Combining invoices and receipts into a monthly expense report. Assembling thesis chapters written as separate files. Merging ID documents into one submission for a visa or loan application. Combining client contracts into one master document. Assembling a presentation&#39;s handout PDFs into a booklet.</p></div>' },
splitPDF: { title: 'Split PDF', icon: '✂️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="splitFile" accept=".pdf" onchange="handleUploadPDF(\'splitFile\',null,\'splitName\')"><div class="upload-zone-icon">✂️</div><p>Select PDF</p></div><div class="file-name" id="splitName"></div></div><div class="tool-area"><label>Page ranges (e.g. 1-3, 5)</label><input type="text" id="splitRange" placeholder="1-3, 5"></div><button class="action-btn" onclick="runSplitPDF()">✂️ Split</button><div class="progress-wrap" id="splitProgress"><div class="progress-bar-bg"><div class="progress-bar" id="splitBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">PDF splitting extracts specific pages or page ranges from a PDF and saves them as a separate file. Useful when you have a large document but only need to share one section — like one chapter from a book or one form from a package.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Specify the page range to extract (e.g., pages 3–7) or enter individual page numbers separated by commas. Click Split PDF. The extracted pages download as a new PDF file.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Extracting a single contract from a larger PDF package. Pulling key findings pages from a lengthy report as an executive summary. Separating individual invoices from a monthly statement. Extracting the signature page from a long legal document. Removing front and back matter before sharing the main content.</p></div>' },
rotatePDF: { title: 'Rotate PDF', icon: '🔄', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="rotFile" accept=".pdf" onchange="handleUploadPDF(\'rotFile\',null,\'rotName\')"><div class="upload-zone-icon">🔄</div><p>Select PDF</p></div><div class="file-name" id="rotName"></div></div><div class="tool-area"><label>Rotation</label><select id="rotDeg"><option value="90">90° Clockwise</option><option value="180">180°</option><option value="270">270°</option></select></div><button class="action-btn" onclick="runRotatePDF()">🔄 Rotate</button><div class="progress-wrap" id="rotProgress"><div class="progress-bar-bg"><div class="progress-bar" id="rotBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Rotate PDF turns every page of a document by the angle you choose: 90° clockwise, 180° or 270° (which is 90° counter-clockwise). It fixes scans that came out sideways or upside down.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF, choose the rotation and click Rotate. All pages are turned by that angle and the new file downloads. To turn only some pages, use Extract PDF Pages to separate them, rotate them, and then merge the files again.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Fixing scanned documents fed into the scanner sideways. Correcting the orientation of a PDF before printing. Rotating landscape pages in a portrait document for consistent reading direction. Preparing a PDF for a screen with a fixed orientation. Fixing mixed-orientation pages in a scanned manual.</p></div>' },
deletePages: { title: 'Delete Pages', icon: '🗑️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="delFile" accept=".pdf" onchange="handleUploadPDF(\'delFile\',null,\'delName\')"><div class="upload-zone-icon">🗑️</div><p>Select PDF</p></div><div class="file-name" id="delName"></div></div><div class="tool-area"><label>Pages to delete (e.g. 2, 4-6)</label><input type="text" id="delRange" placeholder="2, 4-6"></div><button class="action-btn" onclick="runDeletePagesPDF()">🗑️ Delete</button><div class="progress-wrap" id="delProgress"><div class="progress-bar-bg"><div class="progress-bar" id="delBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Sometimes a PDF contains pages you do not want to share — blank pages, internal notes, or confidential appendices. Delete PDF Pages lets you permanently remove specific pages from any PDF document in seconds, right in your browser.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Enter the page numbers to delete, separated by commas (e.g., 1, 3, 5) or as ranges (e.g., 1–3). Click Delete Pages. A new PDF with those pages removed downloads automatically.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Removing blank pages inserted by a scanner. Deleting internal pricing notes before sharing a contract with a client. Removing the table of contents before sharing individual chapters. Stripping confidential appendices from a report for external recipients. Cleaning up a PDF portfolio by removing draft pages.</p></div>' },
extractPages: { title: 'Extract Pages', icon: '📤', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="extFile" accept=".pdf" onchange="handleUploadPDF(\'extFile\',null,\'extName\')"><div class="upload-zone-icon">📤</div><p>Select PDF</p></div><div class="file-name" id="extName"></div></div><div class="tool-area"><label>Pages to extract (e.g. 1-3, 5)</label><input type="text" id="extRange" placeholder="1-3, 5"></div><button class="action-btn" onclick="runExtractPagesPDF()">📤 Extract</button><div class="progress-wrap" id="extProgress"><div class="progress-bar-bg"><div class="progress-bar" id="extBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">PDF page extraction lets you cherry-pick any non-consecutive pages — like pages 1, 5, and 12 — and combine them into a new standalone PDF. Unlike splitting (which divides a document sequentially), extraction lets you pick any pages in any order.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Enter the specific page numbers to extract, separated by commas (e.g., 2, 5, 8–10). Click Extract Pages. The selected pages download as a new PDF in the order you specified.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Extracting a form or appendix from a large legal document package. Pulling key findings pages for an executive summary. Extracting product spec sheets from a catalog. Selecting diagrams from an illustrated guide for a presentation. Extracting terms and conditions pages from a contract for separate review.</p></div>' },
organizePDF: { title: 'Organize PDF', icon: '📑', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="orgFile" accept=".pdf" onchange="loadOrgPagesPDF()"><div class="upload-zone-icon">📑</div><p>Select PDF</p></div></div><div id="orgPages" style="display:none"><div class="tool-area"><label>New order (e.g. 3, 1, 2)</label><input type="text" id="orgOrder" placeholder="3, 1, 2"></div><button class="action-btn" onclick="runOrganizePDF()">📑 Reorder</button></div><div class="progress-wrap" id="orgProgress"><div class="progress-bar-bg"><div class="progress-bar" id="orgBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">PDF page organization lets you change the order of pages in a document. If pages were scanned out of order or assembled from several sources, you type the sequence you want and get a new PDF with the pages rearranged.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Type the new page order as page numbers separated by commas — for example 3, 1, 2 puts page 3 first. Ranges such as 5-3 are allowed. Pages you leave out are not included in the new file, so list every page you want to keep. Click Reorder and the new PDF downloads.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Fixing a scanned document where pages were fed out of order. Moving a summary page to the front of a report. Putting an appendix before the conclusion. Dropping pages you no longer need by leaving them out of the order. Repeating a page (for example a cover sheet) by listing it twice.</p></div>' },
pdfReader: { title: 'PDF Reader', icon: '👁️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="readerFile" accept=".pdf" onchange="loadPDFReaderTool()"><div class="upload-zone-icon">👁️</div><p>Select PDF to preview</p></div></div><div id="readerControls" style="display:none;margin-bottom:0.75rem"><div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap"><button class="action-btn secondary" style="width:auto;padding:0.5rem 1rem" onclick="readerPagePDF(-1)">← Prev</button><span id="readerPageInfo" style="font-size:.88rem;color:var(--text-muted)">Page 1</span><button class="action-btn secondary" style="width:auto;padding:0.5rem 1rem" onclick="readerPagePDF(1)">Next →</button><select id="readerZoom" onchange="renderReaderPagePDF()" style="padding:0.4rem 0.75rem;border:2px solid var(--border);border-radius:8px;background:var(--surface2);color:var(--text);font-family:inherit"><option value="0.75">75%</option><option value="1" selected>100%</option><option value="1.5">150%</option><option value="2">200%</option></select></div></div><div style="overflow:auto;max-height:500px;border:1px solid var(--border);border-radius:8px;"><canvas id="pdfReaderCanvas" style="max-width:100%;display:block;"></canvas></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Our online PDF Reader lets you view and scroll through any PDF directly in your browser without needing Adobe Acrobat or any other software. Ideal for quick reads on devices where you do not have a PDF app, or to preview a file before downloading.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click or drag your PDF into the upload zone. The document renders page by page in the viewer. Use navigation buttons to move between pages and zoom in for comfortable reading. Nothing is uploaded or stored — all processing is local.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Previewing a PDF on a tablet or Chromebook without a native PDF viewer. Reading a downloaded PDF without opening a separate app. Viewing a PDF on a shared computer without installing software. Checking content before deciding to download permanently. Reviewing a document on mobile with an unstable internet connection.</p></div>' },
numberPages: { title: 'Number Pages', icon: '🔢', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="numFile" accept=".pdf" onchange="handleUploadPDF(\'numFile\',null,\'numName\')"><div class="upload-zone-icon">🔢</div><p>Select PDF</p></div><div class="file-name" id="numName"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Start Number</label><input type="number" id="numStart" value="1" min="1"></div><div class="tool-area"><label>Prefix (optional)</label><input type="text" id="numPrefix" placeholder="e.g. Page "></div></div><div class="tool-area"><label>Position</label><select id="numPos"><option value="bottom-center">Bottom Center</option><option value="bottom-right">Bottom Right</option><option value="bottom-left">Bottom Left</option><option value="top-center">Top Center</option><option value="top-right">Top Right</option></select></div><button class="action-btn" onclick="runNumberPagesPDF()">🔢 Add Page Numbers</button><div class="progress-wrap" id="numProgress"><div class="progress-bar-bg"><div class="progress-bar" id="numBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Adding page numbers to a PDF is a standard requirement for professional documents, academic submissions, and legal filings. This tool stamps customizable page numbers onto each page — at the position and with the prefix you choose — entirely in your browser.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Set the starting page number, an optional prefix (like &#39;Page &#39;), and the position (bottom center, bottom right, top center, etc.). Click Add Page Numbers. The numbered PDF downloads automatically.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Adding page numbers to a thesis before academic submission. Numbering pages in a legal brief for reference during proceedings. Adding page numbers to a business report or proposal. Numbering a product catalog before printing. Adding page numbers to a multi-chapter manual assembled from separate files.</p></div>' },
watermarkPDF: { title: 'Watermark PDF', icon: '💧', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="wmFile" accept=".pdf" onchange="handleUploadPDF(\'wmFile\',null,\'wmName\')"><div class="upload-zone-icon">💧</div><p>Select PDF</p></div><div class="file-name" id="wmName"></div></div><div class="tool-area"><label>Watermark Text</label><input type="text" id="wmText" value="CONFIDENTIAL" placeholder="e.g. CONFIDENTIAL"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Opacity: <strong id="wmOpVal">30</strong>%</label><input type="range" class="slider" id="wmOp" min="5" max="80" value="30" oninput="document.getElementById(\'wmOpVal\').textContent=this.value"></div><div class="tool-area"><label>Font Size: <strong id="wmSizeVal">48</strong>pt</label><input type="range" class="slider" id="wmSize" min="20" max="120" value="48" oninput="document.getElementById(\'wmSizeVal\').textContent=this.value"></div></div><button class="action-btn" onclick="runWatermarkPDF()">💧 Add Watermark</button><div class="progress-wrap" id="wmProgress"><div class="progress-bar-bg"><div class="progress-bar" id="wmBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A watermark is text printed across every page of a document, such as DRAFT, CONFIDENTIAL or your name. It clearly labels a file&#39;s status or owner. A watermark is only a visible marker: it does not technically stop anyone from copying the file.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Type the watermark text (e.g., CONFIDENTIAL or your company name). Adjust the opacity — lower values make it more subtle. Set the font size. Click Add Watermark. The watermarked PDF downloads automatically.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Marking a draft with &#39;DRAFT — NOT FOR DISTRIBUTION&#39; before internal review. Adding CONFIDENTIAL to sensitive reports or HR documents. Stamping SAMPLE on reference copies before the final version is signed. Branding PDFs with a company name to establish ownership. Adding DO NOT COPY to proprietary training materials.</p></div>' },
cropPDF: { title: 'Crop PDF', icon: '✂️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="cropFile" accept=".pdf" onchange="handleUploadPDF(\'cropFile\',null,\'cropFName\')"><div class="upload-zone-icon">✂️</div><p>Select PDF</p></div><div class="file-name" id="cropFName"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;"><div class="tool-area"><label>Top (pt)</label><input type="number" id="cropTop" value="0"></div><div class="tool-area"><label>Bottom (pt)</label><input type="number" id="cropBot" value="0"></div><div class="tool-area"><label>Left (pt)</label><input type="number" id="cropLeft" value="0"></div><div class="tool-area"><label>Right (pt)</label><input type="number" id="cropRight" value="0"></div></div><button class="action-btn" onclick="runCropPDF()">✂️ Crop</button><div class="progress-wrap" id="cropProgress"><div class="progress-bar-bg"><div class="progress-bar" id="cropBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">PDF cropping trims the visible page area to remove excessive margins or unwanted whitespace. Useful when a scanned document has thick borders, a PDF was generated with large printer margins, or you want to zoom in on a specific region for presentation. Note: cropping only adjusts the visible area, it does not permanently delete the cropped content.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Enter the number of points (pt) to trim from top, bottom, left, and right edges (1 pt = 1/72 inch; typical margins are 20–72 pt). Click Crop. Download and preview to ensure content was not accidentally cut.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Removing thick white margins from a scanned book for a cleaner digital look. Trimming a PDF slide deck with excessive padding around the content. Cropping a region of interest from a large architectural drawing. Removing printer crop marks and bleed areas from a typeset PDF. Standardizing page dimensions from multiple PDF sources before merging.</p></div>' },
redactPDF: { title: 'PDF Black-Out (Visual Only)', icon: '⬛', content: '<div style="background:#fdecea;border:1px solid #f5b8b1;border-radius:8px;padding:.75rem 1rem;font-size:.82rem;margin-bottom:1rem;color:#7a1a13;">⚠️ <strong>Important:</strong> This only draws a black box over the matched text — it does <strong>not</strong> delete the underlying text. Anyone can still select, copy, or extract the text underneath. Do not use this for genuinely sensitive documents (legal, medical, financial); use Adobe Acrobat&#39;s real redaction feature for that.</div><div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="redFile" accept=".pdf" onchange="handleUploadPDF(\'redFile\',null,\'redName\')"><div class="upload-zone-icon">⬛</div><p>Select PDF</p></div><div class="file-name" id="redName"></div></div><div class="tool-area"><label>Text to black out</label><textarea id="redText" placeholder="Text to black out"></textarea></div><button class="action-btn" onclick="runRedactPDF()">⬛ Black Out</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">This tool draws an opaque black rectangle over every matching word or phrase in your PDF, hiding it visually — similar to marking over a printed page with a black marker. It is meant for low-stakes use (hiding a name in a screenshot-like share, blocking out a visual distraction) — not for legal or compliance redaction, since the original text is still present in the file underneath the box.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Enter the text you want to black out in the field, one phrase per line. Click Black Out. The tool finds every instance and draws a black rectangle over it. Download and verify the result — remember the text is still recoverable by anyone who tries.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Blocking out a name in a document you are sharing casually. Hiding a distracting watermark or stray text visually before printing. Covering a section you want a reader to skip without deleting it from your own copy. This tool is not suitable for redacting information that must legally or genuinely remain confidential.</p></div>' },
pdfToWord: { title: 'PDF to Text (.txt)', icon: '📄', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="p2wFile" accept=".pdf" onchange="handleUploadPDF(\'p2wFile\',null,\'p2wName\')"><div class="upload-zone-icon">📄</div><p>Select PDF to extract text</p></div><div class="file-name" id="p2wName"></div></div><p style="font-size:.82rem;color:var(--text-muted);margin:.5rem 0 1rem">Extracts all text from the PDF and exports as a <strong>.txt</strong> file compatible with Word.</p><button class="action-btn" onclick="runPDFToTextTool(\'p2wFile\',\'word\')">📄 Convert to TXT</button><div class="progress-wrap" id="p2wProgress"><div class="progress-bar-bg"><div class="progress-bar" id="p2wBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">This tool extracts the text from your PDF page by page and saves it as a .txt file that opens in Word, Notepad or any text editor. Line breaks follow the lines of the original page. Fonts, images and page layout are not kept, and scanned PDFs (pictures of text) contain no text to extract.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF by clicking or dragging it into the area. Click Convert to TXT. The extracted text downloads as a .txt file. Open it in your preferred word processor. Best results come from PDFs with selectable text (not scanned image PDFs).</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Extracting a contract&#39;s text to create a revised version. Copying content from a PDF report into a Word document for annotation. Re-editing a document you only have in PDF with no original source file. Extracting text from a PDF resume to restructure it in a different template. Pulling quotes from a research paper into an essay.</p></div>' },
pdfToExcel: { title: 'PDF to CSV', icon: '📊', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="p2eFile" accept=".pdf" onchange="handleUploadPDF(\'p2eFile\',null,\'p2eName\')"><div class="upload-zone-icon">📊</div><p>Select PDF with table data</p></div><div class="file-name" id="p2eName"></div></div><p style="font-size:.82rem;color:var(--text-muted);margin:.5rem 0 1rem">Extracts text line by line and exports as a <strong>.csv</strong> file you can open in Excel.</p><button class="action-btn" onclick="runPDFToTextTool(\'p2eFile\',\'csv\')">📊 Convert to CSV</button><div class="progress-wrap" id="p2eProgress"><div class="progress-bar-bg"><div class="progress-bar" id="p2eBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">This tool extracts the text from your PDF and saves it as a .csv file that opens in Excel and Google Sheets. Each line of the PDF becomes a row, and wide gaps between words are treated as column breaks, so simple tables come out in separate cells. Complex tables, merged cells and scanned PDFs may not convert well.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF and click Convert to CSV. Open the downloaded file in your spreadsheet app and check that the columns line up. Page breaks are marked with a row such as --- Page 1 ---.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a PDF bank statement into Excel for budgeting. Extracting inventory lists from a supplier&#39;s PDF catalog. Pulling contact lists from a PDF directory for import into a CRM. Converting a PDF invoice into a spreadsheet for accounting. Extracting survey data from a PDF report for further analysis.</p></div>' },
pdfToPPT: { title: 'PDF to Images (ZIP)', icon: '📋', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="p2pFile" accept=".pdf" onchange="handleUploadPDF(\'p2pFile\',null,\'p2pName\')"><div class="upload-zone-icon">📋</div><p>Select PDF</p></div><div class="file-name" id="p2pName"></div></div><div class="tool-area"><label>Resolution (DPI)</label><select id="p2pDPI"><option value="1">72 DPI (fast)</option><option value="1.5" selected>108 DPI (balanced)</option><option value="2">144 DPI (high quality)</option></select></div><button class="action-btn" onclick="runPDFToImagesTool(\'p2pFile\',\'p2pProgress\',\'p2pBar\',\'ppt\')">📋 Export as Images (ZIP)</button><div class="progress-wrap" id="p2pProgress"><div class="progress-bar-bg"><div class="progress-bar" id="p2pBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Converting a PDF into presentation-ready images is useful when you receive a finalized PDF but need to use the pages as slides, or when you want to repurpose a report&#39;s pages as presentation visuals. Each PDF page becomes a high-resolution image for direct insertion into PowerPoint, Keynote, or Google Slides.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Choose the output resolution — higher DPI gives crisper images but larger file sizes. Click Export as Images (ZIP). A ZIP archive containing one image per page downloads. Extract and insert the images as slides in your presentation software.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Repurposing a finalized PDF report as a slide deck for a board presentation. Inserting PDF pages as visual slides when you lack the original PowerPoint file. Converting a PDF brochure into presentation slides for a sales call. Using pages from a PDF textbook as visual aids in a training session. Archiving a presentation as images to avoid font issues on different computers.</p></div>' },
pdfToDWG: { title: 'PDF to DWG Converter', icon: '📐', added: '2026-11-21', desc: 'Convert PDF drawings to DWG/DXF in your browser — vector lines, shapes and text become a CAD drawing', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Turn the vector lines, shapes and text in a PDF into a CAD drawing, with real-world scale and layers by colour. The tool writes DXF, which AutoCAD, BricsCAD, DraftSight, ZWCAD and LibreCAD all open — save it as DWG from AutoCAD. Files are read in your browser and never uploaded.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/pdf-to-dwg-converter.html">📐 Open the PDF to DWG Converter</a></div>' },
pdfToJPG: { title: 'PDF to JPG', icon: '🖼️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="p2jFile" accept=".pdf" onchange="handleUploadPDF(\'p2jFile\',null,\'p2jName\')"><div class="upload-zone-icon">🖼️</div><p>Select PDF</p></div><div class="file-name" id="p2jName"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem"><div class="tool-area"><label>Format</label><select id="p2jFormat"><option value="jpeg">JPG</option><option value="png">PNG</option></select></div><div class="tool-area"><label>Scale</label><select id="p2jScale"><option value="1">1x (72dpi)</option><option value="1.5">1.5x</option><option value="2" selected>2x (144dpi)</option></select></div></div><button class="action-btn" onclick="runPDFToImagesTool(\'p2jFile\',\'p2jProgress\',\'p2jBar\',\'jpg\')">🖼️ Convert to Images (ZIP)</button><div class="progress-wrap" id="p2jProgress"><div class="progress-bar-bg"><div class="progress-bar" id="p2jBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">PDF to JPG conversion renders each page of a PDF as a separate image file in JPG or PNG. This is essential when you need PDF content in environments that only accept images — like social media posts, image editors, website galleries, or email templates.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Choose the output format (JPG or PNG) and the scale factor — higher scale means sharper output but larger files. Click Convert to Images (ZIP). A ZIP file with one image per page downloads. Extract and use the images wherever needed.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a PDF portfolio into JPG images for an art website. Turning a PDF slide deck into images for sharing on Instagram or LinkedIn. Converting a product catalog page into a product image for e-commerce. Extracting diagrams from a PDF for use in a blog post. Converting a scanned PDF to images for OCR processing.</p></div>' },
jpgToPDF: { title: 'JPG to PDF', icon: '🖼️', content: '<div class="tool-area"><label>Select Images (JPG, PNG, WebP)</label><div class="upload-zone"><input type="file" id="j2pFiles" accept="image/*" multiple onchange="handleMultiUploadPDF(\'j2pFiles\',\'j2pZone\',\'j2pList\')"><div class="upload-zone-icon">🖼️</div><p>Select one or more images</p></div><div id="j2pList"></div></div><div class="tool-area"><label>Page Size</label><select id="j2pSize"><option value="fit">Fit to Image</option><option value="A4">A4</option><option value="Letter">Letter</option></select></div><button class="action-btn" onclick="runJPGToPDFTool()">🖼️ Convert to PDF</button><div class="progress-wrap" id="j2pProgress"><div class="progress-bar-bg"><div class="progress-bar" id="j2pBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">JPG to PDF is one of the most common document tasks — turning photos, scans and screenshots into a single PDF. Upload several images at once, choose a page size, and each image is placed on its own page.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the upload area and select one or more image files (JPG, PNG or WebP). Images are added in the order your browser lists them. Choose a page size (Fit to Image, A4 or Letter). Click Convert to PDF and the finished PDF downloads.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Scanning physical documents with a phone camera and combining the photos into one PDF. Compiling product photos into a single PDF catalog page. Converting a series of screenshots into a shareable PDF tutorial. Submitting ID documents and certificates as a single PDF for an application. Creating a PDF photo album from a collection of JPG images.</p></div>' },
htmlToPDF: { title: 'HTML to PDF (Text Only)', icon: '🌐', content: '<div class="tool-area"><label>Paste HTML</label><textarea id="htpCode" style="min-height:160px;" placeholder="<h1>Hello</h1>"></textarea></div><button class="action-btn" onclick="runHTMLToPDFTool()">🌐 Convert</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">This tool extracts the text from a block of HTML and saves it as a simple PDF. Headings, paragraphs and list items start on new lines, but styling, tables, images and CSS are not reproduced. If you need a page exactly as it looks, use your browser&#39;s Print option and choose Save as PDF.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your HTML into the input area — a full document or just a fragment. Click Convert. The visible text is saved as a PDF with automatic line wrapping and page breaks.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Saving the wording of an HTML email or snippet as a PDF for reference. Turning the text of a web page into a printable document. Archiving the text of an HTML template. Checking what text a piece of HTML actually contains.</p></div>' },
txtToPDF: { title: 'TXT to PDF', icon: '📄', content: '<div class="tool-area"><label>Enter Text</label><textarea id="t2pText" style="min-height:160px;" placeholder="Type text..."></textarea></div><button class="action-btn" onclick="runTXTToPDFTool()">📄 Convert</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">TXT to PDF converts plain text into a clean, formatted PDF document. Perfect for converting notes, logs, scripts, or any unformatted text into a document that can be easily printed, shared, or archived — no markup or formatting needed.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Type or paste your plain text into the input area. Click Convert. The text is placed on A4 pages with automatic line wrapping and page breaks, and the PDF downloads immediately. Letters outside the Latin alphabet (for example Bengali or Arabic) cannot be shown with this PDF font and are replaced with ?.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Converting a plain text transcript or subtitle file into a printable PDF. Turning a notes file into a shareable document for a client. Archiving plain text config files or README files in PDF format. Submitting a plain text essay as a PDF. Converting code snippets saved as .txt into formatted PDF reference sheets.</p></div>' },
rtfToPDF: { title: 'RTF to PDF', icon: '📋', content: '<div class="tool-area"><label>Upload RTF</label><div class="upload-zone"><input type="file" id="rtfFile" accept=".rtf" onchange="handleUploadPDF(\'rtfFile\',null,\'rtfName\')"><div class="upload-zone-icon">📋</div><p>Select RTF</p></div><div class="file-name" id="rtfName"></div></div><button class="action-btn" onclick="runRTFToPDFTool()">📋 Convert</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">RTF (Rich Text Format) is read by most word processors, including Microsoft Word, LibreOffice and Apple Pages. This tool extracts the plain text from your RTF file and saves it as a simple PDF. Fonts, bold and italic, columns, tables and images are not kept.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click the upload area or drag your .rtf file in. Click Convert. The tool extracts and renders the RTF text as a PDF and downloads it automatically. Note: complex formatting like columns, tables, and embedded images may be simplified.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Sharing an RTF document with someone who may not have a compatible word processor. Archiving older RTF documents as PDFs for long-term compatibility. Converting RTF files from legacy systems into modern PDF format. Submitting a CV saved in RTF format as a PDF to a job portal. Converting RTF templates into shareable PDF documents.</p></div>' },
odtToPDF: { title: 'ODT to PDF', icon: '📝', content: '<div class="tool-area"><label>Upload ODT</label><div class="upload-zone"><input type="file" id="odtFile" accept=".odt" onchange="handleUploadPDF(\'odtFile\',null,\'odtName\')"><div class="upload-zone-icon">📝</div><p>Select ODT</p></div><div class="file-name" id="odtName"></div></div><button class="action-btn" onclick="runODTToPDFTool()">📝 Convert</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">ODT (Open Document Text) is the format used by LibreOffice and OpenOffice. This tool extracts the text from an ODT file and saves it as a simple PDF, so the wording can be read without LibreOffice. Styling, tables and images are not kept.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your .odt file by clicking or dragging it in. Click Convert. The tool extracts the text content from the ODT file and renders it as a clean PDF. Download and open in any PDF viewer.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Sharing a LibreOffice document with colleagues who use Microsoft Word. Submitting a thesis created in OpenOffice as a PDF to a university portal. Converting government documents distributed in ODT format into universally accessible PDFs. Archiving ODT files as PDFs for long-term readability. Sending an ODT invoice or proposal to a client in PDF format.</p></div>' },
signPDF: { title: 'Sign PDF', icon: '✍️', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="signFile" accept=".pdf" onchange="loadSignPDFTool()"><div class="upload-zone-icon">✍️</div><p>Select PDF</p></div></div><div id="signPanel" style="display:none"><p style="font-size:.82rem;color:var(--text-muted);margin-bottom:.5rem">Draw your signature below:</p><canvas id="sigCanvas" width="600" height="150" style="width:100%;background:#fff;border:1px solid var(--border);border-radius:8px;cursor:crosshair;touch-action:none;"></canvas><button class="action-btn secondary" onclick="clearSigPDF()" style="margin-top:0.4rem">🗑️ Clear</button><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.75rem;margin-top:1rem"><div class="tool-area"><label>Page #</label><input type="number" id="signPage" value="1" min="1"></div><div class="tool-area"><label>X pos (%)</label><input type="number" id="sigX" value="10" min="0" max="90"></div><div class="tool-area"><label>Y pos (%)</label><input type="number" id="sigY" value="20" min="0" max="90"></div></div><button class="action-btn" onclick="runSignPDFTool()">✍️ Apply Signature</button><div class="progress-wrap" id="signProgress"><div class="progress-bar-bg"><div class="progress-bar" id="signBar"></div></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Adding an electronic signature to a PDF is a daily task for handling contracts, approvals, and agreements. Our tool provides a smooth signature canvas where you draw your signature with a mouse or finger, then stamps it onto the exact position and page of your choosing — no app, plugin, or account needed. This places an image of your signature on the page; it is not a cryptographic digital signature.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF. Draw your signature on the canvas using your mouse or finger. Use the page number, X position, and Y position fields to place the signature precisely. Click Apply Signature. The signed PDF downloads immediately.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Signing a rental agreement or lease sent by a landlord. Approving an internal expense report or leave request. Signing a freelance contract or statement of work. Authorizing a letter of consent or power of attorney. Signing a vendor agreement or purchase order without printing.</p></div>' },
protectPDF: { title: 'PDF Lock (Read-Only)', icon: '🔒', content: '<div style="background:#e8f5e9;border:1px solid #a5d6a7;border-radius:8px;padding:.75rem 1rem;font-size:.82rem;margin-bottom:1rem;">ℹ️ <strong>How it works:</strong> Saves a clean copy of your PDF. For true password encryption, use Adobe Acrobat or a desktop PDF tool.</div><div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="prtFile" accept=".pdf" onchange="handleUploadPDF(\'prtFile\',null,\'prtName\')"><div class="upload-zone-icon">🔒</div><p>Select PDF</p></div><div class="file-name" id="prtName"></div></div><button class="action-btn" onclick="runProtectPDFTool()">🔒 Save Read-Only Copy</button><div class="progress-wrap" id="prtProgress"><div class="progress-bar-bg"><div class="progress-bar" id="prtBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Protecting a PDF creates a read-only version that discourages unauthorized editing, copying, and redistribution. Our tool saves a clean, structured copy of your PDF that signals to standard PDF readers that the document should not be edited — suitable for most everyday distribution needs.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your PDF file. Click Save Read-Only Copy. A protected version of your document downloads. Distribute this version to recipients who should view but not edit the document.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Creating a read-only copy of a contract to share for review before signing. Distributing a finalized report or price list that should not be modified. Sharing a template document while preserving the layout. Sending a certificate or official letter in a format that discourages casual editing. Preparing a PDF for a website where you want to limit easy copy-pasting.</p></div>' },
flattenPDF: { title: 'Flatten PDF', icon: '📌', content: '<div class="tool-area"><label>Upload PDF</label><div class="upload-zone"><input type="file" id="flatFile" accept=".pdf" onchange="handleUploadPDF(\'flatFile\',null,\'flatName\')"><div class="upload-zone-icon">📌</div><p>Select PDF with form fields</p></div><div class="file-name" id="flatName"></div></div><p style="font-size:.82rem;color:var(--text-muted);margin:.5rem 0 1rem">Converts interactive fields and annotations into static content.</p><button class="action-btn" onclick="runFlattenPDFTool()">📌 Flatten PDF</button><div class="progress-wrap" id="flatProgress"><div class="progress-bar-bg"><div class="progress-bar" id="flatBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A flattened PDF converts all interactive elements — form fields, checkboxes, dropdowns, and annotations — into static, non-editable content. Flattening is necessary before printing a filled form, archiving a completed document, or sharing a finalized PDF where you do not want the recipient changing the filled values. Each page is rendered as an image, so text can no longer be selected or searched, and the file may get larger.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your filled PDF form or annotated document. Click Flatten PDF. The tool renders each page (including all form field values and annotations) as static content and assembles them into a new PDF. Download the flattened document.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Flattening a completed tax form before submitting by email. Archiving a signed and filled contract as a non-editable record. Preparing a finalized invoice for print to prevent font rendering issues. Flattening a feedback form with sticky-note annotations before sharing. Preserving the exact visual state of a PDF before converting to images.</p></div>' },
pdfScanner: { title: 'PDF Scanner', icon: '📷', content: '<div class="tool-area"><label>Camera</label><video id="scanVideo" style="width:100%;max-height:280px;background:#000;border-radius:8px;display:none;" playsinline></video><div id="scanControls"><button class="action-btn" onclick="startCameraPDF()">📷 Start Camera</button></div></div><div id="scanCaptures" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.75rem;"></div><div id="scanSaveWrap" style="display:none;margin-top:0.75rem"><p style="font-size:.82rem;color:var(--text-muted);margin-bottom:.5rem" id="scanCount">0 pages captured</p><button class="action-btn" onclick="runScanToPDFTool()">💾 Save as PDF</button></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">The PDF Scanner turns your phone or webcam into a simple document scanner. Capture each page with your camera and the tool assembles all the photos into a single multi-page PDF. No account and no watermarks.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Click Start Camera to activate your device&#39;s camera. Position the page in the frame and click Capture. Repeat for each additional page. When all pages are captured, click Save as PDF to combine them into a downloadable PDF.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Quickly scanning a signed contract to send to a client without a physical scanner. Digitizing handwritten lecture notes into a portable PDF. Scanning a recipe or printed article to save digitally. Capturing multiple pages for archiving or OCR. Scanning ID documents and certificates to attach to an online application.</p></div>' },
formFiller: { title: 'PDF Form Filler', icon: '📝', content: '<div class="tool-area"><label>Upload PDF Form</label><div class="upload-zone"><input type="file" id="formFile" accept=".pdf" onchange="loadFormFieldsPDF()"><div class="upload-zone-icon">📝</div><p>Select a fillable PDF form</p></div></div><div id="formFields"></div><button id="formSaveBtn" class="action-btn" style="display:none;margin-top:1rem" onclick="runFormFillPDF()">💾 Save Filled PDF</button><div class="progress-wrap" id="formProgress"><div class="progress-bar-bg"><div class="progress-bar" id="formBar"></div></div></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Many PDFs — government forms, tax documents, and applications — are fillable, containing interactive text fields, checkboxes, and dropdowns. Our PDF Form Filler detects and renders those fields so you can type into them in your browser, then save the result as a new PDF without printing, scanning, or expensive desktop software.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload your fillable PDF form. The tool detects and displays all interactive fields. Click on any field and type your information. Check checkboxes by clicking them. When finished, click Save Filled PDF to download the completed form.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Completing a government tax form or visa application without printing. Filling out a job application provided as a PDF. Completing a medical intake or insurance claim form digitally. Filling in a lease agreement or rental application. Completing a registration or enrollment form for a course or event.</p></div>' },
interestCalc: { title: 'Interest Calculator', icon: '💰', content: '<div class="tool-area"><div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem"><div><label>Principal (Amount)</label><input id="intPrincipal" min="0" placeholder="100000" step="any" type="number"/></div><div><label>Annual Rate (%)</label><input id="intRate" min="0" placeholder="8.5" step="any" type="number"/></div><div><label>Time (Years)</label><input id="intYears" min="0" placeholder="5" step="any" type="number"/></div><div><label>Compound Frequency</label><select id="intFreq"><option value="1">Annually</option><option value="2">Semi-annually</option><option value="4">Quarterly</option><option value="12" selected="">Monthly</option><option value="365">Daily</option></select></div></div></div><button class="action-btn" onclick="execInterestCalc()">⚡ Calculate</button><div class="result-area" id="intResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">Estimate only, based on the numbers you enter. Actual returns or charges depend on your account or lender&#39;s terms. This is not financial advice.</p><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">Calculates both Simple Interest (SI) and Compound Interest (CI) side by side so you can compare growth and total payable amounts.</p></div>' },
bmiCalc: { title: 'BMI Calculator', icon: '⚖️', content: '<div class="tool-area"><div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem"><div><label>Height (cm)</label><input id="bmiHeight" min="50" placeholder="170" type="number"/></div><div><label>Weight (kg)</label><input id="bmiWeight" min="1" placeholder="70" type="number"/></div><div><label>Age</label><input id="bmiAge" min="2" placeholder="25" type="number"/></div></div></div><button class="action-btn" onclick="execBMI()" style="margin-top:1rem">⚡ Calculate BMI</button><div class="result-area" id="bmiResult"></div><p style="font-size:.8rem;color:var(--text-muted);margin:1rem 0 0">BMI is a general screening number, not a diagnosis. It does not measure body fat, muscle or overall health. Talk to a doctor for medical advice.</p><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0">BMI (Body Mass Index) = weight ÷ height². It is a simple screening measure, not a diagnostic tool. Always consult a doctor for medical advice.</p></div>' },
metaClean: { title: 'Free Metadata Cleaner', icon: '🧹', added: '2026-10-29', desc: 'Remove EXIF, GPS and hidden data from JPG, PNG and WebP photos', content: '<div class="tool-area"><label>Upload images (JPG, PNG or WebP)</label><div class="upload-zone"><input type="file" id="mcFile" accept="image/jpeg,image/png,image/webp" multiple onchange="mcScan()"><div class="upload-zone-icon">🧹</div><p>Click or drag one or more photos here</p></div></div><div id="mcReport" style="margin-bottom:.75rem"></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem"><input type="checkbox" id="mcKeepOri" checked> Keep photo orientation (recommended)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem"><input type="checkbox" id="mcNoIcc"> Also remove colour profile</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500"><input type="checkbox" id="mcDeep"> Deep clean (re-encode the image, slightly lossy for JPG/WebP)</label></div><button class="action-btn" onclick="mcClean()">🧹 Clean Metadata</button><div class="result-area" id="mcResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Photos carry hidden data such as GPS location, camera model, date and editing software. This cleaner shows what is inside your images and removes it, creating clean copies without changing how the picture looks.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Upload one or more photos, read the report, then press Clean Metadata and download the new files. Everything runs in your browser and nothing is uploaded.</p></div>' },
ageCalc: { title: 'Age Calculator', icon: '🎂', added: '2026-10-30', desc: 'Find your exact age in years, months and days, plus your next birthday', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ageDob">Date of birth</label><input type="date" id="ageDob" onchange="ntAge()"></div><div class="tool-area"><label for="ageOn">Age at (blank = today)</label><input type="date" id="ageOn" onchange="ntAge()"></div></div><button class="action-btn" onclick="ntAge()">🎂 Calculate Age</button><button class="action-btn secondary" onclick="ntAgeToday()">Use today&#39;s date</button><div class="result-area" id="ageResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">An age calculator works out how long ago a person was born, counted in whole years, months and days. It also gives the same age as total months, weeks, days and hours, and tells you when the next birthday arrives.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Pick the date of birth. Leave the second date empty to measure age up to today, or choose another date to find the age on that day, for example on a form deadline. Press Calculate Age.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Checking age eligibility for a job, exam or school admission, filling forms that ask for exact age, planning birthdays and anniversaries, and finding the weekday someone was born.</p></div>' },
dateDiff: { title: 'Date Difference Calculator', icon: '📅', added: '2026-10-30', desc: 'Count days, weeks and working days between two dates, or add days to a date', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ddStart">Start date</label><input type="date" id="ddStart"></div><div class="tool-area"><label for="ddEnd">End date</label><input type="date" id="ddEnd"></div></div><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddInclude"> Count the end date as well</label><div class="tool-area"><label for="ddWeekend">Weekend days (for working days)</label><select id="ddWeekend"><option value="sat-sun">Saturday and Sunday</option><option value="fri-sat">Friday and Saturday (Bangladesh)</option><option value="none">No weekend (count all days)</option></select></div><button class="action-btn" onclick="ntDiff()">📅 Calculate Difference</button><div class="result-area" id="ddResult"></div><h3 style="font-size:1rem;font-weight:700;margin:1.5rem 0 .6rem;color:var(--text)">Add or subtract time from a date</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="adStart">Start date</label><input type="date" id="adStart"></div><div class="tool-area"><label for="adDir">Action</label><select id="adDir"><option value="add">Add</option><option value="sub">Subtract</option></select></div><div class="tool-area"><label for="adN">Amount</label><input type="number" id="adN" value="30" step="1"></div><div class="tool-area"><label for="adUnit">Unit</label><select id="adUnit"><option value="days">Days</option><option value="weeks">Weeks</option><option value="months">Months</option><option value="years">Years</option></select></div></div><button class="action-btn" onclick="ntAdd()">➕ Calculate New Date</button><div class="result-area" id="adResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A date difference calculator counts the time between two calendar dates. It shows the gap as years, months and days, as total days and weeks, and as working days after removing weekends.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose a start and an end date, tick the box if the end date should be counted too, pick which weekend you follow (Saturday and Sunday, or Friday and Saturday as in Bangladesh) and press Calculate. The second box adds or subtracts days, weeks, months or years from a date.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Notice periods and deadlines, loan or contract durations, pregnancy and project timelines, counting days between two events, and finding a due date 90 days from today.</p></div>' },
unitConv: { title: 'Unit Converter', icon: '📏', added: '2026-10-30', desc: 'Convert length, weight, area, temperature and volume, with katha, bigha and decimal', content: '<div class="tool-area"><label for="ucCat">Category</label><select id="ucCat" onchange="ntUcCat()"><option value="length" selected>Length / Distance</option><option value="weight">Weight / Mass</option><option value="area">Area (with land units)</option><option value="temp">Temperature</option><option value="volume">Volume / Capacity</option></select></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="ucValue">Value</label><input type="number" id="ucValue" value="1" step="any" oninput="ntUcCalc()"></div><div class="tool-area"><label for="ucFrom">From</label><select id="ucFrom" onchange="ntUcCalc()"><option value="m" selected>Metre (m)</option><option value="km">Kilometre (km)</option><option value="cm">Centimetre (cm)</option><option value="mm">Millimetre (mm)</option><option value="in">Inch (in)</option><option value="ft">Foot (ft)</option><option value="yd">Yard / Goj (yd)</option><option value="mi">Mile (mi)</option><option value="nmi">Nautical mile</option><option value="hat">Hat / Cubit (18 in)</option></select></div><div class="tool-area"><label for="ucTo">To</label><select id="ucTo" onchange="ntUcCalc()"><option value="m">Metre (m)</option><option value="km">Kilometre (km)</option><option value="cm">Centimetre (cm)</option><option value="mm">Millimetre (mm)</option><option value="in">Inch (in)</option><option value="ft" selected>Foot (ft)</option><option value="yd">Yard / Goj (yd)</option><option value="mi">Mile (mi)</option><option value="nmi">Nautical mile</option><option value="hat">Hat / Cubit (18 in)</option></select></div></div><div id="ucKathaWrap" style="display:none"><div class="tool-area"><label for="ucKatha">Size of 1 katha in square feet (standard 720, change it if your area uses another size)</label><input type="number" id="ucKatha" value="720" min="1" step="any" oninput="ntUcCalc()"></div></div><button class="action-btn secondary" onclick="ntUcSwap()">🔁 Swap units</button><div class="result-area" id="ucResult"></div><div id="ucAll"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A unit converter changes a measurement from one unit to another using fixed conversion factors. This one also supports units used in Bangladesh, such as katha, bigha, decimal (shotok), maund, seer, tola, chhatak and hat.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose a category, type a value and pick the From and To units. The result updates instantly and a list below shows the same value in every other unit. For land, check the katha size box because the size of a katha varies by region.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Buying or selling land, reading deeds in katha and decimal, converting construction measurements, cooking and shopping weights, and school or travel temperature conversions.</p></div>' },
bijoyConv: { title: 'Bijoy to Unicode Converter', icon: '🔤', added: '2026-10-30', desc: 'Convert Bijoy (ANSI) Bangla text to Unicode and Unicode to Bijoy, free in your browser', content: '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.9rem"><button class="action-btn" id="bjB2U" style="width:auto;margin:0" onclick="ntBjMode(&quot;b2u&quot;)">Bijoy → Unicode</button><button class="action-btn secondary" id="bjU2B" style="width:auto;margin:0" onclick="ntBjMode(&quot;u2b&quot;)">Unicode → Bijoy</button><button class="action-btn secondary" style="width:auto;margin:0" onclick="ntBjSwap()">⇄ Swap</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="bjIn"><span id="bjInLabel">Paste Bijoy (ANSI) text</span></label><textarea id="bjIn" placeholder="Avwg evsjvq Mvb MvB..." oninput="ntBjRun()" style="min-height:200px"></textarea></div><div class="tool-area"><label for="bjOut"><span id="bjOutLabel">Unicode Bangla result</span></label><textarea id="bjOut" readonly style="min-height:200px"></textarea></div></div><p id="bjHint" style="display:none;font-size:.82rem;color:var(--text-muted);margin:0 0 .8rem">The Bijoy result only looks like Bangla when you paste it into a program set to a Bijoy font such as SutonnyMJ. In a normal text box it appears as strange English-like letters.</p><button class="action-btn" onclick="ntCopy(\'bjOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntBjClear()">Clear</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Bijoy is an older Bangla typing system that stores Bangla as English-looking characters shown through a special font. Unicode is the modern standard that works on every phone, website and search engine. This converter changes text between the two.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose the direction, paste your text on the left and the result appears on the right as you type. Copy it and paste it where you need it. Convert only Bangla text, because English words inside Bijoy text are read as Bangla letters.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Moving old Word and PageMaker documents to the web, fixing text copied from old newspapers, preparing Bangla content for a website or Facebook, and printing Unicode text in a Bijoy-based workflow.</p></div>' },
heicToJpg: { title: 'HEIC to JPG Converter', icon: '📱', added: '2026-10-30', desc: 'Convert iPhone HEIC photos to JPG or PNG in your browser without uploading them', content: '<div class="tool-area"><label>Select HEIC / HEIF photos</label><div class="upload-zone"><input type="file" id="heicFile" accept=".heic,.heif,image/heic,image/heif" multiple><div class="upload-zone-icon">📱</div><p>Click or drag one or more iPhone photos here</p></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="heicFmt">Output format</label><select id="heicFmt"><option value="jpg">JPG (smaller files)</option><option value="png">PNG (lossless, larger)</option></select></div><div class="tool-area"><label for="heicQ">JPG quality: <b id="heicQv">90</b>%</label><input type="range" id="heicQ" min="50" max="100" value="90" oninput="ntEl(&quot;heicQv&quot;).textContent=this.value"></div></div><button class="action-btn" onclick="ntHeicRun()">📱 Convert Photos</button><div id="heicResult" style="margin-top:.75rem"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">HEIC is the photo format used by iPhones to save space. Many Windows programs, websites and printers cannot open it, so the photos need to be converted to JPG or PNG first.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Select one or more HEIC photos, choose JPG or PNG, set the quality and press Convert. Download each converted picture from the list. The conversion runs in your browser, so your photos are not uploaded to a server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Sharing iPhone photos with Windows or Android users, uploading pictures to a job, visa or university form that only accepts JPG, and editing iPhone photos in older software.</p></div>' },
imgToText: { title: 'Image to Text Converter (OCR)', icon: '🔍', added: '2026-10-30', desc: 'Extract text from an image or screenshot with free OCR, Bangla and English supported', content: '<div class="tool-area"><label>Select an image (JPG, PNG or WebP)</label><div class="upload-zone"><input type="file" id="ocrFile" accept="image/*" onchange="ntOcrPreview()"><div class="upload-zone-icon">🔍</div><p>Click or drag a photo, scan or screenshot here</p></div></div><div id="ocrPrev" style="margin-bottom:.9rem"></div><div class="tool-area"><label for="ocrLang">Language in the image</label><select id="ocrLang"><option value="eng">English</option><option value="ben">Bangla (বাংলা)</option><option value="ben+eng">Bangla + English</option><option value="hin">Hindi</option><option value="ara">Arabic</option></select></div><button class="action-btn" onclick="ntOcrRun()">🔍 Extract Text</button><div id="ocrProg" style="margin:.75rem 0"></div><div class="tool-area"><label for="ocrOut">Extracted text</label><textarea id="ocrOut" placeholder="The text found in your image appears here. You can edit it before copying." style="min-height:200px"></textarea></div><button class="action-btn" onclick="ntCopy(\'ocrOut\')">📋 Copy Text</button><button class="action-btn secondary" onclick="ntDownloadId(\'ocrOut\',\'extracted-text.txt\')">⬇ Download .txt</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">OCR (optical character recognition) reads the letters in a picture and turns them into editable text. This tool runs the Tesseract OCR engine inside your browser, so the image is not uploaded to a server.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose an image, select the language of the text and press Extract Text. The first run downloads the language data, which can take a little while on a slow connection. Proofread the result and fix mistakes in the box before copying.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Copying text from a screenshot, a photographed page or a scanned notice, digitising printed forms and receipts, and pulling Bangla text from a picture. Clear, straight, high-contrast images give the best results.</p></div>' },
textCompare: { title: 'Text Compare (Diff Checker)', icon: '🆚', added: '2026-10-30', desc: 'Compare two texts and see added, removed and unchanged lines, words or characters', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="tcA">Original text</label><textarea id="tcA" oninput="ntCompare()" placeholder="Paste the original text here" style="min-height:180px"></textarea></div><div class="tool-area"><label for="tcB">Changed text</label><textarea id="tcB" oninput="ntCompare()" placeholder="Paste the changed text here" style="min-height:180px"></textarea></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="tcMode">Compare by</label><select id="tcMode" onchange="ntCompare()"><option value="line">Lines</option><option value="word">Words</option><option value="char">Characters</option></select></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="tcIc" onchange="ntCompare()"> Ignore upper / lower case</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="tcWs" onchange="ntCompare()"> Ignore extra spaces</label></div></div><button class="action-btn" onclick="ntCompare()">🆚 Compare</button><button class="action-btn secondary" onclick="ntCompareSwap()">⇄ Swap texts</button><div class="result-area" id="tcResult"></div><textarea id="tcText" style="display:none"></textarea><div style="margin-top:.6rem"><button class="action-btn secondary" onclick="ntCopy(\'tcText\')">📋 Copy diff as text</button></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A text compare tool, also called a diff checker, lines up two versions of a text and marks what was added, removed or left unchanged.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste the original on the left and the changed version on the right. Pick whether to compare by lines, words or characters and read the colours: green is new text, red is removed text.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Checking edits to an article or contract, comparing two versions of code or a configuration file, finding what changed in a copied document, and spotting small differences in two lists.</p></div>' },
dedupeLines: { title: 'Remove Duplicate Lines', icon: '🧾', added: '2026-10-30', desc: 'Remove duplicate lines from a list instantly, with case, trim and keep-first options', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="ddlIn">Your lines</label><textarea id="ddlIn" oninput="ntDedupe()" placeholder="Paste one item per line" style="min-height:220px"></textarea></div><div class="tool-area"><label for="ddlOut">Result</label><textarea id="ddlOut" readonly style="min-height:220px"></textarea></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlCase" onchange="ntDedupe()"> Case sensitive (Apple and apple are different)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlTrim" checked onchange="ntDedupe()"> Trim spaces at the start and end of each line</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="ddlEmpty" checked onchange="ntDedupe()"> Remove empty lines</label></div><div class="tool-area"><label for="ddlKeep">What to keep</label><select id="ddlKeep" onchange="ntDedupe()"><option value="first">Keep the first copy of each line</option><option value="last">Keep the last copy of each line</option><option value="dups">Show only the lines that repeat</option><option value="unique">Show only lines that appear once</option></select></div><div id="ddlStats" style="margin-bottom:.75rem"></div><button class="action-btn" onclick="ntCopy(\'ddlOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntDownloadId(\'ddlOut\',\'unique-lines.txt\')">⬇ Download .txt</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A duplicate line remover goes through a list and keeps each line only once. It is useful for cleaning email lists, keyword lists, URLs, names and log files.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste your list with one item on each line. Choose whether capital letters matter, whether spaces around a line are ignored and which copy to keep. The cleaned list appears on the right and updates as you type.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Cleaning mailing lists and keyword research, removing repeated URLs from a sitemap, tidying exported spreadsheet columns, and finding which entries appear more than once.</p></div>' },
sortLines: { title: 'Sort Lines Alphabetically', icon: '🔠', added: '2026-10-30', desc: 'Sort lines A to Z, Z to A, by length or number, in English and Bangla', content: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem"><div class="tool-area"><label for="slIn">Your lines</label><textarea id="slIn" oninput="ntSortLines()" placeholder="Paste one item per line" style="min-height:220px"></textarea></div><div class="tool-area"><label for="slOut">Result</label><textarea id="slOut" readonly style="min-height:220px"></textarea></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="slMode">Sort order</label><select id="slMode" onchange="ntSortLines()"><option value="az">A to Z (ascending)</option><option value="za">Z to A (descending)</option><option value="numAsc">Numbers, smallest first</option><option value="numDesc">Numbers, largest first</option><option value="lenAsc">Length, shortest first</option><option value="lenDesc">Length, longest first</option><option value="reverse">Reverse the order</option><option value="shuffle">Shuffle randomly</option></select></div><div class="tool-area"><label for="slLoc">Language rules</label><select id="slLoc" onchange="ntSortLines()"><option value="">Browser default</option><option value="en">English</option><option value="bn">Bangla (বাংলা)</option></select></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slIc" checked onchange="ntSortLines()"> Ignore upper / lower case</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slNat" checked onchange="ntSortLines()"> Natural number order (item2 before item10)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slTrim" checked onchange="ntSortLines()"> Trim spaces around each line</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slEmpty" checked onchange="ntSortLines()"> Remove empty lines</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="slDedupe" onchange="ntSortLines()"> Also remove duplicate lines</label></div><div id="slStats" style="margin-bottom:.75rem"></div><button class="action-btn" onclick="ntCopy(\'slOut\')">📋 Copy Result</button><button class="action-btn secondary" onclick="ntDownloadId(\'slOut\',\'sorted-lines.txt\')">⬇ Download .txt</button><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A line sorter puts the lines of a text in order. It can sort alphabetically, by number, by length, reverse the list or shuffle it, and it understands Bangla letters.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Paste one item per line, choose the sort order and options, and read the sorted list on the right. Copy it or download it as a text file.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Alphabetising name lists and glossaries, ordering numbers or prices, sorting keyword and URL lists, arranging Bangla names correctly, and picking a random order for a draw.</p></div>' },
cgpaCalc: { title: 'CGPA and GPA Calculator', icon: '🎓', added: '2026-10-30', desc: 'Calculate GPA and CGPA for Bangladesh universities, SSC, HSC and US 4.0 grading', content: '<div class="tool-area"><label for="cgScale">Grading scale</label><select id="cgScale" onchange="ntCgScale()"><option value="bd4" selected>University 4.00 scale (Bangladesh UGC style)</option><option value="bd5">SSC / HSC 5.00 scale (Bangladesh boards)</option><option value="us4">US style 4.0 scale (with plus and minus)</option></select></div><div class="tool-area" id="cgRows"><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div><div class="cg-row" style="display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem"><input type="text" class="cg-name" placeholder="Course / subject" style="flex:1 1 150px;min-width:0;width:auto"><input type="number" class="cg-credit" value="3" min="0" step="0.5" placeholder="Credit" style="width:90px;display:block"><select class="cg-grade" style="width:140px"><option value="">Grade</option><option value="4.0">A+ (4.00)</option><option value="3.75">A (3.75)</option><option value="3.5">A- (3.50)</option><option value="3.25">B+ (3.25)</option><option value="3.0">B (3.00)</option><option value="2.75">B- (2.75)</option><option value="2.5">C+ (2.50)</option><option value="2.25">C (2.25)</option><option value="2.0">D (2.00)</option><option value="0.0">F (0.00)</option></select><label class="cg-fourth" style="display:none;align-items:center;gap:.25rem;font-size:.8rem;font-weight:500;margin:0"><input type="checkbox" class="cg-4"> 4th</label><button type="button" class="action-btn secondary" style="width:auto;margin:0;padding:.4rem .7rem" onclick="ntCgDel(this)" aria-label="Remove row">✕</button></div></div><button class="action-btn secondary" onclick="ntCgAdd()">➕ Add another course</button><div id="cgPrev"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="cgPrevC">Previous CGPA (optional)</label><input type="number" id="cgPrevC" step="0.01" min="0" placeholder="e.g. 3.45"></div><div class="tool-area"><label for="cgPrevCr">Credits already completed (optional)</label><input type="number" id="cgPrevCr" step="0.5" min="0" placeholder="e.g. 60"></div></div></div></div><button class="action-btn" onclick="ntCgCalc()">🎓 Calculate</button><p id="cgNote" style="font-size:.8rem;color:var(--text-muted);margin:.5rem 0 0">Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript.</p><div class="result-area" id="cgResult"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">GPA is the average grade point of the courses in one term. CGPA is the cumulative average over all terms. Both weight each course by its credit hours, so a 3-credit course counts more than a 1-credit lab.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Choose your grading scale, enter each course with its credit and grade and press Calculate. To include earlier terms, add your previous CGPA and the credits you have already completed. For SSC and HSC, mark one subject as the 4th subject if you have one.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Checking a semester result before the official sheet, planning how many points you need to reach a target CGPA, and estimating SSC or HSC GPA with a 4th subject.</p></div>' },
numWords: { title: 'Number to Words Converter', icon: '🔢', added: '2026-10-30', desc: 'Write numbers and amounts in words in English and Bangla for cheques and invoices', content: '<div class="tool-area"><label for="nwInput">Number or amount</label><input type="text" id="nwInput" inputmode="decimal" placeholder="e.g. 125000.50 or ১২৫০০০" oninput="ntNumWords()"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem"><div class="tool-area"><label for="nwCur">Currency</label><select id="nwCur" onchange="ntNwOnCur()"><option value="BDT">Bangladeshi Taka (BDT)</option><option value="INR">Indian Rupee (INR)</option><option value="USD">US Dollar (USD)</option><option value="GBP">British Pound (GBP)</option><option value="EUR">Euro (EUR)</option><option value="none">No currency (plain number)</option></select></div><div class="tool-area"><label for="nwLang">Language</label><select id="nwLang" onchange="ntNumWords()"><option value="both">English and Bangla</option><option value="en">English only</option><option value="bn">Bangla only</option></select></div><div class="tool-area"><label for="nwSys">English number system</label><select id="nwSys" onchange="ntNumWords()"><option value="sa" selected>Lakh and crore (South Asian)</option><option value="intl">Million and billion (International)</option></select></div><div class="tool-area"><label for="nwCase">English letter case</label><select id="nwCase" onchange="ntNumWords()"><option value="title">Title Case</option><option value="sentence">Sentence case</option><option value="upper">UPPER CASE</option><option value="lower">lower case</option></select></div></div><div class="tool-area"><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="nwOnly" checked onchange="ntNumWords()"> Add &quot;Only&quot; / &quot;মাত্র&quot; at the end (cheque style)</label><label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin-bottom:.4rem;"><input type="checkbox" id="nwAnd" onchange="ntNumWords()"> Use &quot;and&quot; inside English numbers (one hundred and five)</label></div><div id="nwResult" style="margin-top:.5rem"></div><div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border)"><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">What is this tool?</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">A number to words converter writes a figure in letters, such as 1,250 as One Thousand Two Hundred Fifty. Banks and offices ask for the amount in words on cheques, invoices and vouchers to prevent mistakes and alterations.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">How to use</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Type the number or amount. You can use commas or Bangla digits. Choose the currency, the language and the number system, then copy the English or Bangla wording. Amounts are rounded to two decimal places for money.</p><h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.4rem;color:var(--text)">Common use cases</h3><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1.1rem">Writing cheques and pay orders, preparing invoices, money receipts and vouchers, filling legal forms, and checking that a figure and the amount in words match.</p></div>' },
regex: { title: 'Regex Tester', icon: '🔍', added: '2026-11-24', desc: 'Test regular expressions live with match highlighting and group capture', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Test regular expressions live with match highlighting and group capture, free in your browser.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/regex-tester.html">🔍 Open Regex Tester</a></div>' },
unicodeBijoy: { title: 'Unicode to Bijoy Converter', icon: '🔤', added: '2026-11-24', desc: 'Convert Unicode Bangla text to Bijoy and Bijoy to Unicode, free in your browser', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Convert Unicode Bangla text to Bijoy and Bijoy to Unicode, free in your browser.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/unicode-to-bijoy-converter.html">🔤 Open Unicode to Bijoy Converter</a></div>' },
banglaDate: { title: 'Bangla Date Converter', icon: '📅', added: '2026-11-24', desc: 'Convert Gregorian dates to Bangla dates and back, using the Bangladesh revised calendar', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Convert Gregorian dates to Bangla dates and back, using the Bangladesh revised calendar.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/bangla-date-converter.html">📅 Open Bangla Date Converter</a></div>' },
zakatCalc: { title: 'Zakat Calculator', icon: '🕌', added: '2026-11-24', desc: 'Calculate zakat at 2.5% of zakatable wealth with gold and silver nisab, in taka', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Calculate zakat at 2.5% of zakatable wealth with gold and silver nisab, in taka.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/zakat-calculator.html">🕌 Open Zakat Calculator</a></div>' },
barcodeGen: { title: 'Barcode Generator', icon: '📊', added: '2026-11-24', desc: 'Generate Code 128 and Code 39 barcodes online and download them as PNG', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Generate Code 128 and Code 39 barcodes online and download them as PNG.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/barcode-generator.html">📊 Open Barcode Generator</a></div>' },
imgCropper: { title: 'Image Cropper', icon: '✂️', added: '2026-11-24', desc: 'Crop images online - drag to select the area, choose an aspect ratio, download as PNG or JPG', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Crop images online - drag to select the area, choose an aspect ratio, download as PNG or JPG.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/image-cropper.html">✂️ Open Image Cropper</a></div>' },
pdfEditor: { title: 'PDF Editor', icon: '✏️', added: '2026-12-06', desc: 'Add text, images, shapes and freehand drawings to any PDF page, right in your browser.', content: '<div class="tool-area"><p style="font-size:0.875rem;color:var(--text-muted);line-height:1.75;margin:0 0 1rem">Add text, images, shapes and freehand drawings to any PDF page, right in your browser.</p><a class="action-btn" style="display:inline-block;text-decoration:none" href="/p/pdf-editor.html">✏️ Open PDF Editor</a></div>' },
};
function generateQRCode(text, callback) {
if (window.QRCode) { _doQR(text, callback); return; }
var s = document.createElement('script');
s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; s.crossOrigin = 'anonymous';
s.onload = function() { _doQR(text, callback); };
s.onerror = function() { callback(null, 'Failed to load QR library'); };
document.head.appendChild(s);
}
function _doQR(text, callback) {
var container = document.createElement('div');
container.style.display = 'inline-block';
try {
new QRCode(container, { text: text, width: 256, height: 256, correctLevel: QRCode.CorrectLevel.M });
callback(container, null);
} catch(e) { callback(null, e.message); }
}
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
function generateUUID() {
  var cr = window.crypto || window.msCrypto;
  if (cr && typeof cr.randomUUID === 'function') return cr.randomUUID();
  var b = new Uint8Array(16); cr.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
  var h = Array.prototype.map.call(b, function(x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
// Tool logic — only parsed on homepage where the tools grid exists
var speechRecognition = null;
var speechActive = false;
function executeQRCode() {
const input = document.getElementById('qrInput').value.trim();
if (!input) { showNotification('Enter text', 'error'); return; }
const result = document.getElementById('qrResult');
result.innerHTML = '<p style="text-align:center;padding:1rem">⏳ Generating...</p>';
generateQRCode(input, (container, err) => {
if (err || !container) { result.innerHTML = '<p style="color:var(--danger)">Error</p>'; return; }
result.innerHTML = '<p style="font-weight:600;margin-bottom:0.5rem">QR Code:</p>';
result.appendChild(container);
const canvas = container.querySelector('canvas');
if (canvas) {
const btn = document.createElement('button');
btn.className = 'download-btn'; btn.textContent = '⬇️ Download';
btn.onclick = () => { const a = document.createElement('a'); a.download = 'qr.png'; a.href = canvas.toDataURL(); a.click(); };
result.appendChild(btn);
}
showNotification('Generated!');
});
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
function executeBase64Encode() {
const input = document.getElementById('base64Input').value;
if (!input) { showNotification('Enter text', 'error'); return; }
try {
const bytes = new TextEncoder().encode(input);
let binary = ''; bytes.forEach(b => binary += String.fromCharCode(b));
displayTextResult('base64Result', 'Encoded:', btoa(binary));
showNotification('Encoded!');
} catch(e) { showNotification('Error: ' + e.message, 'error'); }
}
function executeBase64Decode() {
const input = document.getElementById('base64Input').value.trim();
if (!input) { showNotification('Enter Base64', 'error'); return; }
try {
const binary = atob(input);
const bytes = new Uint8Array(binary.length);
for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
displayTextResult('base64Result', 'Decoded:', new TextDecoder().decode(bytes));
showNotification('Decoded!');
} catch(e) { showNotification('Invalid Base64', 'error'); }
}
function executeJSONFormat() {
const input = document.getElementById('jsonInput').value;
if (!input) { showNotification('Enter JSON', 'error'); return; }
try { displayTextResult('jsonResult', 'Formatted:', JSON.stringify(JSON.parse(input), null, 4)); showNotification('Formatted!'); }
catch(e) { showNotification('Invalid JSON', 'error'); }
}
function executeJSONMinify() {
const input = document.getElementById('jsonInput').value;
if (!input) { showNotification('Enter JSON', 'error'); return; }
try { displayTextResult('jsonResult', 'Minified:', JSON.stringify(JSON.parse(input))); showNotification('Minified!'); }
catch(e) { showNotification('Invalid JSON', 'error'); }
}
function executeColorConvert() {
const color = document.getElementById('colorPicker').value;
document.getElementById('colorPreview').style.background = color;
const r = parseInt(color.substr(1,2),16);
const g = parseInt(color.substr(3,2),16);
const b = parseInt(color.substr(5,2),16);
const rgb = 'rgb(' + r + ', ' + g + ', ' + b + ')';
const hId = _storeClip(color.toUpperCase());
const rId = _storeClip(rgb);
document.getElementById('colorResult').innerHTML = '<div style="width:100%;height:80px;background:' + color + ';border-radius:10px;margin-bottom:1rem;border:1px solid var(--border)"></div><p><strong>HEX:</strong> ' + color.toUpperCase() + '</p><p><strong>RGB:</strong> ' + rgb + '</p><button class="copy-btn" onclick="copyStored(\'' + hId + '\')">📋 HEX</button><button class="copy-btn" onclick="copyStored(\'' + rId + '\')">📋 RGB</button>';
showNotification('Converted!');
}
function executeTextCase(type) {
const input = document.getElementById('textCaseInput').value;
if (!input) { showNotification('Enter text', 'error'); return; }
let result;
if (type === 'upper') result = input.toUpperCase();
else if (type === 'lower') result = input.toLowerCase();
else if (type === 'title') result = input.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase());
else result = input.toLowerCase().replace(/(^\w|\.\s+\w)/g, t => t.toUpperCase());
displayTextResult('textCaseResult', 'Result:', result);
showNotification('Converted!');
}
function executeWordCount() {
const input = document.getElementById('wordCountInput').value;
document.getElementById('wc-words').textContent = input.trim() ? input.trim().split(/\s+/).length : 0;
document.getElementById('wc-chars').textContent = input.length;
document.getElementById('wc-sentences').textContent = input.split(/[.!?]+/).filter(s => s.trim()).length;
document.getElementById('wc-paras').textContent = input.split(/\n+/).filter(p => p.trim()).length || (input.trim() ? 1 : 0);
}
function executeURLEncode() {
const input = document.getElementById('urlInput').value;
if (!input) { showNotification('Enter URL', 'error'); return; }
displayTextResult('urlResult', 'Encoded:', encodeURIComponent(input));
showNotification('Encoded!');
}
function executeURLDecode() {
const input = document.getElementById('urlInput').value;
if (!input) { showNotification('Enter URL', 'error'); return; }
try { displayTextResult('urlResult', 'Decoded:', decodeURIComponent(input)); showNotification('Decoded!'); }
catch(e) { showNotification('Invalid URL', 'error'); }
}
async function executeHash(algorithm) {
const input = document.getElementById('hashInput').value;
if (!input) { showNotification('Enter text', 'error'); return; }
const hash = await generateHash(input, algorithm);
displayTextResult('hashResult', algorithm + ' Hash:', hash);
showNotification('Generated!');
}
function executeLoremIpsum() {
displayTextResult('loremResult', 'Text:', generateLoremIpsum(parseInt(document.getElementById('loremCount').value)));
showNotification('Generated!');
}
function executeHTMLEncode() {
const input = document.getElementById('htmlEntityInput').value;
if (!input) { showNotification('Enter HTML', 'error'); return; }
displayTextResult('htmlEntityResult', 'Encoded:', input.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'));
showNotification('Encoded!');
}
function executeHTMLDecode() {
const input = document.getElementById('htmlEntityInput').value;
if (!input) { showNotification('Enter entities', 'error'); return; }
const ta = document.createElement('textarea'); ta.innerHTML = input;
displayTextResult('htmlEntityResult', 'Decoded:', ta.value);
showNotification('Decoded!');
}
function executeUUID() {
const count = parseInt(document.getElementById('uuidCount').value);
const uuids = [];
for (let i = 0; i < count; i++) uuids.push(generateUUID());
displayTextResult('uuidResult', 'UUIDs:', uuids.join('\n'));
showNotification('Generated!');
}
// ===== REMOVE EXTRA SPACES =====
// ===== BASIC CALCULATOR =====
var _calcVal = '0', _calcOp = null, _calcPrev = null, _calcNewNum = true;
function calcInput(k) {
var d = document.getElementById('calcDisplay');
if (k === 'C') { _calcVal = '0'; _calcOp = null; _calcPrev = null; _calcNewNum = true; d.textContent = '0'; return; }
if (k === '+/-') { _calcVal = String(-parseFloat(_calcVal)); d.textContent = _calcVal; return; }
if (k === '%') { _calcVal = String(parseFloat(_calcVal) / 100); d.textContent = _calcVal; return; }
if (['+', '-', '*', '/'].includes(k)) {
if (_calcOp !== null && _calcPrev !== null && !_calcNewNum) { calcInput('='); }
_calcPrev = parseFloat(_calcVal); _calcOp = k; _calcNewNum = true; return;
}
if (k === '=') {
if (_calcOp === null || _calcPrev === null) return;
var a = _calcPrev, b = parseFloat(_calcVal), res;
if (_calcOp === '+') res = a + b;
else if (_calcOp === '-') res = a - b;
else if (_calcOp === '*') res = a * b;
else if (_calcOp === '/') res = b === 0 ? 'Error' : a / b;
if (typeof res === 'string') { _calcVal = '0'; _calcOp = null; _calcPrev = null; _calcNewNum = true; d.textContent = res; return; }
_calcVal = String(parseFloat(res.toFixed(10))); _calcOp = null; _calcPrev = null; _calcNewNum = true;
d.textContent = _calcVal; return;
}
if (k === '.') {
if (_calcNewNum) { _calcVal = '0.'; _calcNewNum = false; }
else if (!_calcVal.includes('.')) _calcVal += '.';
d.textContent = _calcVal; return;
}
if (_calcNewNum) { _calcVal = k; _calcNewNum = false; }
else { _calcVal = _calcVal === '0' ? k : _calcVal + k; }
d.textContent = _calcVal;
}
// ===== SCIENTIFIC CALCULATOR =====
var _sciExpr = '';
function sciInput(k) {
var d = document.getElementById('sciDisplay');
if (k === 'C') { _sciExpr = ''; d.textContent = '0'; return; }
if (k === '⌫') { _sciExpr = _sciExpr.slice(0,-1); d.textContent = _sciExpr || '0'; return; }
if (k === '=') {
try {
var expr = _sciExpr.replace(/π/g, Math.PI.toString()).replace(/e/g, Math.E.toString()).replace(/\^/g, '**');
var res = Function('"use strict"; return (' + expr + ')')();
_sciExpr = String(parseFloat(res.toFixed(10))); d.textContent = _sciExpr;
} catch(e) { d.textContent = 'Error'; _sciExpr = ''; }
return;
}
if (k === '+/-') { _sciExpr = _sciExpr ? String(-parseFloat(_sciExpr)) : '0'; d.textContent = _sciExpr; return; }
_sciExpr += k; d.textContent = _sciExpr;
}
function sciCalcFn(fn) {
var d = document.getElementById('sciDisplay');
try {
var v = parseFloat(_sciExpr) || 0;
var res;
if (fn === 'sin') res = Math.sin(v * Math.PI / 180);
else if (fn === 'cos') res = Math.cos(v * Math.PI / 180);
else if (fn === 'tan') res = Math.tan(v * Math.PI / 180);
else if (fn === 'log') res = Math.log10(v);
else if (fn === 'ln') res = Math.log(v);
else if (fn === 'sqrt') res = Math.sqrt(v);
else if (fn === 'abs') res = Math.abs(v);
else if (fn === 'fact') { res = 1; for(var i=2;i<=v;i++) res*=i; }
_sciExpr = String(parseFloat(res.toFixed(10))); d.textContent = _sciExpr;
} catch(e) { d.textContent = 'Error'; }
}
// ===== PERCENTAGE CALCULATOR =====
function execPct1() { var x=parseFloat(document.getElementById('pct1a').value), y=parseFloat(document.getElementById('pct1b').value); if(isNaN(x)||isNaN(y)){showNotification('Enter values','error');return;} var r=(x/100)*y; document.getElementById('pct1Result').innerHTML='<p style="font-weight:700;font-size:1.2rem;color:var(--primary)">'+x+'% of '+y+' = <strong>'+r.toFixed(4).replace(/\.?0+$/,'')+'</strong></p>'; }
function execPct2() { var x=parseFloat(document.getElementById('pct2a').value), y=parseFloat(document.getElementById('pct2b').value); if(isNaN(x)||isNaN(y)){showNotification('Enter values','error');return;} if(y===0){showNotification('The second number cannot be zero','error');return;} var r=(x/y)*100; document.getElementById('pct2Result').innerHTML='<p style="font-weight:700;font-size:1.2rem;color:var(--primary)">'+x+' is <strong>'+r.toFixed(4).replace(/\.?0+$/,'')+'%</strong> of '+y+'</p>'; }
function execPct3() { var x=parseFloat(document.getElementById('pct3a').value), y=parseFloat(document.getElementById('pct3b').value); if(isNaN(x)||isNaN(y)){showNotification('Enter values','error');return;} if(x===0){showNotification('The starting value cannot be zero','error');return;} var r=((y-x)/Math.abs(x))*100; var sign=r>=0?'increase':'decrease'; document.getElementById('pct3Result').innerHTML='<p style="font-weight:700;font-size:1.2rem;color:var(--primary)"><strong>'+Math.abs(r).toFixed(2)+'% '+sign+'</strong> from '+x+' to '+y+'</p>'; }
// ===== LOAN CALCULATOR =====
function execLoanCalc() {
var P=parseFloat(document.getElementById('loanAmt').value), r=parseFloat(document.getElementById('loanRate').value)/100/12, n=parseInt(document.getElementById('loanYears').value)*12;
if(!P||isNaN(r)||!n){showNotification('Enter values','error');return;}
var monthly = r===0 ? P/n : P*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
var total=monthly*n, interest=total-P;
document.getElementById('loanResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;text-align:center"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--primary)">$'+monthly.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Monthly Payment</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">$'+total.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Total Payment</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--danger)">$'+interest.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Total Interest</div></div></div>';
showNotification('Calculated!');
}
// ===== MORTGAGE CALCULATOR =====
function execMortgageCalc() {
var price=parseFloat(document.getElementById('mortPrice').value), down=parseFloat(document.getElementById('mortDown').value), years=parseInt(document.getElementById('mortYears').value), rate=parseFloat(document.getElementById('mortRate').value)/100/12, tax=parseFloat(document.getElementById('mortTax').value)||0;
var P=price-down; var n=years*12;
var mp = rate===0 ? P/n : P*(rate*Math.pow(1+rate,n))/(Math.pow(1+rate,n)-1);
var taxMo=tax/12; var total=mp+taxMo;
document.getElementById('mortResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem;text-align:center"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--primary)">$'+total.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Est. Monthly Total</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">$'+mp.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Principal + Interest</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text-muted)">$'+taxMo.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Property Tax/mo</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">$'+(mp*n+taxMo*n).toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Total over '+years+'yr</div></div></div>';
showNotification('Calculated!');
}
// ===== INTEREST CALCULATOR =====
function execInterestCalc() {
var P=parseFloat(document.getElementById('intPrincipal').value), r=parseFloat(document.getElementById('intRate').value)/100, t=parseFloat(document.getElementById('intYears').value), n=parseInt(document.getElementById('intFreq').value);
if(!P||isNaN(r)||!t){showNotification('Enter values','error');return;}
var si=P*r*t; var ci=P*Math.pow(1+r/n,n*t)-P;
document.getElementById('intResult').innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">Simple Interest</p><p style="font-size:1.4rem;font-weight:800;color:var(--primary)">$'+si.toFixed(2)+'</p><p style="font-size:.78rem;color:var(--text-muted)">Total: $'+(P+si).toFixed(2)+'</p></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">Compound Interest</p><p style="font-size:1.4rem;font-weight:800;color:var(--success)">$'+ci.toFixed(2)+'</p><p style="font-size:.78rem;color:var(--text-muted)">Total: $'+(P+ci).toFixed(2)+'</p></div></div>';
showNotification('Calculated!');
}
// ===== CURRENCY CONVERTER =====
var _fxRates={USD:1,EUR:0.92,GBP:0.79,BDT:110.5,INR:83.5,JPY:149.5,CAD:1.36,AUD:1.52,CHF:0.88,CNY:7.24,SAR:3.75,AED:3.67,PKR:278.5,SGD:1.34,MYR:4.72,THB:34.5,KRW:1315};
function execCurrencyConv() {
var amt=parseFloat(document.getElementById('curAmount').value), from=document.getElementById('curFrom').value, to=document.getElementById('curTo').value;
if(isNaN(amt)){showNotification('Enter amount','error');return;}
var inUSD=amt/_fxRates[from], result=inUSD*_fxRates[to];
document.getElementById('curResult').value=result.toFixed(4);
document.getElementById('curInfo').textContent='1 '+from+' = '+((_fxRates[to]/_fxRates[from]).toFixed(6))+' '+to+' (indicative rates)';
showNotification('Converted!');
}
// ===== BMI CALCULATOR =====
function execBMI() {
var h=parseFloat(document.getElementById('bmiHeight').value)/100, w=parseFloat(document.getElementById('bmiWeight').value), age=parseInt(document.getElementById('bmiAge').value);
if(!h||!w){showNotification('Enter height & weight','error');return;}
var bmi=w/(h*h); var cat,col;
if(bmi<18.5){cat='Underweight';col='#3b82f6';}
else if(bmi<25){cat='Normal weight';col='var(--success)';}
else if(bmi<30){cat='Overweight';col='#f59e0b';}
else{cat='Obese';col='var(--danger)';}
var pct=Math.min(100,Math.max(0,((bmi-10)/40)*100));
document.getElementById('bmiResult').innerHTML='<div style="text-align:center;padding:1rem;background:var(--surface);border-radius:12px;border:1px solid var(--border)"><div style="font-size:3rem;font-weight:900;color:'+col+'">'+bmi.toFixed(1)+'</div><div style="font-size:1rem;font-weight:700;color:'+col+'">'+cat+'</div><div style="margin:1rem 0;background:var(--border);border-radius:99px;height:10px"><div style="width:'+pct+'%;height:100%;border-radius:99px;background:'+col+'"></div></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.25rem;font-size:.7rem;color:var(--text-muted)"><div>&lt;18.5<br>Under</div><div>18.5–25<br>Normal</div><div>25–30<br>Over</div><div>&gt;30<br>Obese</div></div></div>';
if(age&&age<18){document.getElementById('bmiResult').insertAdjacentHTML('beforeend','<p style="font-size:.82rem;margin-top:.75rem;color:var(--text-muted)">Note: these categories are for adults. For children and teenagers, BMI is judged against age- and sex-based percentile charts, so please ask a doctor or school health service.</p>');}
showNotification('Calculated!');
}
// ===== CALORIE CALCULATOR =====
function execCalorie() {
var age=parseInt(document.getElementById('calAge').value), gender=document.getElementById('calGender').value, w=parseFloat(document.getElementById('calWeight').value), h=parseFloat(document.getElementById('calHeight').value), act=parseFloat(document.getElementById('calActivity').value);
if(!age||!w||!h){showNotification('Enter all fields','error');return;}
var bmr=gender==='male'?(10*w)+(6.25*h)-(5*age)+5:(10*w)+(6.25*h)-(5*age)-161;
var tdee=bmr*act;
document.getElementById('calResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">BMR (Base)</p><p style="font-size:1.4rem;font-weight:800;color:var(--text)">'+Math.round(bmr)+'</p><p style="font-size:.75rem;color:var(--text-muted)">cal/day</p></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">TDEE (Maintenance)</p><p style="font-size:1.4rem;font-weight:800;color:var(--primary)">'+Math.round(tdee)+'</p><p style="font-size:.75rem;color:var(--text-muted)">cal/day</p></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">Weight Loss (−500)</p><p style="font-size:1.4rem;font-weight:800;color:var(--danger)">'+Math.round(tdee-500)+'</p><p style="font-size:.75rem;color:var(--text-muted)">cal/day</p></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem;text-align:center"><p style="font-size:.75rem;color:var(--text-muted);margin-bottom:.25rem">Weight Gain (+500)</p><p style="font-size:1.4rem;font-weight:800;color:var(--success)">'+Math.round(tdee+500)+'</p><p style="font-size:.75rem;color:var(--text-muted)">cal/day</p></div></div>';
showNotification('Calculated!');
}
// ===== AGE CALCULATOR =====
function execAge() {
var dob=new Date(document.getElementById('ageDob').value), target=document.getElementById('ageTarget').value?new Date(document.getElementById('ageTarget').value):new Date();
if(!document.getElementById('ageDob').value){showNotification('Enter date of birth','error');return;}
var years=target.getFullYear()-dob.getFullYear(), months=target.getMonth()-dob.getMonth(), days=target.getDate()-dob.getDate();
if(days<0){months--;days+=new Date(target.getFullYear(),target.getMonth(),0).getDate();}
if(months<0){years--;months+=12;}
var totalDays=Math.floor((target-dob)/86400000);
document.getElementById('ageResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;text-align:center"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:2rem;font-weight:900;color:var(--primary)">'+years+'</div><div style="font-size:.78rem;color:var(--text-muted)">Years</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:2rem;font-weight:900;color:var(--text)">'+months+'</div><div style="font-size:.78rem;color:var(--text-muted)">Months</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:2rem;font-weight:900;color:var(--text)">'+days+'</div><div style="font-size:.78rem;color:var(--text-muted)">Days</div></div></div><p style="margin-top:.75rem;font-size:.85rem;color:var(--text-muted);text-align:center">Total: <strong>'+totalDays.toLocaleString()+' days</strong> lived</p>';
showNotification('Calculated!');
}
// ===== GRADE CALCULATOR =====
function addGradeRow() {
var row=document.createElement('div');row.className='grade-row';row.style='display:grid;grid-template-columns:1fr 80px 80px 28px;gap:0.4rem;margin-bottom:0.4rem';
row.innerHTML='<input placeholder="Subject" style="border:2px solid var(--border);border-radius:8px;padding:.5rem .75rem;background:var(--surface2);color:var(--text);font-family:inherit;font-size:.9rem"><input type="number" placeholder="Score" min="0" max="100" class="g-score" style="border:2px solid var(--border);border-radius:8px;padding:.5rem .5rem;background:var(--surface2);color:var(--text);font-family:inherit;font-size:.9rem;text-align:center"><input type="number" placeholder="Weight" min="0" max="100" value="1" class="g-weight" style="border:2px solid var(--border);border-radius:8px;padding:.5rem .5rem;background:var(--surface2);color:var(--text);font-family:inherit;font-size:.9rem;text-align:center"><button onclick="this.parentNode.remove()" style="border:2px solid var(--danger);border-radius:8px;background:transparent;color:var(--danger);cursor:pointer;font-size:1rem">×</button>';
document.getElementById('gradeRows').appendChild(row);
}
function execGrade() {
var scores=document.querySelectorAll('.g-score'), weights=document.querySelectorAll('.g-weight');
var total=0,totalW=0;
for(var i=0;i<scores.length;i++){var s=parseFloat(scores[i].value),w=parseFloat(weights[i].value)||1;if(!isNaN(s)){total+=s*w;totalW+=w;}}
if(!totalW){showNotification('Enter scores','error');return;}
var avg=total/totalW;
var letter=avg>=90?'A+':avg>=85?'A':avg>=80?'A-':avg>=77?'B+':avg>=73?'B':avg>=70?'B-':avg>=67?'C+':avg>=63?'C':avg>=60?'C-':avg>=57?'D+':avg>=53?'D':'F';
var gpa=avg>=90?4.0:avg>=85?3.7:avg>=80?3.3:avg>=77?3.0:avg>=73?2.7:avg>=70?2.3:avg>=67?2.0:avg>=63?1.7:avg>=60?1.3:avg>=57?1.0:avg>=53?0.7:0.0;
document.getElementById('gradeResult').innerHTML='<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.5rem"><div style="font-size:3rem;font-weight:900;color:var(--primary)">'+avg.toFixed(1)+'%</div><div style="font-size:1.5rem;font-weight:800;color:var(--text)">Grade: '+letter+'</div><div style="font-size:1.1rem;color:var(--text-muted)">GPA: '+gpa.toFixed(1)+'</div></div>';
showNotification('Calculated!');
}
// ===== UNIT CONVERSION ENGINE =====
var _convRates = {
len:{m:1,km:0.001,cm:100,mm:1000,mi:0.000621371,yd:1.09361,ft:3.28084,in:39.3701,nm:0.000539957},
wgt:{kg:1,lb:2.20462,g:1000,mg:1e6,oz:35.274,t:0.001,st:0.157473},
tim:{s:1,min:1/60,h:1/3600,d:1/86400,wk:1/604800,mo:1/2592000,yr:1/31536000,ms:1000},
dat:{B:1,KB:1/1024,MB:1/1048576,GB:1/1073741824,TB:1/1099511627776,PB:1/1.126e15,bit:8,'Kbit':8/1024,'Mbit':8/1048576},
spd:{mph:1,kmh:1.60934,ms:0.44704,kn:0.868976,fts:1.46667,mach:0.00130332},
area:{m2:1,km2:1e-6,cm2:1e4,mm2:1e6,ha:1e-4,ac:0.000247105,ft2:10.7639,in2:1550,mi2:3.861e-7},
vol:{L:1,mL:1000,m3:0.001,cm3:1000,gal:0.264172,qt:1.05669,pt:2.11338,floz:33.814,cup:4.22675,tbsp:67.628,tsp:202.884}
};
function execConvert(type) {
var val=parseFloat(document.getElementById(type+'Val').value), from=document.getElementById(type+'From').value, to=document.getElementById(type+'To').value;
var r=document.getElementById(type+'Result');
if(isNaN(val)){r.innerHTML='';return;}
var rates=_convRates[type];
var inBase=val/rates[from], result=inBase*rates[to];
var formatted=result>1e9?result.toExponential(4):parseFloat(result.toPrecision(8)).toString();
r.innerHTML='<p style="font-size:1.3rem;font-weight:800;color:var(--primary)">'+val+' '+from+' = <strong>'+formatted+'</strong> '+to+'</p>';
}
// ===== TEMPERATURE CONVERTER =====
function execTempConv() {
var val=parseFloat(document.getElementById('tmpVal').value), from=document.getElementById('tmpFrom').value;
if(isNaN(val)){showNotification('Enter value','error');return;}
var c,f,k;
if(from==='C'){c=val;f=c*9/5+32;k=c+273.15;}
else if(from==='F'){f=val;c=(f-32)*5/9;k=c+273.15;}
else{k=val;c=k-273.15;f=c*9/5+32;}
document.getElementById('tmpResult').innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;text-align:center"><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--primary)">'+c.toFixed(2)+'°</div><div style="font-size:.78rem;color:var(--text-muted)">Celsius</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">'+f.toFixed(2)+'°</div><div style="font-size:.78rem;color:var(--text-muted)">Fahrenheit</div></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1rem"><div style="font-size:1.4rem;font-weight:800;color:var(--text)">'+k.toFixed(2)+'</div><div style="font-size:.78rem;color:var(--text-muted)">Kelvin</div></div></div>';
showNotification('Converted!');
}
// ===== CSS MINIFIER =====
function execCSSMinify() {
var input=document.getElementById('cssInput').value;
if(!input){showNotification('Enter CSS','error');return;}
var min=input.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s*([{};,>])\s*/g,'$1').replace(/:\s+/g,':').replace(/;\}/g,'}').replace(/\s+/g,' ').trim();
displayTextResult('cssResult','Minified CSS ('+input.length+' → '+min.length+' chars, '+Math.round((1-min.length/input.length)*100)+'% smaller):',min);
showNotification('Minified!');
}
function execCSSBeautify() {
var input=document.getElementById('cssInput').value;
if(!input){showNotification('Enter CSS','error');return;}
var out=input.replace(/\{/g,' {\n  ').replace(/;/g,';\n  ').replace(/\}/g,'\n}\n').replace(/,\s*/g,',\n').replace(/\n  \n/g,'\n').replace(/  \}/g,'}').trim();
displayTextResult('cssResult','Beautified CSS:',out);
showNotification('Done!');
}
// ===== JS MINIFIER =====
function execJSMinify() {
var input=document.getElementById('jsMinInput').value;
if(!input){showNotification('Enter JavaScript','error');return;}
// Tokenize so we never touch the *inside* of strings/template literals/comments —
// the old version used a single blind regex that corrupted any code containing
// URLs, strings with punctuation, or comment-like text inside strings.
var tokens = input.match(/`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[^`"'\/]+|\/(?![*\/])/g) || [];
var out = '';
tokens.forEach(function(tok){
  var c = tok.charAt(0);
  if (c === '"' || c === "'" || c === '`') {
    out += tok;
  } else if (tok.slice(0,2) === '//' || tok.slice(0,2) === '/*') {
    out += ' ';
  } else {
    out += tok.replace(/([+\-])[ \t]+(?=[+\-])/g,'$1\u0001').replace(/\s*([=+\-*\/&|!<>{}();,:\[\]?])\s*/g,'$1').replace(/[ \t]+/g,' ').replace(/\n+/g,'\n').replace(/\u0001/g,' ');
  }
});
out = out.replace(/\n{2,}/g,'\n').trim();
displayTextResult('jsMinResult','Minified JS ('+input.length+' → '+out.length+' chars):',out);
showNotification('Minified!');
}
// ===== XML FORMATTER =====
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
function execCSVtoJSON() {
var input=document.getElementById('csvInput').value.trim();
var delim=document.getElementById('csvDelim').value;
if(!input){showNotification('Enter CSV','error');return;}
try{
var lines=input.split('\n').filter(function(l){return l.trim();});
var headers=lines[0].split(delim).map(function(h){return h.trim().replace(/^"|"$/g,'');});
var result=lines.slice(1).map(function(line){
var vals=line.split(delim).map(function(v){return v.trim().replace(/^"|"$/g,'');});
var obj={};headers.forEach(function(h,i){obj[h]=vals[i]||'';});return obj;
});
displayTextResult('csvResult','JSON Output:',JSON.stringify(result,null,2));
showNotification('Converted!');
}catch(e){showNotification('Error: '+e.message,'error');}
}
// ===== JSON TO CSV =====
function execJSONtoCSV() {
var input=document.getElementById('jtcInput').value.trim();
if(!input){showNotification('Enter JSON','error');return;}
try{
var data=JSON.parse(input);
if(!Array.isArray(data)){showNotification('JSON must be an array','error');return;}
var headers=Object.keys(data[0]);
var csv=[headers.join(',')];
data.forEach(function(row){csv.push(headers.map(function(h){var v=row[h]===undefined?'':String(row[h]);return v.includes(',')? '"'+v+'"':v;}).join(','));});
displayTextResult('jtcResult','CSV Output:',csv.join('\n'));
showNotification('Converted!');
}catch(e){showNotification('Invalid JSON: '+e.message,'error');}
}
// ===== IP LOOKUP =====
function execIPLookup() {
var ip=document.getElementById('ipInput').value.trim();
var r=document.getElementById('ipResult');
r.innerHTML='<p style="color:var(--text-muted)">🔍 Looking up...</p>';
function renderIP(d){
r.innerHTML='<div style="display:grid;gap:.4rem">'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">IP</span><strong>'+(d.ip||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Country</span><strong>'+(d.country_name||d.country||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Region</span><strong>'+(d.region||d.region_name||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">City</span><strong>'+(d.city||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">ISP / Org</span><strong>'+(d.org||d.asn||d.isp||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Timezone</span><strong>'+(d.timezone||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Latitude</span><strong>'+(d.latitude||'—')+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Longitude</span><strong>'+(d.longitude||'—')+'</strong></div>'+
'</div>';showNotification('Done!');
}
function tryFallback(){
fetch('https://ipwho.is/'+(ip||'json'))
.then(function(res){return res.json();})
.then(function(d){if(d.success!==false){renderIP(d);}else{r.innerHTML='<p style="color:var(--danger)">Failed to lookup IP. Please try again.</p>';}})
.catch(function(){r.innerHTML='<p style="color:var(--danger)">Failed to lookup IP. Both services unavailable. Please try again later.</p>';});
}
fetch('https://ipapi.co/'+(ip||'json')+'/json/')
.then(function(res){if(!res.ok)throw new Error('API error');return res.json();})
.then(function(d){if(d.error)throw new Error(d.reason||'API error');renderIP(d);})
.catch(function(){tryFallback();});
}
// ===== USER AGENT PARSER =====
function execUAParser() {
var ua=document.getElementById('uaInput').value||navigator.userAgent;
if(!ua){document.getElementById('uaInput').value=navigator.userAgent;return;}
var browser='Unknown',os='Unknown',device='Desktop';
if(/Firefox\/(\d+)/.test(ua))browser='Firefox '+RegExp.$1;
else if(/Chrome\/(\d+)/.test(ua)&&!/Chromium|Edg/.test(ua))browser='Chrome '+RegExp.$1;
else if(/Edg\/(\d+)/.test(ua))browser='Edge '+RegExp.$1;
else if(/Safari\/(\d+)/.test(ua)&&!/Chrome/.test(ua))browser='Safari';
else if(/OPR\/(\d+)/.test(ua)||/Opera\/(\d+)/.test(ua))browser='Opera';
if(/Windows NT 10\.0/.test(ua))os='Windows 10/11';
else if(/Windows NT 6\.3/.test(ua))os='Windows 8.1';
else if(/Windows NT 6\.1/.test(ua))os='Windows 7';
else if(/Mac OS X/.test(ua))os='macOS';
else if(/Android (\d+)/.test(ua))os='Android '+RegExp.$1;
else if(/iPhone OS (\d+)/.test(ua))os='iOS '+RegExp.$1;
else if(/Linux/.test(ua))os='Linux';
if(/Mobile|Android|iPhone|iPad/.test(ua))device=/iPad/.test(ua)?'Tablet':'Mobile';
document.getElementById('uaResult').innerHTML='<div style="display:grid;gap:.4rem">'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Browser</span><strong>'+browser+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Operating System</span><strong>'+os+'</strong></div>'+
'<div style="display:flex;justify-content:space-between;padding:.5rem;background:var(--surface2);border-radius:6px"><span style="color:var(--text-muted)">Device Type</span><strong>'+device+'</strong></div>'+
'</div><details style="margin-top:.75rem"><summary style="cursor:pointer;font-size:.82rem;color:var(--text-muted)">Raw UA String</summary><p style="font-family:monospace;font-size:.75rem;word-break:break-all;margin-top:.5rem;color:var(--text-muted)">'+ua+'</p></details>';
showNotification('Parsed!');
}
// ===== META TAG GENERATOR =====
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
function loadImgPreview(inputId,previewId) {
var f=document.getElementById(inputId).files[0];
if(!f)return;
var prev=document.getElementById(previewId);
if(prev){var r=new FileReader();r.onload=function(e){prev.src=e.target.result;prev.style.display='block';};r.readAsDataURL(f);}
}
function getCanvasFromImgInput(inputId,cb) {
var f=document.getElementById(inputId).files[0];
if(!f){showNotification('Upload an image','error');return;}
var r=new FileReader();r.onload=function(e){var img=new Image();img.onload=function(){cb(img,f);};img.src=e.target.result;};r.readAsDataURL(f);
}
// ===== FREE METADATA CLEANER =====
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
function ntEl(id){return document.getElementById(id);}
function ntEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function ntNotify(msg,type){try{if(typeof showNotification==='function')showNotification(msg,type);}catch(e){}}
function ntCopy(id){
var el=ntEl(id);if(!el)return;
var t=(el.tagName==='TEXTAREA'||el.tagName==='INPUT')?el.value:(el.innerText||el.textContent);
if(!t){ntNotify('Nothing to copy','error');return;}
function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ntNotify('Copied!');}catch(e){ntNotify('Copy failed','error');}document.body.removeChild(ta);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ntNotify('Copied!');},fb);}else{fb();}
}
function ntDownload(name,text,mime){
var b=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;
document.body.appendChild(a);a.click();
setTimeout(function(){URL.revokeObjectURL(a.href);if(a.parentNode)a.parentNode.removeChild(a);},500);
}
function ntDownloadId(id,name){var el=ntEl(id);if(!el||!el.value){ntNotify('Nothing to download','error');return;}ntDownload(name,el.value);}
function ntLoadScript(url){
window._ntScripts=window._ntScripts||{};
if(window._ntScripts[url])return window._ntScripts[url];
window._ntScripts[url]=new Promise(function(res,rej){
var s=document.createElement('script');s.src=url;s.async=true;
s.onload=function(){res();};
s.onerror=function(){delete window._ntScripts[url];rej(new Error('Could not load '+url));};
document.head.appendChild(s);
});
return window._ntScripts[url];
}
function ntFmt(n){return Number(n).toLocaleString('en-US');}
function ntCard(label,val){return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.8rem .5rem;text-align:center"><div style="font-size:1.25rem;font-weight:800;color:var(--primary);word-break:break-word">'+val+'</div><div style="font-size:.76rem;color:var(--text-muted);margin-top:.15rem">'+label+'</div></div>';}
function ntGrid(cards){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem;margin-top:.75rem">'+cards.join('')+'</div>';}
function ntBig(text,sub){return '<div style="text-align:center;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem .75rem"><div style="font-size:1.6rem;font-weight:800;color:var(--primary);line-height:1.3">'+text+'</div>'+(sub?'<div style="font-size:.85rem;color:var(--text-muted);margin-top:.35rem">'+sub+'</div>':'')+'</div>';}
function ntMsg(text){return '<p style="margin:0;color:var(--text-muted);font-size:.9rem">'+text+'</p>';}
// ----- date helpers (all UTC so daylight saving never shifts a day) -----
function ntISO(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd;}
function ntD(s){var p=String(s).split('-');if(p.length!==3)return null;var y=+p[0],m=+p[1]-1,d=+p[2];if(isNaN(y)||isNaN(m)||isNaN(d))return null;return new Date(Date.UTC(y,m,d));}
function ntLeap(y){return (y%4===0&&y%100!==0)||y%400===0;}
function ntDim(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate();}
function ntYMD(a,b){
var y=b.getUTCFullYear()-a.getUTCFullYear(),m=b.getUTCMonth()-a.getUTCMonth(),d=b.getUTCDate()-a.getUTCDate();
if(d<0){m--;var pm=b.getUTCMonth()-1,py=b.getUTCFullYear();if(pm<0){pm=11;py--;}d+=ntDim(py,pm);}
if(m<0){y--;m+=12;}
return {y:y,m:m,d:d};
}
function ntPlural(n,w){return n+' '+w+(n===1?'':'s');}
function ntLong(ms){return new Date(ms).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});}
function ntBday(year,m,d){if(m===1&&d===29&&!ntLeap(year))d=28;return Date.UTC(year,m,d);}
// ===== AGE CALCULATOR =====
function ntAge(){
var out=ntEl('ageResult');
var bs=ntEl('ageDob').value,ts=ntEl('ageOn').value;
if(!ts){var n=new Date();ts=ntISO(n);ntEl('ageOn').value=ts;}
if(!bs){out.innerHTML=ntMsg('Please choose a date of birth.');return;}
var A=ntD(bs),B=ntD(ts);
if(!A||!B){out.innerHTML=ntMsg('Please enter valid dates.');return;}
if(B<A){out.innerHTML=ntMsg('The date of birth is after the "age at" date. Please check both dates.');return;}
var r=ntYMD(A,B);
var days=Math.round((B-A)/864e5);
var by=B.getUTCFullYear(),am=A.getUTCMonth(),ad=A.getUTCDate();
var nb=ntBday(by,am,ad);
if(nb<B.getTime())nb=ntBday(by+1,am,ad);
var to=Math.round((nb-B.getTime())/864e5);
var line=to===0?'Today is the birthday! 🎉':'Next birthday in <b>'+ntPlural(to,'day')+'</b> ('+ntLong(nb)+')';
out.innerHTML=ntBig(ntPlural(r.y,'year')+', '+ntPlural(r.m,'month')+', '+ntPlural(r.d,'day'),'Born on '+ntLong(A.getTime()))+
ntGrid([ntCard('Total months',ntFmt(r.y*12+r.m)),ntCard('Total weeks',ntFmt(Math.floor(days/7))),ntCard('Total days',ntFmt(days)),ntCard('Total hours',ntFmt(days*24)),ntCard('Total minutes',ntFmt(days*1440))])+
'<p style="margin:.9rem 0 0;font-size:.9rem;color:var(--text)">'+line+'</p>'+
(am===1&&ad===29?'<p style="margin:.4rem 0 0;font-size:.8rem;color:var(--text-muted)">Born on 29 February: in non-leap years the birthday is counted on 28 February.</p>':'');
}
function ntAgeToday(){ntEl('ageOn').value=ntISO(new Date());ntAge();}
// ===== DATE DIFFERENCE + ADD DAYS =====
function ntWeekendSet(v){return v==='fri-sat'?[5,6]:(v==='none'?[]:[6,0]);}
function ntDiff(){
var out=ntEl('ddResult');
var a=ntEl('ddStart').value,b=ntEl('ddEnd').value;
if(!a||!b){out.innerHTML=ntMsg('Choose both a start date and an end date.');return;}
var A=ntD(a),B=ntD(b);
if(!A||!B){out.innerHTML=ntMsg('Please enter valid dates.');return;}
var swapped=false;
if(B<A){var t=A;A=B;B=t;swapped=true;}
var inc=ntEl('ddInclude').checked;
var endForYMD=inc?new Date(B.getTime()+864e5):B;
var r=ntYMD(A,endForYMD);
var days=Math.round((B-A)/864e5)+(inc?1:0);
var wk=ntWeekendSet(ntEl('ddWeekend').value);
var biz=0,last=Math.round((B-A)/864e5);
for(var i=0;i<=last;i++){
if(i===last&&!inc)break;
var wd=new Date(A.getTime()+i*864e5).getUTCDay();
if(wk.indexOf(wd)<0)biz++;
}
var weeks=Math.floor(days/7),rem=days%7;
out.innerHTML=ntBig(ntPlural(r.y,'year')+', '+ntPlural(r.m,'month')+', '+ntPlural(r.d,'day'),ntFmt(days)+' days in total'+(inc?' (end date included)':''))+
ntGrid([ntCard('Total days',ntFmt(days)),ntCard('Weeks and days',ntFmt(weeks)+'w '+rem+'d'),ntCard('Total hours',ntFmt(days*24)),ntCard('Working days',ntFmt(biz)),ntCard('Weekend / off days',ntFmt(days-biz))])+
'<p style="margin:.9rem 0 0;font-size:.85rem;color:var(--text-muted)">From '+ntLong(A.getTime())+' to '+ntLong(B.getTime())+(swapped?' (the dates were swapped so the result is positive)':'')+'. Public holidays are not excluded from working days.</p>';
}
function ntAddMonths(d,n){
var y=d.getUTCFullYear(),m=d.getUTCMonth()+n,day=d.getUTCDate();
y+=Math.floor(m/12);m=((m%12)+12)%12;
var dim=ntDim(y,m);if(day>dim)day=dim;
return Date.UTC(y,m,day);
}
function ntAdd(){
var out=ntEl('adResult');
var s=ntEl('adStart').value,n=parseInt(ntEl('adN').value,10),u=ntEl('adUnit').value,sign=ntEl('adDir').value==='sub'?-1:1;
if(!s||isNaN(n)){out.innerHTML=ntMsg('Choose a start date and enter a number.');return;}
var A=ntD(s);if(!A){out.innerHTML=ntMsg('Please enter a valid date.');return;}
n=n*sign;var ms;
if(u==='days')ms=A.getTime()+n*864e5;
else if(u==='weeks')ms=A.getTime()+n*7*864e5;
else if(u==='months')ms=ntAddMonths(A,n);
else ms=ntAddMonths(A,n*12);
out.innerHTML=ntBig(ntLong(ms),ntLong(A.getTime())+(sign>0?' + ':' − ')+Math.abs(n)+' '+u+' ('+new Date(ms).toISOString().slice(0,10)+')');
}

// ===== UNIT CONVERTER (incl. Bangladesh land and weight units) =====
var _ntU={"length": {"name": "Length / Distance", "def": ["m", "ft"], "u": {"m": ["Metre (m)", 1], "km": ["Kilometre (km)", 1000], "cm": ["Centimetre (cm)", 0.01], "mm": ["Millimetre (mm)", 0.001], "in": ["Inch (in)", 0.0254], "ft": ["Foot (ft)", 0.3048], "yd": ["Yard / Goj (yd)", 0.9144], "mi": ["Mile (mi)", 1609.344], "nmi": ["Nautical mile", 1852], "hat": ["Hat / Cubit (18 in)", 0.4572]}}, "weight": {"name": "Weight / Mass", "def": ["kg", "lb"], "u": {"kg": ["Kilogram (kg)", 1], "g": ["Gram (g)", 0.001], "mg": ["Milligram (mg)", 1e-06], "t": ["Tonne (metric ton)", 1000], "qt": ["Quintal (100 kg)", 100], "lb": ["Pound (lb)", 0.45359237], "oz": ["Ounce (oz)", 0.028349523125], "maund": ["Maund / Mon (40 seer)", 37.32417216], "seer": ["Seer / Ser (80 tola)", 0.9331043], "tola": ["Tola / Bhori", 0.0116638038], "chhatak": ["Chhatak (1/16 seer)", 0.05831902]}}, "area": {"name": "Area (with land units)", "def": ["katha", "sqft"], "u": {"sqft": ["Square foot (sq ft)", 0.09290304], "sqm": ["Square metre (sq m)", 1], "sqin": ["Square inch", 0.00064516], "sqyd": ["Square yard (sq yd)", 0.83612736], "sqkm": ["Square kilometre", 1000000], "ha": ["Hectare", 10000], "acre": ["Acre", 4046.8564224], "sqmi": ["Square mile", 2589988.110336], "katha": ["Katha (see size box)", 66.8901888], "bigha": ["Bigha (20 katha)", 1337.803776], "decimal": ["Decimal / Shotok (1/100 acre)", 40.468564224]}}, "temp": {"name": "Temperature", "def": ["c", "f"], "u": {"c": ["Celsius (°C)", 1], "f": ["Fahrenheit (°F)", 1], "k": ["Kelvin (K)", 1]}}, "volume": {"name": "Volume / Capacity", "def": ["l", "usgal"], "u": {"l": ["Litre (L)", 1], "ml": ["Millilitre (mL)", 0.001], "m3": ["Cubic metre (m³)", 1000], "cm3": ["Cubic centimetre (cm³)", 0.001], "usgal": ["US gallon", 3.785411784], "ukgal": ["UK gallon", 4.54609], "usfloz": ["US fluid ounce", 0.0295735295625], "ft3": ["Cubic foot (ft³)", 28.316846592]}}};
function ntUcKatha(){var k=parseFloat(ntEl('ucKatha')&&ntEl('ucKatha').value);return (k>0)?k:720;}
function ntUcFactor(cat,u){
if(cat==='area'){var sq=0.09290304;if(u==='katha')return ntUcKatha()*sq;if(u==='bigha')return 20*ntUcKatha()*sq;}
return _ntU[cat].u[u][1];
}
function ntUcConv(cat,v,from,to){
if(cat==='temp'){
var c=from==='c'?v:(from==='f'?(v-32)*5/9:v-273.15);
return to==='c'?c:(to==='f'?c*9/5+32:c+273.15);
}
return v*ntUcFactor(cat,from)/ntUcFactor(cat,to);
}
function ntUcFmt(x){
if(!isFinite(x))return '—';
if(x===0)return '0';
var a=Math.abs(x);
if(a>=1e15||a<1e-9)return x.toExponential(6);
return x.toLocaleString('en-US',{maximumSignificantDigits:10});
}
function ntUcFill(sel,cat,pick){
var h='',u=_ntU[cat].u;
for(var k in u){h+='<option value="'+k+'"'+(k===pick?' selected':'')+'>'+u[k][0]+'</option>';}
sel.innerHTML=h;
}
function ntUcCat(){
var cat=ntEl('ucCat').value;
ntUcFill(ntEl('ucFrom'),cat,_ntU[cat].def[0]);
ntUcFill(ntEl('ucTo'),cat,_ntU[cat].def[1]);
ntEl('ucKathaWrap').style.display=cat==='area'?'block':'none';
ntUcCalc();
}
function ntUcSwap(){
var a=ntEl('ucFrom'),b=ntEl('ucTo'),t=a.value;a.value=b.value;b.value=t;ntUcCalc();
}
function ntUcCalc(){
var out=ntEl('ucResult'),all=ntEl('ucAll');
var cat=ntEl('ucCat').value,raw=ntEl('ucValue').value;
var v=parseFloat(raw);
if(raw===''||isNaN(v)){out.innerHTML=ntMsg('Enter a value to convert.');all.innerHTML='';return;}
var f=ntEl('ucFrom').value,t=ntEl('ucTo').value,U=_ntU[cat].u;
var r=ntUcConv(cat,v,f,t);
out.innerHTML=ntBig(ntUcFmt(v)+' '+U[f][0].replace(/ \(.*$/,'')+' = '+ntUcFmt(r)+' '+U[t][0].replace(/ \(.*$/,''),'1 '+U[f][0].replace(/ \(.*$/,'')+' = '+ntUcFmt(ntUcConv(cat,1,f,t))+' '+U[t][0].replace(/ \(.*$/,''));
var cards=[];
for(var k in U){if(k===f)continue;cards.push(ntCard(U[k][0],ntUcFmt(ntUcConv(cat,v,f,k))));}
all.innerHTML='<p style="margin:1rem 0 0;font-size:.85rem;font-weight:600;color:var(--text)">'+ntUcFmt(v)+' '+U[f][0]+' in other units</p>'+ntGrid(cards);
}
// ===== CGPA / GPA CALCULATOR =====
var _ntG={"bd4": {"name": "University 4.00 scale (Bangladesh UGC style)", "max": 4.0, "grades": [["A+", 4.0], ["A", 3.75], ["A-", 3.5], ["B+", 3.25], ["B", 3.0], ["B-", 2.75], ["C+", 2.5], ["C", 2.25], ["D", 2.0], ["F", 0.0]], "note": "Common Bangladesh university scale: A+ = 4.00 (80% and above) down to D = 2.00 and F = 0. Your university may use slightly different marks ranges or grade names, so always match the scale printed on your transcript."}, "bd5": {"name": "SSC / HSC 5.00 scale (Bangladesh boards)", "max": 5.0, "grades": [["A+", 5.0], ["A", 4.0], ["A-", 3.5], ["B", 3.0], ["C", 2.0], ["D", 1.0], ["F", 0.0]], "note": "Board GPA: A+ = 5, A = 4, A- = 3.5, B = 3, C = 2, D = 1, F = 0. A subject marked as 4th subject adds only its points above 2.00. Any F in a compulsory subject means fail."}, "us4": {"name": "US style 4.0 scale (with plus and minus)", "max": 4.0, "grades": [["A", 4.0], ["A-", 3.7], ["B+", 3.3], ["B", 3.0], ["B-", 2.7], ["C+", 2.3], ["C", 2.0], ["C-", 1.7], ["D+", 1.3], ["D", 1.0], ["F", 0.0]], "note": "Typical US 4.0 scale. Some universities use A+ = 4.0 or different minus values, so check your own grading policy."}};
function ntCgGradeOptions(scale,sel){
var g=_ntG[scale].grades,old=sel.value,h='<option value="">Grade</option>';
for(var i=0;i<g.length;i++){h+='<option value="'+g[i][1]+'">'+g[i][0]+' ('+g[i][1].toFixed(2)+')</option>';}
sel.innerHTML=h;
if(old)sel.value=old;
}
function ntCgScale(){
var s=ntEl('cgScale').value,rows=ntEl('cgRows').querySelectorAll('.cg-row');
for(var i=0;i<rows.length;i++){
var sel=rows[i].querySelector('.cg-grade');sel.value='';sel.innerHTML='';
ntCgGradeOptions(s,sel);
rows[i].querySelector('.cg-credit').style.display=s==='bd5'?'none':'block';
rows[i].querySelector('.cg-fourth').style.display=s==='bd5'?'inline-flex':'none';
rows[i].querySelector('.cg-4').checked=false;
}
ntEl('cgPrev').style.display=s==='bd5'?'none':'block';
ntEl('cgNote').innerHTML=_ntG[s].note;
ntEl('cgResult').innerHTML='';
}
function ntCgAdd(){
var c=ntEl('cgRows'),rows=c.querySelectorAll('.cg-row');
var n=rows[rows.length-1].cloneNode(true);
n.querySelector('.cg-name').value='';
n.querySelector('.cg-grade').value='';
n.querySelector('.cg-4').checked=false;
c.appendChild(n);
}
function ntCgDel(btn){
var c=ntEl('cgRows'),rows=c.querySelectorAll('.cg-row');
if(rows.length<=1){ntNotify('Keep at least one row','error');return;}
var r=btn;while(r&&!(r.className&&String(r.className).indexOf('cg-row')>=0))r=r.parentNode;
if(r)c.removeChild(r);
}
function ntCgLetter5(g){return g>=5?'A+':g>=4?'A':g>=3.5?'A-':g>=3?'B':g>=2?'C':g>=1?'D':'F';}
function ntCgCalc(){
var out=ntEl('cgResult'),s=ntEl('cgScale').value;
var rows=ntEl('cgRows').querySelectorAll('.cg-row');
if(s==='bd5'){
var sum=0,n=0,fail=false,fourth=null,used=0;
for(var i=0;i<rows.length;i++){
var gv=rows[i].querySelector('.cg-grade').value;if(gv==='')continue;
var gp=parseFloat(gv);
if(rows[i].querySelector('.cg-4').checked&&fourth===null){fourth=gp;continue;}
sum+=gp;n++;if(gp===0)fail=true;
}
if(!n){out.innerHTML=ntMsg('Select a grade for at least one subject.');return;}
if(fail){out.innerHTML=ntBig('GPA 0.00 (Fail)','At least one compulsory subject has grade F, so the result is a fail.');return;}
var extra=fourth!==null?Math.max(0,fourth-2):0;
var gpa=Math.min(5,(sum+extra)/n);
var plain=Math.min(5,sum/n);
out.innerHTML=ntBig('GPA '+gpa.toFixed(2)+' ('+ntCgLetter5(gpa)+')',n+' compulsory subject'+(n===1?'':'s')+(fourth!==null?', 4th subject adds '+extra.toFixed(2)+' (points above 2.00)':', no 4th subject'))+
ntGrid([ntCard('GPA without 4th subject',plain.toFixed(2)),ntCard('Total grade points',(sum+extra).toFixed(2)),ntCard('Subjects counted',String(n))]);
return;
}
var pts=0,cr=0,cnt=0;
for(var j=0;j<rows.length;j++){
var g=rows[j].querySelector('.cg-grade').value,c=parseFloat(rows[j].querySelector('.cg-credit').value);
if(g===''||isNaN(c)||c<=0)continue;
pts+=parseFloat(g)*c;cr+=c;cnt++;
}
if(!cnt){out.innerHTML=ntMsg('Enter credits and choose a grade for at least one course.');return;}
var term=pts/cr,cards=[ntCard('Courses counted',String(cnt)),ntCard('Total credits',String(+cr.toFixed(2))),ntCard('Total grade points',pts.toFixed(2))];
var html=ntBig('GPA '+term.toFixed(2),'for the courses entered (out of '+_ntG[s].max.toFixed(2)+')');
var pc=parseFloat(ntEl('cgPrevC').value),pr=parseFloat(ntEl('cgPrevCr').value);
if(!isNaN(pc)&&!isNaN(pr)&&pr>0){
var cum=(pc*pr+term*cr)/(pr+cr);
html+='<div style="height:.6rem"></div>'+ntBig('Cumulative CGPA '+cum.toFixed(2),'previous '+pc.toFixed(2)+' over '+pr+' credits + these '+(+cr.toFixed(2))+' credits');
}
out.innerHTML=html+ntGrid(cards);
}
// ===== NUMBER TO WORDS (English + Bangla) =====
var _nwO=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var _nwT=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
var _nwB=['শূন্য','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়','দশ','এগারো','বারো','তেরো','চৌদ্দ','পনেরো','ষোল','সতেরো','আঠারো','ঊনিশ','বিশ','একুশ','বাইশ','তেইশ','চব্বিশ','পঁচিশ','ছাব্বিশ','সাতাশ','আটাশ','ঊনত্রিশ','ত্রিশ','একত্রিশ','বত্রিশ','তেত্রিশ','চৌত্রিশ','পঁয়ত্রিশ','ছত্রিশ','সাঁইত্রিশ','আটত্রিশ','ঊনচল্লিশ','চল্লিশ','একচল্লিশ','বিয়াল্লিশ','তেতাল্লিশ','চুয়াল্লিশ','পঁয়তাল্লিশ','ছেচল্লিশ','সাতচল্লিশ','আটচল্লিশ','ঊনপঞ্চাশ','পঞ্চাশ','একান্ন','বাহান্ন','তিপ্পান্ন','চুয়ান্ন','পঞ্চান্ন','ছাপ্পান্ন','সাতান্ন','আটান্ন','ঊনষাট','ষাট','একষট্টি','বাষট্টি','তেষট্টি','চৌষট্টি','পঁয়ষট্টি','ছেষট্টি','সাতষট্টি','আটষট্টি','ঊনসত্তর','সত্তর','একাত্তর','বাহাত্তর','তিয়াত্তর','চুয়াত্তর','পঁচাত্তর','ছিয়াত্তর','সাতাত্তর','আটাত্তর','ঊনআশি','আশি','একাশি','বিরাশি','তিরাশি','চুরাশি','পঁচাশি','ছিয়াশি','সাতাশি','অষ্টাশি','ঊননব্বই','নব্বই','একানব্বই','বিরানব্বই','তিরানব্বই','চুরানব্বই','পঁচানব্বই','ছিয়ানব্বই','সাতানব্বই','আটানব্বই','নিরানব্বই'];
var _nwCur={
none:{en:['',''],es:['',''],bn:['',''],bs:['','']},
BDT:{en:['Taka','Taka'],es:['Paisa','Paisa'],bn:['টাকা',''],bs:['পয়সা','']},
INR:{en:['Rupee','Rupees'],es:['Paisa','Paise'],bn:['রুপি',''],bs:['পয়সা','']},
USD:{en:['Dollar','Dollars'],es:['Cent','Cents'],bn:['ডলার',''],bs:['সেন্ট','']},
GBP:{en:['Pound','Pounds'],es:['Penny','Pence'],bn:['পাউন্ড',''],bs:['পেনি','']},
EUR:{en:['Euro','Euros'],es:['Cent','Cents'],bn:['ইউরো',''],bs:['সেন্ট','']}
};
function ntNw99(n){if(n<20)return _nwO[n];var o=n%10,t=_nwT[Math.floor(n/10)];return o?t+'-'+_nwO[o]:t;}
function ntNw999(n,useAnd){var h=Math.floor(n/100),r=n%100,s='';if(h)s=_nwO[h]+' hundred';if(r){if(h)s+=useAnd?' and ':' ';s+=ntNw99(r);}return s;}
function ntNwIntl(n,useAnd){
if(n===0)return 'zero';
var sc=['','thousand','million','billion','trillion','quadrillion'],g=[],i=0;
while(n>0){g.push(n%1000);n=Math.floor(n/1000);}
var parts=[];
for(i=g.length-1;i>=0;i--){
if(g[i]===0)continue;
var w=ntNw999(g[i],useAnd);
if(sc[i])w+=' '+sc[i];
if(i===0&&useAnd&&parts.length&&g[0]<100)w='and '+w;
parts.push(w);
}
return parts.join(' ');
}
function ntNwSA(n,useAnd){
if(n===0)return 'zero';
var parts=[],crore=Math.floor(n/1e7),rest=n%1e7;
if(crore>0)parts.push(ntNwSA(crore,useAnd)+' crore');
var lakh=Math.floor(rest/1e5);rest%=1e5;
if(lakh>0)parts.push(ntNw99(lakh)+' lakh');
var th=Math.floor(rest/1e3);rest%=1e3;
if(th>0)parts.push(ntNw99(th)+' thousand');
if(rest>0){var w=ntNw999(rest,useAnd);if(useAnd&&parts.length&&rest<100)w='and '+w;parts.push(w);}
return parts.join(' ');
}
function ntNwBn999(n){var h=Math.floor(n/100),r=n%100,s='';if(h)s=_nwB[h]+'শত';if(r)s+=(h?' ':'')+_nwB[r];return s;}
function ntNwBn(n){
if(n===0)return _nwB[0];
var parts=[],crore=Math.floor(n/1e7),rest=n%1e7;
if(crore>0)parts.push(ntNwBn(crore)+' কোটি');
var lakh=Math.floor(rest/1e5);rest%=1e5;
if(lakh>0)parts.push(_nwB[lakh]+' লাখ');
var th=Math.floor(rest/1e3);rest%=1e3;
if(th>0)parts.push(_nwB[th]+' হাজার');
if(rest>0)parts.push(ntNwBn999(rest));
return parts.join(' ');
}
function ntNwNorm(s){
var bd='০১২৩৪৫৬৭৮৯';
return String(s).replace(/[০-৯]/g,function(c){return String(bd.indexOf(c));}).replace(/[,\s_]/g,'');
}
function ntToBnDigits(s){return String(s).replace(/[0-9]/g,function(c){return '০১২৩৪৫৬৭৮৯'.charAt(+c);});}
function ntGroupIntl(s){return s.replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function ntGroupSA(s){if(s.length<=3)return s;var l=s.slice(-3),r=s.slice(0,-3);return r.replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+l;}
function ntNwCase(s,mode){
if(mode==='upper')return s.toUpperCase();
if(mode==='lower')return s.toLowerCase();
s=s.toLowerCase();
if(mode==='sentence')return s.charAt(0).toUpperCase()+s.slice(1);
return s.replace(/(^|[\s-])([a-z])/g,function(m,a,b){return a+b.toUpperCase();}).replace(/ And /g,' and ');
}
function ntNwOnCur(){
var c=ntEl('nwCur').value;
if(c==='BDT'||c==='INR')ntEl('nwSys').value='sa';else if(c==='USD'||c==='GBP'||c==='EUR')ntEl('nwSys').value='intl';
ntNumWords();
}
function ntNumWords(){
var out=ntEl('nwResult'),raw=ntEl('nwInput').value;
var s=ntNwNorm(raw);
if(s===''){out.innerHTML=ntMsg('Type a number to see it in words.');return;}
var m=/^(-?)(\d*)(?:\.(\d*))?$/.exec(s);
if(!m||(m[2]===''&&(m[3]===undefined||m[3]===''))){out.innerHTML=ntMsg('Please enter a valid number, for example 1250.50');return;}
var neg=m[1]==='-',ip=(m[2]||'0').replace(/^0+(?=\d)/,''),fp=m[3]||'';
if(ip.length>15){out.innerHTML=ntMsg('This tool handles up to 15 digits before the decimal point.');return;}
var cur=ntEl('nwCur').value,C=_nwCur[cur],lang=ntEl('nwLang').value,sys=ntEl('nwSys').value,useAnd=ntEl('nwAnd').checked,only=ntEl('nwOnly').checked,cas=ntEl('nwCase').value;
var n=parseInt(ip,10),sub=0;
if(cur!=='none'){
var f2=(fp+'00').slice(0,2);sub=parseInt(f2,10);
if(fp.length>2&&fp.charAt(2)>='5'){sub++;if(sub===100){sub=0;n++;}}
if(String(n).length>15){out.innerHTML=ntMsg('This tool handles up to 15 digits before the decimal point.');return;}
}
function en(){
var w=(sys==='sa')?ntNwSA(n,useAnd):ntNwIntl(n,useAnd),t;
if(cur==='none'){
t=w;
if(fp!==''){var d=[];for(var i=0;i<fp.length;i++)d.push(_nwO[+fp.charAt(i)]);t+=' point '+d.join(' ');}
}else{
t=w+' '+(n===1?C.en[0]:C.en[1]);
if(sub>0)t+=' and '+ntNw99(sub)+' '+(sub===1?C.es[0]:C.es[1]);
}
if(neg)t='minus '+t;
t=ntNwCase(t,cas);
if(only&&cur!=='none')t+=cas==='upper'?' ONLY':(cas==='lower'?' only':' Only');
return t;
}
function bn(){
var t;
if(cur==='none'){
t=ntNwBn(n);
if(fp!==''){var d=[];for(var i=0;i<fp.length;i++)d.push(_nwB[+fp.charAt(i)]);t+=' দশমিক '+d.join(' ');}
}else{
t=ntNwBn(n)+' '+C.bn[0];
if(sub>0)t+=' '+_nwB[sub]+' '+C.bs[0];
}
if(neg)t='ঋণাত্মক '+t;
if(only&&cur!=='none')t+=' মাত্র';
return t;
}
var h='';
function block(id,label,text,dir){return '<div style="margin-bottom:.7rem"><div style="font-size:.78rem;font-weight:700;color:var(--text-muted);margin-bottom:.3rem">'+label+'</div><div id="'+id+'" style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.85rem 1rem;font-size:1.02rem;line-height:1.7;color:var(--text);word-break:break-word"'+(dir?' lang="bn"':'')+'>'+ntEsc(text)+'</div><button class="action-btn" style="margin-top:.4rem;padding:.4rem .9rem;font-size:.8rem;width:auto" onclick="ntCopy(\''+id+'\')">Copy</button></div>';}
if(lang==='en'||lang==='both')h+=block('nwEnText','English',en(),false);
if(lang==='bn'||lang==='both')h+=block('nwBnText','বাংলা',bn(),true);
var shownInt=ip.replace(/^0+(?=\d)/,'');
var fmt=(cur!=='none'?shownInt+'.'+(String(sub).length<2?'0':'')+sub:shownInt+(fp!==''?'.'+fp:''));
var ints=shownInt;
h+='<div style="font-size:.82rem;color:var(--text-muted);line-height:1.8">'+(neg?'−':'')+'International: <b>'+ntGroupIntl(ints)+'</b> &nbsp;|&nbsp; South Asian: <b>'+ntGroupSA(ints)+'</b> &nbsp;|&nbsp; বাংলা অঙ্ক: <b>'+ntToBnDigits(ntGroupSA(ints))+'</b></div>';
out.innerHTML=h;
}

// ===== BIJOY <-> UNICODE BANGLA CONVERTER =====
// Character tables and re-ordering approach adapted from the MIT-licensed
// "bijoy-to-unicode-file-converter" Python package (c) 2021 Al Mehady, rewritten for JavaScript.
var _ntBj={"pre": [[" +", " "], ["yy", "y"], ["vv", "v"], ["­­", "­"], ["y&", "y"], ["„&", "„"], ["‡u", "u‡"], ["wu", "uw"], [" ,", ","], [" \\|", "\\|"], ["\\\\ ", ""], [" \\\\", ""], ["\\\\", ""], ["\n +", "\n"], [" +\n", "\n"], ["\n\n\n\n\n", "\n\n"], ["\n\n\n\n", "\n\n"], ["\n\n\n", "\n\n"]], "con": [["Av", "আ"], ["A", "অ"], ["B", "ই"], ["C", "ঈ"], ["D", "উ"], ["E", "ঊ"], ["F", "ঋ"], ["G", "এ"], ["H", "ঐ"], ["I", "ও"], ["J", "ঔ"], ["K", "ক"], ["L", "খ"], ["M", "গ"], ["N", "ঘ"], ["O", "ঙ"], ["P", "চ"], ["Q", "ছ"], ["R", "জ"], ["S", "ঝ"], ["T", "ঞ"], ["U", "ট"], ["V", "ঠ"], ["W", "ড"], ["X", "ঢ"], ["Y", "ণ"], ["Z", "ত"], ["_", "থ"], ["`", "দ"], ["a", "ধ"], ["b", "ন"], ["c", "প"], ["d", "ফ"], ["e", "ব"], ["f", "ভ"], ["g", "ম"], ["h", "য"], ["i", "র"], ["j", "ল"], ["k", "শ"], ["l", "ষ"], ["m", "স"], ["n", "হ"], ["o", "ড়"], ["p", "ঢ়"], ["q", "য়"], ["r", "ৎ"], ["s", "ং"], ["t", "ঃ"], ["u", "ঁ"], ["0", "০"], ["1", "১"], ["2", "২"], ["3", "৩"], ["4", "৪"], ["5", "৫"], ["6", "৬"], ["7", "৭"], ["8", "৮"], ["9", "৯"], ["•", "ঙ্"], ["v", "া"], ["w", "ি"], ["x", "ী"], ["y", "ু"], ["z", "ু"], ["“", "ু"], ["–", "ু"], ["~", "ূ"], ["ƒ", "ূ"], ["‚", "ূ"], ["„„", "ৃ"], ["„", "ৃ"], ["…", "ৃ"], ["†", "ে"], ["‡", "ে"], ["ˆ", "ৈ"], ["‰", "ৈ"], ["Š", "ৗ"], ["\\|", "।"], ["\\&", "্‌"], ["\\^", "্ব"], ["‘", "্তু"], ["’", "্থ"], ["‹", "্ক"], ["Œ", "্ক্র"], ["”", "চ্"], ["—", "্ত"], ["˜", "দ্"], ["™", "দ্"], ["š", "ন্"], ["›", "ন্"], ["œ", "্ন"], ["Ÿ", "্ব"], ["¡", "্ব"], ["¢", "্ভ"], ["£", "্ভ্র"], ["¤", "ম্"], ["¥", "্ম"], ["¦", "্ব"], ["§", "্ম"], ["¨", "্য"], ["©", "র্"], ["ª", "্র"], ["«", "্র"], ["¬", "্ল"], ["­", "্ল"], ["®", "ষ্"], ["¯", "স্"], ["°", "ক্ক"], ["±", "ক্ট"], ["²", "ক্ষ্ণ"], ["³", "ক্ত"], ["´", "ক্ম"], ["µ", "ক্র"], ["¶", "ক্ষ"], ["·", "ক্স"], ["¸", "গু"], ["¹", "জ্ঞ"], ["º", "গ্দ"], ["»", "গ্ধ"], ["¼", "ঙ্ক"], ["½", "ঙ্গ"], ["¾", "জ্জ"], ["¿", "্ত্র"], ["À", "জ্ঝ"], ["Á", "জ্ঞ"], ["Â", "ঞ্চ"], ["Ã", "ঞ্ছ"], ["Ä", "ঞ্জ"], ["Å", "ঞ্ঝ"], ["Æ", "ট্ট"], ["Ç", "ড্ড"], ["È", "ণ্ট"], ["É", "ণ্ঠ"], ["Ê", "ণ্ড"], ["Ë", "ত্ত"], ["Ì", "ত্থ"], ["Í", "ত্ম"], ["Î", "ত্র"], ["Ï", "দ্দ"], ["Ð", "-"], ["Ñ", "-"], ["Ò", "\""], ["Ó", "\""], ["Ô", "'"], ["Õ", "'"], ["Ö", "্র"], ["×", "দ্ধ"], ["Ø", "দ্ব"], ["Ù", "দ্ম"], ["Ú", "ন্ঠ"], ["Û", "ন্ড"], ["Ü", "ন্ধ"], ["Ý", "ন্স"], ["Þ", "প্ট"], ["ß", "প্ত"], ["à", "প্প"], ["á", "প্স"], ["â", "ব্জ"], ["ã", "ব্দ"], ["ä", "ব্ধ"], ["å", "ভ্র"], ["æ", "ম্ন"], ["ç", "ম্ফ"], ["è", "্ন"], ["é", "ল্ক"], ["ê", "ল্গ"], ["ë", "ল্ট"], ["ì", "ল্ড"], ["í", "ল্প"], ["î", "ল্ফ"], ["ï", "শু"], ["ð", "শ্চ"], ["ñ", "শ্ছ"], ["ò", "ষ্ণ"], ["ó", "ষ্ট"], ["ô", "ষ্ঠ"], ["õ", "ষ্ফ"], ["ö", "স্খ"], ["÷", "স্ট"], ["ø", "স্ন"], ["ù", "স্ফ"], ["ú", "্প"], ["û", "হু"], ["ü", "হৃ"], ["ý", "হ্ন"], ["þ", "হ্ম"]], "post": [["০ঃ", "০:"], ["১ঃ", "১:"], ["২ঃ", "২:"], ["৩ঃ", "৩:"], ["৪ঃ", "৪:"], ["৫ঃ", "৫:"], ["৬ঃ", "৬:"], ["৭ঃ", "৭:"], ["৮ঃ", "৮:"], ["৯ঃ", "৯:"], [" ঃ", ":"], ["\nঃ", "\n:"], ["]ঃ", "]:"], ["\\[ঃ", "\\[:"], ["  ", " "], ["অা", "আ"], ["্‌্‌", "্‌"]], "pro": [["্্", "্"]], "u2b": [["।", "|"], ["‘", "Ô"], ["’", "Õ"], ["“", "Ò"], ["”", "Ó"], ["্র্য", "ª¨"], ["ম্প্র", "¤cÖ"], ["র‌্য", "i¨"], ["ক্ষ্ম", "²"], ["ক্ক", "°"], ["ক্ট", "±"], ["ক্ত", "³"], ["ক্ব", "K¡"], ["স্ক্র", "¯Œ"], ["ক্র", "µ"], ["ক্ল", "K¬"], ["ক্ষ", "¶"], ["ক্স", "·"], ["গু", "¸"], ["গ্ধ", "»"], ["গ্ন", "Mœ"], ["গ্ম", "M¥"], ["গ্ল", "M­"], ["গ্রু", "Mªy"], ["ঙ্ক", "¼"], ["ঙ্ক্ষ", "•¶"], ["ঙ্খ", "•L"], ["ঙ্গ", "½"], ["ঙ্ঘ", "•N"], ["চ্ছ্ব", "”Q¡"], ["চ্চ", "”P"], ["চ্ছ", "”Q"], ["চ্ঞ", "”T"], ["জ্জ্ব", "¾¡"], ["জ্জ", "¾"], ["জ্ঝ", "À"], ["জ্ঞ", "Á"], ["জ্ব", "R¡"], ["ঞ্চ", "Â"], ["ঞ্ছ", "Ã"], ["ঞ্জ", "Ä"], ["ঞ্ঝ", "Å"], ["ট্ট", "Æ"], ["ট্ব", "U¡"], ["ট্ম", "U¥"], ["ড্ড", "Ç"], ["ণ্ট", "È"], ["ণ্ঠ", "É"], ["ন্স", "Ý"], ["ণ্ড", "Ê"], ["ন্তু", "š‘"], ["ণ্ব", "Y^"], ["ত্ত্ব", "Ë¡"], ["ত্ত", "Ë"], ["ত্থ", "Ì"], ["ত্ন", "Zœ"], ["ত্ম", "Z¥"], ["ন্ত্ব", "š—¡"], ["ত্ব", "Z¡"], ["থ্ব", "_¡"], ["দ্গ", "˜M"], ["দ্ঘ", "˜N"], ["দ্দ", "Ï"], ["দ্ধ", "×"], ["দ্ব", "Ø"], ["দ্ভ", "™¢"], ["দ্ম", "Ù"], ["দ্রু", "`ª“"], ["ধ্ব", "aŸ"], ["ধ্ম", "a¥"], ["ন্ট", "›U"], ["ন্ঠ", "Ú"], ["ন্ড", "Û"], ["ন্ত্র", "š¿"], ["ন্ত", "š—"], ["স্ত্র", "¯¿"], ["ত্র", "Î"], ["ন্থ", "š’"], ["ন্দ", "›`"], ["ন্দ্ব", "›Ø"], ["ন্ধ", "Ü"], ["ন্ন", "bœ"], ["ন্ব", "š^"], ["ন্ম", "b¥"], ["প্ট", "Þ"], ["প্ত", "ß"], ["প্ন", "cœ"], ["প্প", "à"], ["প্ল", "c­"], ["প্স", "á"], ["ফ্ল", "d¬"], ["ব্জ", "â"], ["ব্দ", "ã"], ["ব্ধ", "ä"], ["ব্ব", "eŸ"], ["ব্ল", "e­"], ["ভ্র", "å"], ["ম্ন", "gœ"], ["ম্প", "¤ú"], ["ম্ফ", "ç"], ["ম্ব", "¤^"], ["ম্ভ", "¤¢"], ["ম্ভ্র", "¤£"], ["ম্ম", "¤§"], ["ম্ল", "¤­"], ["্র", "«"], ["রু", "i“"], ["রূ", "iƒ"], ["ল্ক", "é"], ["ল্গ", "ê"], ["ল্ট", "ë"], ["ল্ড", "ì"], ["ল্প", "í"], ["ল্ফ", "î"], ["ল্ব", "j¦"], ["ল্ম", "j¥"], ["ল্ল", "j­"], ["শু", "ï"], ["শ্চ", "ð"], ["শ্ন", "kœ"], ["শ্ব", "k¦"], ["শ্ম", "k¥"], ["শ্ল", "k­"], ["ষ্ক", "®‹"], ["ষ্ক্র", "®Œ"], ["ষ্ট", "ó"], ["ষ্ঠ", "ô"], ["ষ্ণ", "ò"], ["ষ্প", "®ú"], ["ষ্ফ", "õ"], ["ষ্ম", "®§"], ["স্ক", "¯‹"], ["স্ট", "÷"], ["স্খ", "ö"], ["স্ত", "¯—"], ["স্তু", "¯‘"], ["স্থ", "¯’"], ["স্ন", "mœ"], ["স্প", "¯ú"], ["স্ফ", "ù"], ["স্ব", "¯^"], ["স্ম", "¯§"], ["স্ল", "¯­"], ["হু", "û"], ["হ্ণ", "nè"], ["হ্ব", "nŸ"], ["হ্ন", "ý"], ["হ্ম", "þ"], ["হ্ল", "n¬"], ["হৃ", "ü"], ["র্", "©"], ["্য", "¨"], ["্", "&"], ["আ", "Av"], ["অ", "A"], ["ই", "B"], ["ঈ", "C"], ["উ", "D"], ["ঊ", "E"], ["ঋ", "F"], ["এ", "G"], ["ঐ", "H"], ["ও", "I"], ["ঔ", "J"], ["ক", "K"], ["খ", "L"], ["গ", "M"], ["ঘ", "N"], ["ঙ", "O"], ["চ", "P"], ["ছ", "Q"], ["জ", "R"], ["ঝ", "S"], ["ঞ", "T"], ["ট", "U"], ["ঠ", "V"], ["ড", "W"], ["ঢ", "X"], ["ণ", "Y"], ["ত", "Z"], ["থ", "_"], ["দ", "`"], ["ধ", "a"], ["ন", "b"], ["প", "c"], ["ফ", "d"], ["ব", "e"], ["ভ", "f"], ["ম", "g"], ["য", "h"], ["র", "i"], ["ল", "j"], ["শ", "k"], ["ষ", "l"], ["স", "m"], ["হ", "n"], ["ড়", "o"], ["ঢ়", "p"], ["য়", "q"], ["ৎ", "r"], ["০", "0"], ["১", "1"], ["২", "2"], ["৩", "3"], ["৪", "4"], ["৫", "5"], ["৬", "6"], ["৭", "7"], ["৮", "8"], ["৯", "9"], ["া", "v"], ["ি", "w"], ["ী", "x"], ["ু", "y"], ["ূ", "~"], ["ৃ", "…"], ["ে", "‡"], ["ৈ", "‰"], ["ৗ", "Š"], ["ং", "s"], ["ঃ", "t"], ["ঁ", "u"]]};
function ntBg(s,i){if(i<0)i=s.length+i;return (i>=0&&i<s.length)?s.charAt(i):'';}
function ntBHal(c){return c==='্';}
function ntBPre(c){return c==='ি'||c==='ৈ'||c==='ে';}
function ntBPost(c){return c==='া'||c==='ো'||c==='ৌ'||c==='ৗ'||c==='ু'||c==='ূ'||c==='ী'||c==='ৃ';}
function ntBKar(c){return ntBPre(c)||ntBPost(c);}
function ntBBanj(c){return c!==''&&'কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়ৎংঃঁ'.indexOf(c)>=0;}
function ntBNukta(c){return c==='ঁ';}
function ntBMapList(s,list,literal){
for(var i=0;i<list.length;i++){
var k=list[i][0],v=list[i][1];
if(literal){s=s.split(k).join(v);}
else{s=s.replace(new RegExp(k,'g'),function(){return v;});}
}
return s;
}
function ntBReorder(str){
var i=0;
while(i<str.length){
// reph: RA + HALANT must move in front of the consonant (and conjunct) it belongs to
if(i<str.length-1&&ntBg(str,i)==='র'&&ntBHal(ntBg(str,i+1))&&!ntBHal(ntBg(str,i-1))&&ntBg(str,i+2)!=='‌'){
var j=1;
while(true){
if(i-j<0)break;
if(ntBBanj(ntBg(str,i-j))&&ntBHal(ntBg(str,i-j-1)))j+=2;
else if(j===1&&ntBKar(ntBg(str,i-j)))j+=1;
else break;
}
str=str.substring(0,i-j)+ntBg(str,i)+ntBg(str,i+1)+str.substring(i-j,i)+str.substring(i+2);
i+=1;continue;
}
// KAR + HALANT + consonant -> HALANT + consonant + KAR
if(i>0&&ntBHal(ntBg(str,i))&&(ntBKar(ntBg(str,i-1))||ntBNukta(ntBg(str,i-1)))&&i<str.length-1){
str=str.substring(0,i-1)+ntBg(str,i)+ntBg(str,i+1)+ntBg(str,i-1)+str.substring(i+2);
}
// pre-base vowel signs (i-kar, e-kar, oi-kar) are typed before the consonant in Bijoy
if(i<str.length-1&&ntBPre(ntBg(str,i))&&!/\s/.test(ntBg(str,i+1))){
var t=str.substring(0,i),k=1;
while((i+k)<str.length-1&&ntBBanj(ntBg(str,i+k))){
if(ntBHal(ntBg(str,i+k+1)))k+=2;else break;
}
t+=str.substring(i+1,i+k+1);
var l=0,c=ntBg(str,i);
if(c==='ে'&&ntBg(str,i+k+1)==='া'){t+='ো';l=1;}
else if(c==='ে'&&ntBg(str,i+k+1)==='ৗ'){t+='ৌ';l=1;}
else t+=c;
t+=str.substring(i+k+l+1);
str=t;i+=k;
}
// chandrabindu goes after the vowel sign
if(i<str.length-1&&ntBNukta(ntBg(str,i))&&ntBPost(ntBg(str,i+1))){
str=str.substring(0,i)+ntBg(str,i+1)+ntBg(str,i)+str.substring(i+2);
}
i+=1;
}
return str;
}
function ntBijoyToUnicode(s){
if(!s)return s;
s=ntBMapList(s,_ntBj.pre,false);
s=ntBMapList(s,_ntBj.con,false);
s=ntBReorder(s);
s=ntBMapList(s,_ntBj.pro,true);
s=ntBMapList(s,_ntBj.post,false);
return s;
}
function ntBFixAscii(str){
var cY=0,i=0;
while(i<str.length){
if(ntBPre(ntBg(str,i))){
var j=1;
while(ntBBanj(ntBg(str,i-j))){
if(i-j<0)break;
if(i-j<=cY)break;
if(ntBHal(ntBg(str,i-j-1)))j+=2;else break;
}
str=str.substring(0,i-j)+ntBg(str,i)+str.substring(i-j,i)+str.substring(i+1);
cY=i+1;continue;
}
if(i<str.length-1&&ntBHal(ntBg(str,i))&&ntBg(str,i-1)==='র'&&!ntBHal(ntBg(str,i-2))){
var j2=1,aZ=0;
while(true){
if(ntBBanj(ntBg(str,i+j2))&&ntBHal(ntBg(str,i+j2+1)))j2+=2;
else if(ntBBanj(ntBg(str,i+j2))&&ntBPre(ntBg(str,i+j2+1))){aZ=1;break;}
else break;
}
str=str.substring(0,i-1)+str.substring(i+j2+1,i+j2+aZ+1)+str.substring(i+1,i+j2+1)+ntBg(str,i-1)+ntBg(str,i)+str.substring(i+j2+aZ+1);
i+=(j2+aZ+1);cY=i;continue;
}
i+=1;
}
return str;
}
function ntUnicodeToBijoy(s){
if(!s)return s;
s=s.replace(/ো/g,'ো').replace(/ৌ/g,'ৌ');
s=s.replace(/য়/g,'য়').replace(/ড়/g,'ড়').replace(/ঢ়/g,'ঢ়');
s=ntBFixAscii(s);
s=ntBMapList(s,_ntBj.u2b,true);
return s;
}
var _ntBjDir='b2u';
function ntBjMode(m){
_ntBjDir=m;
ntEl('bjB2U').className=m==='b2u'?'action-btn':'action-btn secondary';
ntEl('bjU2B').className=m==='u2b'?'action-btn':'action-btn secondary';
ntEl('bjInLabel').textContent=m==='b2u'?'Paste Bijoy (ANSI) text':'Paste Unicode Bangla text';
ntEl('bjOutLabel').textContent=m==='b2u'?'Unicode Bangla result':'Bijoy (ANSI) result';
ntEl('bjIn').placeholder=m==='b2u'?'Avwg evsjvq Mvb MvB...':'আমি বাংলায় গান গাই...';
ntEl('bjOut').style.fontFamily=m==='b2u'?'inherit':'monospace';
ntEl('bjHint').style.display=m==='u2b'?'block':'none';
ntBjRun();
}
function ntBjRun(){
var v=ntEl('bjIn').value;
ntEl('bjOut').value=_ntBjDir==='b2u'?ntBijoyToUnicode(v):ntUnicodeToBijoy(v);
}
function ntBjSwap(){
var o=ntEl('bjOut').value;
ntBjMode(_ntBjDir==='b2u'?'u2b':'b2u');
ntEl('bjIn').value=o;ntBjRun();
}
function ntBjClear(){ntEl('bjIn').value='';ntEl('bjOut').value='';}

// ===== TEXT COMPARE (DIFF) =====
function ntTcTokens(s,mode){
if(mode==='line')return s.split(/\r?\n/);
if(mode==='word')return s.split(/(\s+)/).filter(function(x){return x!=='';});
return Array.from(s);
}
function ntTcKey(t,o){
var k=t;
if(o.ws)k=k.replace(/\s+/g,' ').trim();
if(o.ic)k=k.toLowerCase();
return k;
}
function ntDiffOps(a,b,ka,kb){
var s=0,ea=a.length,eb=b.length;
while(s<ea&&s<eb&&ka[s]===kb[s])s++;
while(ea>s&&eb>s&&ka[ea-1]===kb[eb-1]){ea--;eb--;}
var n=ea-s,m=eb-s,ops=[],i;
for(i=0;i<s;i++)ops.push({t:'=',v:b[i]});
if(n*m>16000000)return null;
var W=m+1,L=new Uint16Array((n+1)*W);
for(i=n-1;i>=0;i--){
for(var j=m-1;j>=0;j--){
L[i*W+j]=(ka[s+i]===kb[s+j])?L[(i+1)*W+j+1]+1:Math.max(L[(i+1)*W+j],L[i*W+j+1]);
}
}
var x=0,y=0;
while(x<n&&y<m){
if(ka[s+x]===kb[s+y]){ops.push({t:'=',v:b[s+y]});x++;y++;}
else if(L[(x+1)*W+y]>=L[x*W+y+1]){ops.push({t:'-',v:a[s+x]});x++;}
else{ops.push({t:'+',v:b[s+y]});y++;}
}
while(x<n){ops.push({t:'-',v:a[s+x]});x++;}
while(y<m){ops.push({t:'+',v:b[s+y]});y++;}
for(i=ea;i<a.length;i++)ops.push({t:'=',v:b[eb+(i-ea)]});
return ops;
}
function ntCompare(){
var out=ntEl('tcResult'),A=ntEl('tcA').value,B=ntEl('tcB').value;
if(A===''&&B===''){out.innerHTML=ntMsg('Paste the original text on the left and the changed text on the right.');ntEl('tcText').value='';return;}
var mode=ntEl('tcMode').value,o={ic:ntEl('tcIc').checked,ws:ntEl('tcWs').checked};
var a=ntTcTokens(A,mode),b=ntTcTokens(B,mode),ka=[],kb=[],i;
for(i=0;i<a.length;i++)ka.push(ntTcKey(a[i],o));
for(i=0;i<b.length;i++)kb.push(ntTcKey(b[i],o));
var ops=ntDiffOps(a,b,ka,kb);
if(!ops){out.innerHTML=ntMsg('These texts are very large for this mode. Try "Line" mode or compare smaller parts.');return;}
var add=0,del=0,same=0,html='',txt=[];
var sep=mode==='line'?'\n':'';
if(mode==='line'){
html='<div style="font-family:monospace;font-size:.85rem;line-height:1.6;border:1px solid var(--border);border-radius:10px;overflow:auto;max-height:480px;background:var(--surface)">';
for(i=0;i<ops.length;i++){
var p=ops[i],bg='transparent',sg='&nbsp;&nbsp;',col='var(--text-muted)';
if(p.t==='+'){add++;bg='rgba(34,197,94,.18)';sg='+&nbsp;';col='var(--text)';}
else if(p.t==='-'){del++;bg='rgba(239,68,68,.18)';sg='−&nbsp;';col='var(--text)';}
else same++;
txt.push((p.t==='='?'  ':p.t+' ')+p.v);
html+='<div style="background:'+bg+';color:'+col+';padding:.05rem .6rem;white-space:pre-wrap;word-break:break-word">'+sg+ntEsc(p.v)+'</div>';
}
html+='</div>';
}else{
html='<div style="border:1px solid var(--border);border-radius:10px;padding:.8rem 1rem;line-height:1.9;white-space:pre-wrap;word-break:break-word;background:var(--surface);max-height:480px;overflow:auto">';
for(i=0;i<ops.length;i++){
var q=ops[i];
if(q.t==='+'){if(q.v.trim()!=='')add++;html+='<span style="background:rgba(34,197,94,.28);border-radius:3px">'+ntEsc(q.v)+'</span>';txt.push('[+'+q.v+'+]');}
else if(q.t==='-'){if(q.v.trim()!=='')del++;html+='<span style="background:rgba(239,68,68,.28);text-decoration:line-through;border-radius:3px">'+ntEsc(q.v)+'</span>';txt.push('[-'+q.v+'-]');}
else{if(q.v.trim()!=='')same++;html+=ntEsc(q.v);txt.push(q.v);}
}
html+='</div>';
}
var total=add+del+same,sim=(add+del===0)?100:(same*2/((same+del)+(same+add)))*100;
var unit=mode==='line'?'lines':(mode==='word'?'words':'characters');
ntEl('tcText').value=txt.join(sep);
out.innerHTML=ntGrid([ntCard('Similarity',sim.toFixed(1)+'%'),ntCard('Added '+unit,ntFmt(add)),ntCard('Removed '+unit,ntFmt(del)),ntCard('Unchanged '+unit,ntFmt(same))])+
(add+del===0?'<p style="margin:.8rem 0 0;font-weight:600;color:var(--primary)">The two texts are identical with the options selected.</p>':'')+
'<div style="margin-top:.8rem">'+html+'</div>'+
'<p style="margin:.6rem 0 0;font-size:.78rem;color:var(--text-muted)">Green = only in the right text, red = only in the left text.</p>';
}
function ntCompareSwap(){var a=ntEl('tcA'),b=ntEl('tcB'),t=a.value;a.value=b.value;b.value=t;ntCompare();}
// ===== REMOVE DUPLICATE LINES =====
function ntDedupe(){
var inp=ntEl('ddlIn').value,out=ntEl('ddlOut'),st=ntEl('ddlStats');
if(inp===''){out.value='';st.innerHTML=ntMsg('Paste your list on the left. Duplicates are removed as you type.');return;}
var cs=ntEl('ddlCase').checked,tr=ntEl('ddlTrim').checked,ne=ntEl('ddlEmpty').checked,keep=ntEl('ddlKeep').value;
var lines=inp.split(/\r?\n/),items=[],i;
for(i=0;i<lines.length;i++){
var v=tr?lines[i].trim():lines[i];
if(ne&&v.trim()==='')continue;
items.push({v:v,k:cs?v:v.toLowerCase()});
}
var count={};
for(i=0;i<items.length;i++)count[items[i].k]=(count[items[i].k]||0)+1;
var res=[],seen={};
if(keep==='last'){
for(i=items.length-1;i>=0;i--){if(!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
res.reverse();
}else if(keep==='dups'){
for(i=0;i<items.length;i++){if(count[items[i].k]>1&&!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
}else if(keep==='unique'){
for(i=0;i<items.length;i++){if(count[items[i].k]===1)res.push(items[i].v);}
}else{
for(i=0;i<items.length;i++){if(!seen[items[i].k]){seen[items[i].k]=1;res.push(items[i].v);}}
}
out.value=res.join('\n');
var distinct=0,k;for(k in count)distinct++;
st.innerHTML=ntGrid([ntCard('Input lines',ntFmt(items.length)),ntCard('Distinct lines',ntFmt(distinct)),ntCard('Duplicates removed',ntFmt(items.length-distinct)),ntCard('Output lines',ntFmt(res.length))]);
}
// ===== SORT LINES =====
function ntSortLines(){
var inp=ntEl('slIn').value,out=ntEl('slOut'),st=ntEl('slStats');
if(inp===''){out.value='';st.innerHTML=ntMsg('Paste your lines on the left. They are sorted as you type.');return;}
var mode=ntEl('slMode').value,ic=ntEl('slIc').checked,tr=ntEl('slTrim').checked,ne=ntEl('slEmpty').checked,dd=ntEl('slDedupe').checked,nat=ntEl('slNat').checked,loc=ntEl('slLoc').value;
var lines=inp.split(/\r?\n/),a=[],i;
for(i=0;i<lines.length;i++){var v=tr?lines[i].trim():lines[i];if(ne&&v.trim()==='')continue;a.push(v);}
if(dd){var seen={},b=[];for(i=0;i<a.length;i++){var k=ic?a[i].toLowerCase():a[i];if(!seen[k]){seen[k]=1;b.push(a[i]);}}a=b;}
var col;
try{col=new Intl.Collator(loc||undefined,{sensitivity:ic?'base':'variant',numeric:nat});}catch(e){col=new Intl.Collator(undefined,{numeric:nat});}
function num(s){var m=/-?\d[\d,]*\.?\d*|-?\.\d+/.exec(s);return m?parseFloat(m[0].replace(/,/g,'')):null;}
if(mode==='az')a.sort(function(x,y){return col.compare(x,y);});
else if(mode==='za')a.sort(function(x,y){return col.compare(y,x);});
else if(mode==='lenAsc')a.sort(function(x,y){return x.length-y.length||col.compare(x,y);});
else if(mode==='lenDesc')a.sort(function(x,y){return y.length-x.length||col.compare(x,y);});
else if(mode==='numAsc'||mode==='numDesc'){
var d=mode==='numAsc'?1:-1;
a.sort(function(x,y){var p=num(x),q=num(y);if(p===null&&q===null)return col.compare(x,y);if(p===null)return 1;if(q===null)return -1;return (p-q)*d||col.compare(x,y);});
}
else if(mode==='reverse')a.reverse();
else if(mode==='shuffle'){for(i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}}
out.value=a.join('\n');
st.innerHTML=ntGrid([ntCard('Input lines',ntFmt(lines.length)),ntCard('Output lines',ntFmt(a.length))]);
}
// ===== HEIC TO JPG =====
var _ntHeicUrls=[];
function ntSz(n){return n>=1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(1)+' KB';}
async function ntHeicRun(){
var files=ntEl('heicFile').files,out=ntEl('heicResult');
if(!files||!files.length){ntNotify('Choose one or more HEIC photos first','error');return;}
var fmt=ntEl('heicFmt').value,q=Math.min(1,Math.max(0.1,parseFloat(ntEl('heicQ').value)/100||0.9));
for(var u=0;u<_ntHeicUrls.length;u++)URL.revokeObjectURL(_ntHeicUrls[u]);
_ntHeicUrls=[];
out.innerHTML=ntMsg('Loading the converter...');
try{await ntLoadScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');}
catch(e){out.innerHTML=ntMsg('Could not load the converter library. Check your internet connection and try again.');return;}
var html='';
for(var i=0;i<files.length;i++){
var f=files[i];
out.innerHTML=html+ntMsg('Converting '+(i+1)+' of '+files.length+': '+ntEsc(f.name)+' ...');
try{
var r=await window.heic2any({blob:f,toType:fmt==='png'?'image/png':'image/jpeg',quality:q});
if(Array.isArray(r))r=r[0];
var url=URL.createObjectURL(r);_ntHeicUrls.push(url);
var nm=f.name.replace(/\.(heic|heif)$/i,'')+(fmt==='png'?'.png':'.jpg');
html+='<div style="display:flex;gap:.75rem;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.6rem;margin-top:.5rem"><img src="'+url+'" alt="Preview" style="width:64px;height:64px;object-fit:cover;border-radius:8px"><div style="flex:1;min-width:0;font-size:.85rem"><div style="font-weight:600;word-break:break-all">'+ntEsc(nm)+'</div><div style="color:var(--text-muted)">'+ntSz(f.size)+' &rarr; '+ntSz(r.size)+'</div></div><a class="action-btn" style="width:auto;padding:.45rem .9rem;font-size:.8rem;text-decoration:none" href="'+url+'" download="'+ntEsc(nm)+'">Download</a></div>';
}catch(err){
html+='<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.6rem;margin-top:.5rem;font-size:.85rem"><b>'+ntEsc(f.name)+'</b><br><span style="color:var(--text-muted)">Could not convert this file. It may not be a HEIC/HEIF image, or it uses a variant this browser library cannot decode.</span></div>';
}
}
out.innerHTML=html;
}
// ===== IMAGE TO TEXT (OCR) =====
var _ntOcrUrl=null;
function ntOcrPreview(){
var f=ntEl('ocrFile').files[0],box=ntEl('ocrPrev');
if(_ntOcrUrl){URL.revokeObjectURL(_ntOcrUrl);_ntOcrUrl=null;}
if(!f){box.innerHTML='';return;}
_ntOcrUrl=URL.createObjectURL(f);
box.innerHTML='<img src="'+_ntOcrUrl+'" alt="Selected image" style="max-width:100%;max-height:240px;border-radius:10px;border:1px solid var(--border)">';
}
async function ntOcrRun(){
var f=ntEl('ocrFile').files[0],prog=ntEl('ocrProg'),out=ntEl('ocrOut');
if(!f){ntNotify('Choose an image first','error');return;}
var lang=ntEl('ocrLang').value;
prog.innerHTML=ntMsg('Loading the OCR engine (first run downloads about 10-30 MB of language data)...');
out.value='';
try{await ntLoadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');}
catch(e){prog.innerHTML=ntMsg('Could not load the OCR engine. Check your internet connection and try again.');return;}
try{
var r=await window.Tesseract.recognize(f,lang,{logger:function(m){
if(m&&m.status){var p=typeof m.progress==='number'?' '+Math.round(m.progress*100)+'%':'';prog.innerHTML=ntMsg(ntEsc(m.status)+p);}
}});
out.value=(r.data.text||'').replace(/\n{3,}/g,'\n\n').trim();
prog.innerHTML=out.value?ntMsg('Done. Confidence about '+Math.round(r.data.confidence)+'%. Always proofread the result.'):ntMsg('No text was found. Try a sharper, higher-contrast image or a different language.');
}catch(err){
prog.innerHTML=ntMsg('The OCR run failed ('+ntEsc(err&&err.message?err.message:'unknown error')+'). Try a smaller image or another language.');
}
}


// ===== IMAGE COMPRESSOR =====
function execImgCompress() {
var qual=parseInt(document.getElementById('icQual').value)/100;
getCanvasFromImgInput('icFile',function(img,f){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
var ctx=c.getContext('2d');ctx.drawImage(img,0,0);
var mime=f.type==='image/png'&&qual>0.95?'image/png':'image/jpeg';
c.toBlob(function(blob){
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Compressed',mime.split('/')[1]);a.click();
document.getElementById('icResult').innerHTML='<p>Original: <strong>'+(f.size/1024).toFixed(1)+' KB</strong> → Compressed: <strong>'+(blob.size/1024).toFixed(1)+' KB</strong> '+(blob.size<f.size?'<span style="color:var(--primary)">('+Math.round((1-blob.size/f.size)*100)+'% saved)</span>':'<span style="color:var(--text-muted)">(no size reduction — this image is already small or already efficiently compressed)</span>')+'</p>';
showNotification('Downloaded!');
},mime,qual);
});
}
// ===== IMAGE RESIZER =====
function execImgResize() {
var w=parseInt(document.getElementById('irWidth').value),h=parseInt(document.getElementById('irHeight').value);
getCanvasFromImgInput('irFile',function(img,f){
var tw=w||img.naturalWidth,th=h||img.naturalHeight;
if(document.getElementById('irLock').checked&&(w||h)){
var ar=img.naturalWidth/img.naturalHeight;
if(w&&!h)th=Math.round(w/ar);else if(h&&!w)tw=Math.round(h*ar);
}
var c=document.createElement('canvas');c.width=tw;c.height=th;c.getContext('2d').drawImage(img,0,0,tw,th);
c.toBlob(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Resized','png');a.click();
document.getElementById('irResult').innerHTML='<p>Resized to <strong>'+tw+'×'+th+'px</strong> — <strong>'+(blob.size/1024).toFixed(1)+' KB</strong></p>';showNotification('Downloaded!');});
});
}
// ===== IMAGE CONVERTER =====
function execImgConvert() {
var fmt=document.getElementById('imgCvFormat').value;
getCanvasFromImgInput('imgCvFile',function(img,f){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);
c.toBlob(function(blob){var ext=fmt.split('/')[1].replace('jpeg','jpg');var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(f,'Converted',ext);a.click();
document.getElementById('imgCvResult').innerHTML='<p>Converted to <strong>'+fmt.toUpperCase().split('/')[1]+'</strong> — <strong>'+(blob.size/1024).toFixed(1)+' KB</strong></p>';showNotification('Downloaded!');},fmt,0.92);
});
}
// ===== FAVICON GENERATOR =====
function execFavicon() {
var emoji=document.getElementById('favEmoji').value.trim();
var sizes=Array.prototype.map.call(document.querySelectorAll('#favSizes input[type=checkbox]:checked'),function(cb){return parseInt(cb.value);});
if(!sizes.length){showNotification('Select at least one size','error');return;}
function genFavs(img) {
var container=document.getElementById('favResult');container.innerHTML='<p style="font-weight:700;margin-bottom:.75rem">Download Favicons:</p><div style="display:flex;flex-wrap:wrap;gap:.5rem">';
sizes.forEach(function(sz){
var c=document.createElement('canvas');c.width=sz;c.height=sz;var ctx=c.getContext('2d');
if(img){ctx.drawImage(img,0,0,sz,sz);}else{ctx.fillStyle='transparent';ctx.clearRect(0,0,sz,sz);ctx.font='bold '+(sz*0.75)+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(emoji,sz/2,sz/2);}
var url=c.toDataURL('image/png');
var a=document.createElement('a');a.href=url;a.download=ttOutName(document.getElementById('favFile').files[0],'Favicon '+sz+'x'+sz,'png');a.style='display:inline-block;text-align:center;font-size:.75rem;color:var(--text-muted)';
var img2=document.createElement('img');img2.src=url;img2.style='width:'+Math.min(sz,64)+'px;height:'+Math.min(sz,64)+'px;display:block;border:1px solid var(--border);border-radius:4px;margin-bottom:.25rem';
a.appendChild(img2);a.appendChild(document.createTextNode(sz+'×'+sz));container.querySelector('div').appendChild(a);
});
container.innerHTML+=container.innerHTML.replace(/.*<div/,'</div>').replace(/<\/div>.*/,'</div>');
container.querySelector('div').style.alignItems='flex-end';
showNotification('Generated!');
}
var f=document.getElementById('favFile').files[0];
if(f){var r=new FileReader();r.onload=function(e){var i=new Image();i.onload=function(){genFavs(i);};i.src=e.target.result;};r.readAsDataURL(f);}
else if(emoji){genFavs(null);}
else{showNotification('Upload image or enter emoji','error');}
}
// ===== SSL CERTIFICATE CHECKER =====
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
function execPassStrength() {
var pw=document.getElementById('psInput').value;
var r=document.getElementById('psResult'),bar=document.getElementById('psBar'),wrap=document.getElementById('psStrengthBar');
if(!pw){r.innerHTML='';wrap.style.display='none';return;}
var score=0,feedback=[];
if(pw.length>=8)score++;else feedback.push('Use at least 8 characters');
if(pw.length>=12)score++;else if(pw.length>=8)feedback.push('12+ chars is much stronger');
if(/[a-z]/.test(pw))score++;else feedback.push('Add lowercase letters');
if(/[A-Z]/.test(pw))score++;else feedback.push('Add uppercase letters');
if(/\d/.test(pw))score++;else feedback.push('Add numbers');
if(/[^a-zA-Z\d]/.test(pw))score++;else feedback.push('Add symbols (!@#$%...)');
var labels=['Very Weak','Weak','Fair','Good','Strong','Very Strong'],colors=['#ef4444','#f97316','#eab308','#84cc16','#22c55e','#00b341'];
var lbl=labels[Math.min(score,5)],col=colors[Math.min(score,5)];
wrap.style.display='block';bar.style.width=Math.round((score/6)*100)+'%';bar.style.background=col;
var entropy=Math.round(pw.length*Math.log2(Math.max(1,(/[a-z]/.test(pw)?26:0)+(/[A-Z]/.test(pw)?26:0)+(/\d/.test(pw)?10:0)+(/[^a-zA-Z\d]/.test(pw)?32:0))));
r.innerHTML='<div style="background:var(--surface);border:2px solid '+col+';border-radius:10px;padding:1rem"><p style="font-size:1.1rem;font-weight:800;color:'+col+'">'+lbl+'</p><p style="font-size:.82rem;color:var(--text-muted);margin-top:.25rem">Entropy: ~'+entropy+' bits | Length: '+pw.length+'</p>'+(feedback.length?'<ul style="margin-top:.75rem;padding-left:1.2rem;font-size:.85rem;color:var(--text-muted)">'+feedback.map(function(f){return'<li>'+f+'</li>';}).join('')+'</ul>':'<p style="margin-top:.5rem;color:var(--success);font-size:.88rem">✅ Great password!</p>')+'</div>';
}
// ===== KEYWORD DENSITY =====
function execKeywordDensity() {
var content=document.getElementById('kdContent').value.trim();
var keyword=document.getElementById('kdKeyword').value.trim().toLowerCase();
if(!content){showNotification('Enter content','error');return;}
var words=content.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(function(w){return w.length>2;});
var total=words.length;
var freq={};words.forEach(function(w){freq[w]=(freq[w]||0)+1;});
var sorted=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,20);
var html='<p style="font-size:.88rem;color:var(--text-muted);margin-bottom:.75rem">Total words: <strong>'+total+'</strong></p>';
if(keyword){var kc=freq[keyword]||0;var kd=((kc/total)*100).toFixed(2);html+='<div style="background:var(--primary-light);border:1px solid rgba(0,179,65,.3);border-radius:8px;padding:.75rem;margin-bottom:.75rem"><p style="font-weight:700">Target: "'+keyword+'"</p><p style="color:var(--text-muted);font-size:.88rem">Count: <strong>'+kc+'</strong> | Density: <strong>'+kd+'%</strong></p></div>';}
html+='<p style="font-weight:700;margin-bottom:.5rem">Top Keywords:</p><div style="display:grid;gap:.3rem">';
sorted.forEach(function(w){var pct=((freq[w]/total)*100).toFixed(2);html+='<div style="display:flex;align-items:center;gap:.5rem"><span style="min-width:80px;font-size:.88rem;color:var(--text)">'+w+'</span><div style="flex:1;height:8px;background:var(--border);border-radius:99px"><div style="width:'+pct+'%;height:100%;background:var(--primary);border-radius:99px"></div></div><span style="font-size:.78rem;color:var(--text-muted);min-width:60px;text-align:right">'+freq[w]+'× ('+pct+'%)</span></div>';});
html+='</div>';
document.getElementById('kdResult').innerHTML=html;
showNotification('Done!');
}
// ===== META TAG ANALYZER =====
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
function execRobotsGen() {
var ua=document.getElementById('rbUA').value||'*',disallow=document.getElementById('rbDisallow').value.trim(),allow=document.getElementById('rbAllow').value.trim(),sitemap=document.getElementById('rbSitemap').value.trim();
var out='User-agent: '+ua+'\n';
if(disallow)disallow.split('\n').forEach(function(p){if(p.trim())out+='Disallow: '+p.trim()+'\n';});
if(allow)allow.split('\n').forEach(function(p){if(p.trim())out+='Allow: '+p.trim()+'\n';});
if(sitemap)out+='\nSitemap: '+sitemap;
displayTextResult('rbResult','robots.txt:',out);showNotification('Generated!');
}
// ===== URL SHORTENER =====
function execURLShorten() {
var url=document.getElementById('usUrl').value.trim();
if(!url){showNotification('Enter a URL','error');return;}
var r=document.getElementById('usResult');r.innerHTML='<p style="color:var(--text-muted)">🔗 Shortening...</p>';
fetch('https://tinyurl.com/api-create.php?url='+encodeURIComponent(url))
.then(function(res){return res.text();})
.then(function(short){
if(short.startsWith('http')){
var id=_storeClip(short);
r.innerHTML='<p style="font-weight:700;margin-bottom:.5rem">Short URL:</p><p style="font-family:monospace;font-size:1rem;background:var(--surface2);padding:.75rem;border-radius:8px;border:1px solid var(--border)"><a href="'+short+'" target="_blank" style="color:var(--primary)">'+short+'</a></p><button class="copy-btn" onclick="copyStored(\''+id+'\')">📋 Copy</button>';
showNotification('Shortened!');
} else { r.innerHTML='<p style="color:var(--danger)">Failed to shorten URL.</p>'; }
}).catch(function(){r.innerHTML='<p style="color:var(--danger)">Failed — API unreachable. Try again.</p>';});
}
// ===== FILE CONVERTER =====
function loadTextFilePreview() {
var f=document.getElementById('fcFile').files[0];if(!f)return;
var r=new FileReader();r.onload=function(e){document.getElementById('fcContent').value=e.target.result;document.getElementById('fcPreviewArea').style.display='block';};r.readAsText(f);
}
function execFileConvert() {
var content=document.getElementById('fcContent').value;
var format=document.getElementById('fcFormat').value;
if(!content){showNotification('Upload a file or load content','error');return;}
if(format==='txt'){var b=new Blob([content],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=ttOutName('','Converted','txt');a.click();showNotification('Downloaded!');return;}
if(format==='html'){var html='<!DOCTYPE html>\n<html>\n<head><meta charset="UTF-8"><title>Converted</title></head>\n<body>\n<pre style="font-family:sans-serif;white-space:pre-wrap">'+content.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</pre>\n</body>\n</html>';var b2=new Blob([html],{type:'text/html'});var a2=document.createElement('a');a2.href=URL.createObjectURL(b2);a2.download=ttOutName('','Converted','html');a2.click();showNotification('Downloaded!');return;}
if(format==='pdf'){loadPDFLibT(function(){ttMakeTextPdf(content).then(function(r){ttPdfDone(r.bytes,ttOutName('', 'Converted', 'pdf'),r.replaced);}).catch(function(e){showNotification('Failed: '+e.message,'error');});});}
}
// ===== ZIP EXTRACTOR =====
function execZIPExtract() {
var f=document.getElementById('zeFile').files[0];if(!f){showNotification('Upload a ZIP file','error');return;}
var r=document.getElementById('zeResult');r.innerHTML='<p style="color:var(--text-muted)">📦 Extracting...</p>';
loadJSZipT(function(){var reader=new FileReader();reader.onload=function(e){JSZip.loadAsync(e.target.result).then(function(zip){var html='<p style="font-weight:700;margin-bottom:.75rem">Files in '+f.name+':</p><div style="display:grid;gap:.3rem">';var files=[];zip.forEach(function(path,file){files.push({path:path,file:file});});
var downloads='<div style="margin-top:.75rem;display:flex;flex-wrap:wrap;gap:.5rem">';
files.forEach(function(entry){if(!entry.file.dir){html+='<div style="display:flex;justify-content:space-between;padding:.4rem .6rem;background:var(--surface2);border-radius:6px;font-size:.85rem"><span>📄 '+entry.path+'</span></div>';
downloads+='<button class="action-btn secondary" style="width:auto;padding:.4rem .75rem;font-size:.8rem" onclick="downloadZipEntry(\''+entry.path+'\')">⬇️ '+entry.path.split('/').pop()+'</button>';}});
html+=downloads+'</div></div>';r.innerHTML=html;
window._currentZip=zip;showNotification('Extracted!');}).catch(function(e){r.innerHTML='<p style="color:var(--danger)">Error: '+e.message+'</p>';});};reader.readAsArrayBuffer(f);});
}
function downloadZipEntry(path) {
if(!window._currentZip)return;
window._currentZip.file(path).async('blob').then(function(blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=path.split('/').pop();a.click();});
}
// ===== TEXT FILE MERGER =====
function updateTMList() {
var files=document.getElementById('tmFiles').files;var list=document.getElementById('tmList');
list.innerHTML=Array.from(files).map(function(f,i){return'<div>📄 '+(i+1)+'. '+f.name+'</div>';}).join('');
}
function execTxtMerge() {
var files=document.getElementById('tmFiles').files;
if(!files.length){showNotification('Select files','error');return;}
var sep=document.getElementById('tmSep').value;
var promises=Array.from(files).map(function(f){return new Promise(function(res){var r=new FileReader();r.onload=function(e){res(e.target.result);};r.readAsText(f);});});
Promise.all(promises).then(function(contents){
var merged=contents.join(sep.replace(/\\n/g,'\n'));
var blob=new Blob([merged],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ttOutName(files[0],'Merged','txt');a.click();
document.getElementById('tmResult').innerHTML='<p>Merged <strong>'+files.length+' files</strong> — <strong>'+(blob.size/1024).toFixed(1)+' KB</strong></p>';
showNotification('Merged & Downloaded!');
});
}
var _lastFocusedEl = null;
function openTool(toolName) {
if (!window.toolTemplates) return;
const tool = window.toolTemplates[toolName];
if (!tool) return;
_lastFocusedEl = document.activeElement;
document.getElementById('modalIcon').textContent = tool.icon;
document.getElementById('modalTitle').textContent = tool.title;
document.getElementById('modalBody').innerHTML = tool.content;
const modal = document.getElementById('toolModal');
modal.classList.add('active');
document.body.style.overflow = 'hidden';
// Update URL hash for shareability & SEO crawlability
if (history.pushState) { history.pushState(null, tool.title + ' - Tantool', (window.TT_URLS && window.TT_URLS[toolName]) ? window.TT_URLS[toolName] : '/p/tool.html?t=' + toolName); }
// Update page title for the open tool
document.title = tool.title + ' - Tantool';
// Focus first focusable element inside modal
requestAnimationFrame(function() {
const focusable = modal.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
if (focusable.length) focusable[0].focus();
});
}
function closeModal() {
document.getElementById('toolModal').classList.remove('active');
document.body.style.overflow = '';
if (history.pushState) { history.pushState(null, 'Tantool', window.location.pathname); }
document.title = 'Tantool – Free Online Tools';
if (_lastFocusedEl) { try { _lastFocusedEl.focus(); } catch(e){} }
}
// Focus trap inside modal + combined Escape key handler (merged from two listeners)
document.addEventListener('keydown', function(e) {
if (e.key === 'Escape') {
  if (document.getElementById('toolModal').classList.contains('active')) { closeModal(); return; }
  if (document.getElementById('cookieSettingsModal').classList.contains('open')) { closeCookieSettings(); return; }
  return;
}
if (e.key !== 'Tab') return;
const modal = document.getElementById('toolModal');
if (!modal.classList.contains('active')) return;
const focusable = Array.from(modal.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])'));
if (!focusable.length) return;
const first = focusable[0]; const last = focusable[focusable.length - 1];
if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus(); } }
else { if (document.activeElement === last) { e.preventDefault(); first.focus(); } }
});
document.getElementById('toolModal').addEventListener('click', function(e) { if (e.target.id === 'toolModal') closeModal(); });
var pdfLibLoaded = false, pdfjsLoaded = false;
var pdfLibCBs = [], pdfjsCBs = [];
function loadPDFLibT(cb) { if(pdfLibLoaded){cb();return;} pdfLibCBs.push(cb); if(pdfLibCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfLibCBs=[];showNotification('PDF library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=function(){clearTimeout(t);pdfLibLoaded=true;pdfLibCBs.forEach(f=>f());pdfLibCBs=[];}; s.onerror=function(){clearTimeout(t);pdfLibCBs=[];showNotification('Failed to load PDF library. Check your connection.','error');}; document.head.appendChild(s); }
function loadPDFJST(cb) { if(pdfjsLoaded){cb();return;} pdfjsCBs.push(cb); if(pdfjsCBs.length>1)return; var s=document.createElement('script'); var t=setTimeout(function(){pdfjsCBs=[];showNotification('PDF.js library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload=function(){clearTimeout(t);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';pdfjsLoaded=true;pdfjsCBs.forEach(f=>f());pdfjsCBs=[];}; s.onerror=function(){clearTimeout(t);pdfjsCBs=[];showNotification('Failed to load PDF.js library. Check your connection.','error');}; document.head.appendChild(s); }
function loadJSZipT(cb) { if(window.JSZip){cb();return;} var s=document.createElement('script'); var t=setTimeout(function(){showNotification('ZIP library timed out. Check your connection.','error');},15000); s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'; s.onload=function(){clearTimeout(t);cb();}; s.onerror=function(){clearTimeout(t);showNotification('Failed to load ZIP library. Check your connection.','error');}; document.head.appendChild(s); }
function handleUploadPDF(inputId,zoneId,nameId) { var f=document.getElementById(inputId).files[0]; if(!f)return; var nd=document.getElementById(nameId); if(nd){nd.textContent=f.name;nd.style.display='block';nd.style.marginTop='.5rem';nd.style.fontSize='.82rem';nd.style.color='var(--text-muted)';} if(zoneId){var z=document.getElementById(zoneId);if(z)z.style.borderColor='var(--primary)';} }
function handleMultiUploadPDF(inputId,zoneId,listId) { var files=document.getElementById(inputId).files; var list=document.getElementById(listId); if(!files.length)return; var html=''; for(var i=0;i<files.length;i++){html+='<div style="font-size:.82rem;color:var(--text-muted);margin:.2rem 0;">📄 '+files[i].name+'</div>';} list.innerHTML=html; if(zoneId)document.getElementById(zoneId).style.borderColor='var(--primary)'; }
function readPDFArrayBuffer(file) { return new Promise((res,rej)=>{var r=new FileReader();r.onload=e=>res(e.target.result);r.onerror=rej;r.readAsArrayBuffer(file);}); }
function downloadPDFBlob(blob,name) { var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000); }
function ttOutName(src, action, ext) { var name=''; if(src){ name=(typeof src==='string')?src:(src.name||''); } var base=name.replace(/\.[^.\/\\]+$/,''); base=base.replace(/[\/\\:*?"<>|]/g,' ').replace(/\s+/g,' ').trim(); if(base.length>80){ base=base.slice(0,80).trim(); } return (base?base+' '+action:action)+' by Tantool.'+ext; }
function setPDFProgress(barId,pct) { var b=document.getElementById(barId);if(b)b.style.width=pct+'%'; }
function showPDFProgress(wrapId) { var e=document.getElementById(wrapId);if(e)e.style.display='block'; }
function hidePDFProgress(wrapId) { var e=document.getElementById(wrapId);if(e)e.style.display='none'; }
function parsePDFPageRanges(str,total) { var pages=[]; String(str).replace(/[\u2012-\u2015\u2212]/g,'-').split(',').forEach(p=>{p=p.trim();if(!p)return;if(p.includes('-')){var[a,b]=p.split('-').map(Number);for(let i=a;i<=Math.min(b,total);i++)if(i>=1)pages.push(i);}else{var n=parseInt(p);if(!isNaN(n)&&n>=1&&n<=total)pages.push(n);}}); return [...new Set(pages)].sort((a,b)=>a-b); }
function runMergePDF() { var files=document.getElementById('mergeFiles').files; if(files.length<2){showNotification('Select 2+ PDFs','error');return;} showPDFProgress('mergeProgress'); loadPDFLibT(async ()=>{ try{ var merged=await window.PDFLib.PDFDocument.create(); for(var i=0;i<files.length;i++){setPDFProgress('mergeBar',Math.round((i/files.length)*80));var ab=await readPDFArrayBuffer(files[i]);var src=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var pages=await merged.copyPages(src,src.getPageIndices());pages.forEach(p=>merged.addPage(p));} var bytes=await merged.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(files[0], 'Merged', 'pdf'));setPDFProgress('mergeBar',100);showNotification('Merged!');setTimeout(()=>hidePDFProgress('mergeProgress'),2000);}catch(e){hidePDFProgress('mergeProgress');showNotification('Failed: '+e.message,'error');} }); }
function runSplitPDF() { var file=document.getElementById('splitFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('splitProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var src=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var total=src.getPageCount();var pages=parsePDFPageRanges(document.getElementById('splitRange').value,total);if(!pages.length){showNotification('Enter ranges','error');hidePDFProgress('splitProgress');return;} var doc=await window.PDFLib.PDFDocument.create();var copied=await doc.copyPages(src,pages.map(p=>p-1));copied.forEach(p=>doc.addPage(p));var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Split', 'pdf'));setPDFProgress('splitBar',100);showNotification('Split!');setTimeout(()=>hidePDFProgress('splitProgress'),2000);}catch(e){hidePDFProgress('splitProgress');showNotification('Failed: '+e.message,'error');} }); }
function runRotatePDF() { var file=document.getElementById('rotFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('rotProgress'); loadPDFLibT(async ()=>{ try{ var deg=parseInt(document.getElementById('rotDeg').value);var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});doc.getPages().forEach(p=>p.setRotation(window.PDFLib.degrees((p.getRotation().angle+deg)%360)));setPDFProgress('rotBar',90);var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Rotated', 'pdf'));setPDFProgress('rotBar',100);showNotification('Rotated!');setTimeout(()=>hidePDFProgress('rotProgress'),2000);}catch(e){hidePDFProgress('rotProgress');showNotification('Failed: '+e.message,'error');} }); }
function runDeletePagesPDF() { var file=document.getElementById('delFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('delProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var src=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var total=src.getPageCount();var toDel=parsePDFPageRanges(document.getElementById('delRange').value||'',total);var keepIdxs=[];for(var i=0;i<total;i++){if(toDel.indexOf(i+1)===-1)keepIdxs.push(i);}if(!keepIdxs.length){showNotification('Cannot delete all','error');hidePDFProgress('delProgress');return;}var doc=await window.PDFLib.PDFDocument.create();var copied=await doc.copyPages(src,keepIdxs);copied.forEach(p=>doc.addPage(p));var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Deleted', 'pdf'));setPDFProgress('delBar',100);showNotification('Deleted!');setTimeout(()=>hidePDFProgress('delProgress'),2000);}catch(e){hidePDFProgress('delProgress');showNotification('Failed: '+e.message,'error');} }); }
function runExtractPagesPDF() { var file=document.getElementById('extFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('extProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var src=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var total=src.getPageCount();var pages=parsePDFPageOrder(document.getElementById('extRange').value||'',total);if(!pages.length){showNotification('Enter ranges','error');hidePDFProgress('extProgress');return;}var doc=await window.PDFLib.PDFDocument.create();var copied=await doc.copyPages(src,pages.map(p=>p-1));copied.forEach(p=>doc.addPage(p));var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Extracted', 'pdf'));setPDFProgress('extBar',100);showNotification('Extracted!');setTimeout(()=>hidePDFProgress('extProgress'),2000);}catch(e){hidePDFProgress('extProgress');showNotification('Failed: '+e.message,'error');} }); }
var orgPDFDoc=null;
function loadOrgPagesPDF() { var file=document.getElementById('orgFile').files[0]; if(!file)return; loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);orgPDFDoc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var total=orgPDFDoc.getPageCount();document.getElementById('orgOrder').placeholder=Array.from({length:total},(_,i)=>i+1).join(', ');document.getElementById('orgPages').style.display='';}catch(e){showNotification('Failed','error');} }); }
function runOrganizePDF() { if(!orgPDFDoc){showNotification('Upload PDF','error');return;} showPDFProgress('orgProgress'); loadPDFLibT(async ()=>{ try{ var total=orgPDFDoc.getPageCount();var order=parsePDFPageOrder(document.getElementById('orgOrder').value||'',total);if(!order.length){showNotification('Enter order','error');hidePDFProgress('orgProgress');return;}var doc=await window.PDFLib.PDFDocument.create();var copied=await doc.copyPages(orgPDFDoc,order.map(p=>p-1));copied.forEach(p=>doc.addPage(p));var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(document.getElementById('orgFile').files[0], 'Organized', 'pdf'));setPDFProgress('orgBar',100);showNotification('Reordered!');setTimeout(()=>hidePDFProgress('orgProgress'),2000);}catch(e){hidePDFProgress('orgProgress');showNotification('Failed: '+e.message,'error');} }); }
var readerPDFDoc=null,readerPageNumT=1;
function loadPDFReaderTool() { var file=document.getElementById('readerFile').files[0]; if(!file)return; loadPDFJST(()=>{ var fr=new FileReader(); fr.onload=e=>{ pdfjsLib.getDocument({data:e.target.result}).promise.then(pdf=>{ readerPDFDoc=pdf;readerPageNumT=1;var ctrl=document.getElementById('readerControls');if(ctrl)ctrl.style.display='flex';renderReaderPagePDF(); }); }; fr.readAsArrayBuffer(file); }); }
function renderReaderPagePDF() { if(!readerPDFDoc)return; var zoom=parseFloat(document.getElementById('readerZoom').value)||1; var info=document.getElementById('readerPageInfo');if(info)info.textContent='Page '+readerPageNumT+' of '+readerPDFDoc.numPages; readerPDFDoc.getPage(readerPageNumT).then(page=>{ var vp=page.getViewport({scale:zoom});var canvas=document.getElementById('pdfReaderCanvas');canvas.width=vp.width;canvas.height=vp.height;page.render({canvasContext:canvas.getContext('2d'),viewport:vp}); }); }
function readerPagePDF(dir) { if(!readerPDFDoc)return; var np=readerPageNumT+dir; if(np<1||np>readerPDFDoc.numPages)return; readerPageNumT=np; renderReaderPagePDF(); }
function runNumberPagesPDF() { var file=document.getElementById('numFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('numProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var pages=doc.getPages();var start=parseInt(document.getElementById('numStart').value)||1;var prefix=document.getElementById('numPrefix').value||'';var pos=document.getElementById('numPos').value;var font=await doc.embedFont(window.PDFLib.StandardFonts.Helvetica);for(var i=0;i<pages.length;i++){var p=pages[i];var s=p.getSize();var txt=prefix+(start+i);var w=font.widthOfTextAtSize(txt,12);var x,y;if(pos==='bottom-center'){x=s.width/2-w/2;y=20;}else if(pos==='bottom-right'){x=s.width-w-20;y=20;}else if(pos==='bottom-left'){x=20;y=20;}else if(pos==='top-center'){x=s.width/2-w/2;y=s.height-32;}else{x=s.width-w-20;y=s.height-32;} p.drawText(txt,{x,y,size:12,font,color:window.PDFLib.rgb(0,0,0)});setPDFProgress('numBar',Math.round((i/pages.length)*90));}var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Numbered', 'pdf'));setPDFProgress('numBar',100);showNotification('Numbered!');setTimeout(()=>hidePDFProgress('numProgress'),2000);}catch(e){hidePDFProgress('numProgress');showNotification('Failed: '+e.message,'error');} }); }
function runWatermarkPDF() { var file=document.getElementById('wmFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('wmProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var pages=doc.getPages();var text=document.getElementById('wmText').value||'WATERMARK';var op=parseInt(document.getElementById('wmOp').value)/100;var sz=parseInt(document.getElementById('wmSize').value)||48;var font=await doc.embedFont(window.PDFLib.StandardFonts.HelveticaBold);for(var i=0;i<pages.length;i++){var p=pages[i];var pw=p.getWidth(),ph=p.getHeight();var tw=font.widthOfTextAtSize(text,sz);p.drawText(text,{x:pw/2-tw/2,y:ph/2-sz/2,size:sz,font,opacity:op,rotate:window.PDFLib.degrees(45),color:window.PDFLib.rgb(0.5,0.5,0.5)});setPDFProgress('wmBar',Math.round((i/pages.length)*90));}var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Watermarked', 'pdf'));setPDFProgress('wmBar',100);showNotification('Watermarked!');setTimeout(()=>hidePDFProgress('wmProgress'),2000);}catch(e){hidePDFProgress('wmProgress');showNotification('Failed: '+e.message,'error');} }); }
function runCropPDF() { var file=document.getElementById('cropFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('cropProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var pages=doc.getPages();var t=parseInt(document.getElementById('cropTop').value)||0;var b=parseInt(document.getElementById('cropBot').value)||0;var l=parseInt(document.getElementById('cropLeft').value)||0;var r=parseInt(document.getElementById('cropRight').value)||0;for(var i=0;i<pages.length;i++){var p=pages[i];var s=p.getSize();p.setCropBox(l,b,s.width-l-r,s.height-t-b);setPDFProgress('cropBar',Math.round((i/pages.length)*90));}var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Cropped', 'pdf'));setPDFProgress('cropBar',100);showNotification('Cropped!');setTimeout(()=>hidePDFProgress('cropProgress'),2000);}catch(e){hidePDFProgress('cropProgress');showNotification('Failed: '+e.message,'error');} }); }
function runRedactPDF() {
var file=document.getElementById('redFile').files[0];
if(!file){showNotification('Upload PDF','error');return;}
var terms=document.getElementById('redText').value.trim();
if(!terms){showNotification('Enter text to redact','error');return;}
var words=terms.split('\n').map(s=>s.trim()).filter(Boolean);
loadPDFJST(()=>{loadPDFLibT(async()=>{
try{
var fr=new FileReader();
fr.onload=async e=>{
var srcDoc=await window.PDFLib.PDFDocument.load(e.target.result,{ignoreEncryption:true});
var pdfjs=await pdfjsLib.getDocument({data:e.target.result}).promise;
var pages=srcDoc.getPages();
for(var i=0;i<pages.length;i++){
var pjsPage=await pdfjs.getPage(i+1);
var tc=await pjsPage.getTextContent();
var vp=pjsPage.getViewport({scale:1});
var pg=pages[i];var ph=pg.getHeight();
tc.items.forEach(function(item){
words.forEach(function(w){
if(item.str.toLowerCase().includes(w.toLowerCase())){
var tx=item.transform;
var x=tx[4],y=tx[5];
var sw=item.width,sh=item.height||12;
pg.drawRectangle({x:x,y:tx[5]-sh*0.25,width:sw,height:sh*1.2,color:window.PDFLib.rgb(0,0,0)});
}
});
});
}
var bytes=await srcDoc.save();
downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Redacted', 'pdf'));
showNotification('Redacted!');
};
fr.readAsArrayBuffer(file);
}catch(e){showNotification('Failed: '+e.message,'error');}
});});
}
var formPDFDoc=null;
function loadFormFieldsPDF() { var file=document.getElementById('formFile').files[0]; if(!file)return; loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);formPDFDoc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});var form=formPDFDoc.getForm();var fields=form.getFields();if(!fields.length){showNotification('No fields','error');return;}var html='<p style="font-size:.82rem;color:var(--text-muted);margin-bottom:1rem;">'+fields.length+' fields:</p>';fields.forEach(f=>{var name=f.getName();var safeName=name.replace(/\W/g,'_');var ftype='text';try{form.getCheckBox(name);ftype='checkbox';}catch(e2){}try{form.getDropdown(name);ftype='dropdown';}catch(e2){}if(ftype==='checkbox'){html+='<div class="tool-area" style="display:flex;align-items:center;gap:.75rem"><input type="checkbox" id="ff_'+safeName+'" data-fname="'+name+'"><label for="ff_'+safeName+'">'+name+'</label></div>';}else if(ftype==='dropdown'){var opts=[];try{opts=form.getDropdown(name).getOptions();}catch(e2){}html+='<div class="tool-area"><label>'+name+'</label><select id="ff_'+safeName+'" data-fname="'+name+'">'+(opts.length?opts.map(function(o){return'<option>'+o+'</option>';}).join(''):'<option></option>')+'</select></div>';}else{html+='<div class="tool-area"><label>'+name+'</label><input type="text" id="ff_'+safeName+'" data-fname="'+name+'" placeholder="'+name+'"></div>';}});document.getElementById('formFields').innerHTML=html;document.getElementById('formFields').style.display='';document.getElementById('formSaveBtn').style.display='';showNotification('Loaded');}catch(e){showNotification('Failed: '+e.message,'error');} }); }
function runFormFillPDF() { if(!formPDFDoc){showNotification('Load form','error');return;} showPDFProgress('formProgress'); loadPDFLibT(async ()=>{ try{ var form=formPDFDoc.getForm();document.querySelectorAll('#formFields [data-fname]').forEach(inp=>{var fname=inp.getAttribute('data-fname');try{if(inp.tagName==='SELECT'){var f=form.getDropdown(fname);if(f)f.select(inp.value);}else if(inp.type==='checkbox'){var f=form.getCheckBox(fname);if(f){if(inp.checked)f.check();else f.uncheck();}}else{var f=form.getTextField(fname);if(f)f.setText(inp.value);}}catch(e){}});setPDFProgress('formBar',90);var bytes=await formPDFDoc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(document.getElementById('formFile').files[0], 'Filled', 'pdf'));setPDFProgress('formBar',100);showNotification('Saved!');setTimeout(()=>hidePDFProgress('formProgress'),2000);}catch(e){hidePDFProgress('formProgress');showNotification('Failed: '+e.message,'error');} }); }
function runPDFToImagesTool(inputId,progressId,barId,mode) { var file=document.getElementById(inputId).files[0]; if(!file){showNotification('Upload PDF','error');return;} var scaleEl=document.getElementById(inputId==='p2jFile'?'p2jScale':'p2pDPI');var scale=scaleEl?parseFloat(scaleEl.value):2;var fmt=mode==='jpg'?(document.getElementById('p2jFormat')?document.getElementById('p2jFormat').value:'jpeg'):'png';showPDFProgress(progressId); loadPDFJST(()=>{ loadJSZipT(()=>{ var fr=new FileReader(); fr.onload=e=>{ pdfjsLib.getDocument({data:e.target.result}).promise.then(async pdf=>{ var zip=new JSZip();for(var i=1;i<=pdf.numPages;i++){setPDFProgress(barId,Math.round((i/pdf.numPages)*90));var page=await pdf.getPage(i);var vp=page.getViewport({scale});var canvas=document.createElement('canvas');canvas.width=vp.width;canvas.height=vp.height;await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;var base64=canvas.toDataURL('image/'+fmt,0.92).split(',')[1];zip.file('page_'+i+(fmt==='jpeg'?'.jpg':'.png'),base64,{base64:true});}var blob=await zip.generateAsync({type:'blob'});downloadPDFBlob(blob,ttOutName(file, 'Images', 'zip'));setPDFProgress(barId,100);showNotification('Converted!');setTimeout(()=>hidePDFProgress(progressId),2000); }); }; fr.readAsArrayBuffer(file); }); }); }
function runJPGToPDFTool() { var files=document.getElementById('j2pFiles').files; if(!files.length){showNotification('Select images','error');return;} showPDFProgress('j2pProgress'); loadPDFLibT(async ()=>{ try{ var doc=await window.PDFLib.PDFDocument.create();var size=document.getElementById('j2pSize').value;for(var i=0;i<files.length;i++){setPDFProgress('j2pBar',Math.round((i/files.length)*90));var ab=await readPDFArrayBuffer(files[i]);var mt=files[i].type;var img;try{if(mt==='image/png')img=await doc.embedPng(ab);else img=await doc.embedJpg(ab);}catch(e){var blob=new Blob([ab],{type:mt});var url=URL.createObjectURL(blob);var imgEl=await new Promise(res=>{var i2=new Image();i2.onload=()=>res(i2);i2.src=url;});var cv=document.createElement('canvas');cv.width=imgEl.naturalWidth;cv.height=imgEl.naturalHeight;cv.getContext('2d').drawImage(imgEl,0,0);var jpgData=cv.toDataURL('image/jpeg',0.92).split(',')[1];var bArr=atob(jpgData);var u8=new Uint8Array(bArr.length);for(var k=0;k<bArr.length;k++)u8[k]=bArr.charCodeAt(k);img=await doc.embedJpg(u8.buffer);URL.revokeObjectURL(url);}var iDims=img.scale(1);var pgW,pgH;if(size==='A4'){pgW=595;pgH=842;}else if(size==='Letter'){pgW=612;pgH=792;}else{pgW=iDims.width;pgH=iDims.height;}var page=doc.addPage([pgW,pgH]);var sc=Math.min(pgW/iDims.width,pgH/iDims.height);var w=iDims.width*sc,h=iDims.height*sc;page.drawImage(img,{x:(pgW-w)/2,y:(pgH-h)/2,width:w,height:h});}var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(files[0], 'Converted', 'pdf'));setPDFProgress('j2pBar',100);showNotification('Converted!');setTimeout(()=>hidePDFProgress('j2pProgress'),2000);}catch(e){hidePDFProgress('j2pProgress');showNotification('Failed: '+e.message,'error');} }); }
var signPDFData=null;
function loadSignPDFTool() { var file=document.getElementById('signFile').files[0]; if(!file)return; var fr=new FileReader();fr.onload=e=>{signPDFData=e.target.result;document.getElementById('signPanel').style.display='';setTimeout(initSigCanvasPDF,100);showNotification('Loaded');};fr.readAsArrayBuffer(file); }
var sigDrawingPDF=false,sigLastXP=0,sigLastYP=0;
function initSigCanvasPDF() { var cv=document.getElementById('sigCanvas');if(!cv)return; cv.addEventListener('mousedown',e=>{sigDrawingPDF=true;var r=cv.getBoundingClientRect();sigLastXP=(e.clientX-r.left)*(cv.width/r.width);sigLastYP=(e.clientY-r.top)*(cv.height/r.height);}); cv.addEventListener('mousemove',e=>{if(!sigDrawingPDF)return;var r=cv.getBoundingClientRect();var x=(e.clientX-r.left)*(cv.width/r.width),y=(e.clientY-r.top)*(cv.height/r.height);var ctx=cv.getContext('2d');ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sigLastXP,sigLastYP);ctx.lineTo(x,y);ctx.stroke();sigLastXP=x;sigLastYP=y;}); cv.addEventListener('mouseup',()=>sigDrawingPDF=false); cv.addEventListener('mouseleave',()=>sigDrawingPDF=false); cv.addEventListener('touchstart',e=>{e.preventDefault();var t=e.touches[0],r=cv.getBoundingClientRect();sigDrawingPDF=true;sigLastXP=(t.clientX-r.left)*(cv.width/r.width);sigLastYP=(t.clientY-r.top)*(cv.height/r.height);},{passive:false}); cv.addEventListener('touchmove',e=>{e.preventDefault();if(!sigDrawingPDF)return;var t=e.touches[0],r=cv.getBoundingClientRect();var x=(t.clientX-r.left)*(cv.width/r.width),y=(t.clientY-r.top)*(cv.height/r.height);var ctx=cv.getContext('2d');ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sigLastXP,sigLastYP);ctx.lineTo(x,y);ctx.stroke();sigLastXP=x;sigLastYP=y;},{passive:false}); cv.addEventListener('touchend',()=>sigDrawingPDF=false); }
function clearSigPDF() { var cv=document.getElementById('sigCanvas');if(cv){var ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);} }
function runSignPDFTool() { if(!signPDFData){showNotification('Upload PDF','error');return;} showPDFProgress('signProgress'); loadPDFLibT(async ()=>{ try{ var doc=await window.PDFLib.PDFDocument.load(signPDFData,{ignoreEncryption:true});var pages=doc.getPages();var pageNum=Math.min(parseInt(document.getElementById('signPage').value)||1,pages.length)-1;var p=pages[pageNum];var pw=p.getWidth(),ph=p.getHeight();var xPct=parseInt(document.getElementById('sigX').value)/100;var yPct=1-parseInt(document.getElementById('sigY').value)/100;var cv=document.getElementById('sigCanvas');if(!cv){showNotification('Canvas not found','error');return;}var base64=cv.toDataURL('image/png').split(',')[1];var bArr=atob(base64);var u8=new Uint8Array(bArr.length);for(var i=0;i<bArr.length;i++)u8[i]=bArr.charCodeAt(i);var img=await doc.embedPng(u8.buffer);var iDims=img.scale(0.3);p.drawImage(img,{x:pw*xPct,y:ph*yPct-iDims.height,width:iDims.width,height:iDims.height,opacity:0.9});setPDFProgress('signBar',90);var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(document.getElementById('signFile').files[0], 'Signed', 'pdf'));setPDFProgress('signBar',100);showNotification('Signed!');setTimeout(()=>hidePDFProgress('signProgress'),2000);}catch(e){hidePDFProgress('signProgress');showNotification('Failed: '+e.message,'error');} }); }
function runUnlockPDFTool() { var file=document.getElementById('ulkFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} var pass=document.getElementById('ulkPass').value; showPDFProgress('ulkProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{password:pass,ignoreEncryption:false});setPDFProgress('ulkBar',80);var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Unlocked', 'pdf'));setPDFProgress('ulkBar',100);showNotification('Unlocked!');setTimeout(()=>hidePDFProgress('ulkProgress'),2000);}catch(e){hidePDFProgress('ulkProgress');showNotification('Failed','error');} }); }
function runProtectPDFTool() { var file=document.getElementById('prtFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} showPDFProgress('prtProgress'); loadPDFLibT(async ()=>{ try{ var ab=await readPDFArrayBuffer(file);var doc=await window.PDFLib.PDFDocument.load(ab,{ignoreEncryption:true});setPDFProgress('prtBar',80);var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Protected', 'pdf'));setPDFProgress('prtBar',100);showNotification('Saved as read-only copy!');setTimeout(()=>hidePDFProgress('prtProgress'),2000);}catch(e){hidePDFProgress('prtProgress');showNotification('Failed: '+e.message,'error');} }); }
function runFlattenPDFTool() { var file=document.getElementById('flatFile').files[0]; if(!file){showNotification('Upload PDF','error');return;} var q=2; showPDFProgress('flatProgress'); loadPDFJST(()=>{ loadPDFLibT(async ()=>{ var fr=new FileReader(); fr.onload=async e=>{ try{ var pdfDoc=await pdfjsLib.getDocument({data:e.target.result}).promise;var newDoc=await window.PDFLib.PDFDocument.create();for(var i=1;i<=pdfDoc.numPages;i++){setPDFProgress('flatBar',Math.round((i/pdfDoc.numPages)*85));var page=await pdfDoc.getPage(i);var vp=page.getViewport({scale:q});var canvas=document.createElement('canvas');canvas.width=vp.width;canvas.height=vp.height;await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;var base64=canvas.toDataURL('image/jpeg',0.92).split(',')[1];var bArr=atob(base64);var u8=new Uint8Array(bArr.length);for(var k=0;k<bArr.length;k++)u8[k]=bArr.charCodeAt(k);var img=await newDoc.embedJpg(u8.buffer);var iDims=img.scale(1/q);var np=newDoc.addPage([iDims.width,iDims.height]);np.drawImage(img,{x:0,y:0,width:iDims.width,height:iDims.height});}setPDFProgress('flatBar',95);var bytes=await newDoc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName(file, 'Flattened', 'pdf'));setPDFProgress('flatBar',100);showNotification('Flattened!');setTimeout(()=>hidePDFProgress('flatProgress'),2000);}catch(e){hidePDFProgress('flatProgress');showNotification('Failed: '+e.message,'error');} }; fr.readAsArrayBuffer(file); }); }); }
var scanPagesPDF=[],camStreamPDF=null;
function startCameraPDF() { navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(stream=>{ camStreamPDF=stream;var video=document.getElementById('scanVideo');video.srcObject=stream;video.style.display='';video.play();document.getElementById('scanControls').innerHTML='<button class="action-btn" onclick="captureFramePDF()">📸 Capture</button><button class="action-btn secondary" onclick="stopCameraPDF()">⏹ Stop</button>'; }).catch(e=>showNotification('Camera denied','error')); }
function captureFramePDF() { var video=document.getElementById('scanVideo');var canvas=document.createElement('canvas');canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext('2d').drawImage(video,0,0);scanPagesPDF.push(canvas.toDataURL('image/jpeg',0.9));var captures=document.getElementById('scanCaptures');var thumb=document.createElement('img');thumb.src=scanPagesPDF[scanPagesPDF.length-1];thumb.style.cssText='width:70px;height:52px;object-fit:cover;border-radius:6px;border:2px solid var(--primary);';captures.appendChild(thumb);document.getElementById('scanSaveWrap').style.display='';var countEl=document.getElementById('scanCount');if(countEl)countEl.textContent=scanPagesPDF.length+' page'+(scanPagesPDF.length===1?'':'s')+' captured';showNotification('Page '+scanPagesPDF.length+' captured!'); }
function stopCameraPDF() { if(camStreamPDF){camStreamPDF.getTracks().forEach(t=>t.stop());camStreamPDF=null;}var v=document.getElementById('scanVideo');if(v)v.style.display='none';var sc=document.getElementById('scanControls');if(sc)sc.innerHTML='<button class="action-btn" onclick="startCameraPDF()">📷 Start Camera</button>'; }
function runScanToPDFTool() { if(!scanPagesPDF.length){showNotification('Capture pages','error');return;} loadPDFLibT(async ()=>{ try{ var doc=await window.PDFLib.PDFDocument.create();for(var i=0;i<scanPagesPDF.length;i++){var base64=scanPagesPDF[i].split(',')[1];var bArr=atob(base64);var u8=new Uint8Array(bArr.length);for(var k=0;k<bArr.length;k++)u8[k]=bArr.charCodeAt(k);var img=await doc.embedJpg(u8.buffer);var d=img.scale(1);var pg=doc.addPage([d.width,d.height]);pg.drawImage(img,{x:0,y:0,width:d.width,height:d.height});}var bytes=await doc.save();downloadPDFBlob(new Blob([bytes],{type:'application/pdf'}),ttOutName('', 'Scanned', 'pdf'));showNotification('Saved!');}catch(e){showNotification('Failed: '+e.message,'error');} }); }

(function() {
  if (!window.location.search.includes('_toolload=1')) return;

  function doSend() {
    if (!window.toolTemplates) return;

    // Correct function names matching actual JS definitions
    var execFns = [
      'executeQRCode','executePassword','executeBase64Encode','executeBase64Decode',
      'executeJSONFormat','executeJSONMinify','executeColorConvert',
      'executeTextCase','executeWordCount','executeURLEncode','executeURLDecode',
      'executeHash','executeLoremIpsum','executeHTMLEncode','executeHTMLDecode',
      'executeUUID','execBMI','execLoanCalc','execMortgageCalc',
      'execInterestCalc','execPct1','execPct2','execPct3',
      'execCSSMinify','execCSSBeautify',
      'execJSMinify','execXMLFormat','execXMLMinify',
      'execCSVtoJSON','execJSONtoCSV','execIPLookup','execUAParser',
      'execMetaTagGen','execKeywordDensity','execMetaAnalyze','execSitemapGen',
      'sciCalcFn','sciInput','execFileConvert',
      'runCompressPDF','runMergePDF','runSplitPDF','runRotatePDF',
      'runDeletePagesPDF','runExtractPagesPDF','runOrganizePDF',
      'runWatermarkPDF','runNumberPagesPDF',
      'loadSignPDFTool','clearSigPDF','runSignPDFTool',
      'loadPDFReaderTool','readerPagePDF','renderReaderPagePDF',
      'runFormFillPDF','loadFormFieldsPDF',
      'runRedactPDF','runCropPDF','runFlattenPDFTool',
      'runUnlockPDFTool','runProtectPDFTool','runScanToPDFTool','startCameraPDF',
      'runPDFToTextTool','runPDFToImagesTool','runJPGToPDFTool',
      'runHTMLToPDFTool','runTXTToPDFTool','runRTFToPDFTool','runODTToPDFTool',
      'mcScan','mcClean','ntEl','ntEsc','ntNotify','ntCopy','fb','ntDownload','ntDownloadId','ntLoadScript','ntFmt','ntCard','ntGrid','ntBig','ntMsg','ntISO','ntD','ntLeap','ntDim','ntYMD','ntPlural','ntLong','ntBday','ntAge','ntAgeToday','ntWeekendSet','ntDiff','ntAddMonths','ntAdd','ntUcKatha','ntUcFactor','ntUcConv','ntUcFmt','ntUcFill','ntUcCat','ntUcSwap','ntUcCalc','ntCgGradeOptions','ntCgScale','ntCgAdd','ntCgDel','ntCgLetter5','ntCgCalc','ntNw99','ntNw999','ntNwIntl','ntNwSA','ntNwBn999','ntNwBn','ntNwNorm','ntToBnDigits','ntGroupIntl','ntGroupSA','ntNwCase','ntNwOnCur','ntNumWords','en','bn','block','ntBg','ntBHal','ntBPre','ntBPost','ntBKar','ntBBanj','ntBNukta','ntBMapList','ntBReorder','ntBijoyToUnicode','ntBFixAscii','ntUnicodeToBijoy','ntBjMode','ntBjRun','ntBjSwap','ntBjClear','ntTcTokens','ntTcKey','ntDiffOps','ntCompare','ntCompareSwap','ntDedupe','ntSortLines','num','ntSz','ntHeicRun','ntOcrPreview','ntOcrRun','execImgCompress','execImgResize','execImgConvert','execFavicon','loadImgPreview',
      'execSSLCheck','execPassStrength',
      'downloadZipEntry','loadOrgPagesPDF',
      'loadPDFLibT','loadPDFJST','loadJSZipT',
      'downloadPDFBlob','readPDFArrayBuffer','handleUploadPDF','handleMultiUploadPDF',
      'displayTextResult','copyStored','showNotification','generateQRCode',
      'copyToClipboard','calcInput',
      '_doQR','_storeClip','generatePassword','checkPasswordStrength',
      'generateHash','generateLoremIpsum','generateUUID','formatXML',
      'getCanvasFromImgInput','showPDFProgress','hidePDFProgress',
      'setPDFProgress','parsePDFPageRanges','captureFramePDF','stopCameraPDF'
    ];

    var scriptParts = [];
    execFns.forEach(function(name) {
      if (typeof window[name] === 'function') {
        scriptParts.push('window.' + name + '=' + window[name].toString() + ';');
      }
    });

    // Send helper data objects
    if (window._convRates) {
      scriptParts.push('window._convRates=' + JSON.stringify(window._convRates) + ';');
    }
    if (window._fxRates) {
      scriptParts.push('window._fxRates=' + JSON.stringify(window._fxRates) + ';');
    }
    // Initialize clipboard store on tool page
    scriptParts.push('window._clipboardStore=window._clipboardStore||{};');
    scriptParts.push('window._clipboardId=window._clipboardId||0;');

    // Build lean templates (strip rich content to reduce payload size)
    var leanTemplates = {};
    Object.keys(window.toolTemplates).forEach(function(k) {
      var t = window.toolTemplates[k];
      var leanContent = t.content || '';
      var richIdx = leanContent.indexOf('<div style="margin-top:2rem');
      if (richIdx > 0) { leanContent = leanContent.substring(0, richIdx); }
      leanTemplates[k] = { title: t.title, icon: t.icon, content: leanContent };
    });

    window.parent.postMessage({
      type: 'tantool-templates',
      templates: leanTemplates,
      scripts: scriptParts.join('\n')
    }, '*');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', doSend);
  } else {
    doSend();
  }
})();



// ===== Tantool pages: contact form + cookie-settings link (markup lives in Blogger Pages) =====
function ttHtmlToPlainText(html) {
  var t = String(html)
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n\u2022 ')
    .replace(/<\/(p|div|h[1-6]|li|tr|section|article|header|footer|blockquote|pre|table|ul|ol|dd|dt)>/gi, '\n')
    .replace(/<\/(td|th)>/gi, '  ')
    .replace(/<[^>]+>/g, '');
  var ta = document.createElement('textarea'); ta.innerHTML = t;
  return ta.value.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function ttRtfToText(s) {
  var out = [], depth = 0, skipAt = -1, i = 0, atStart = false, uc = 1;
  var dest = /^(fonttbl|colortbl|stylesheet|info|pict|header|footer|footnote|generator|listtable|listoverridetable|revtbl|rsidtbl|themedata|colorschememapping|datastore|latentstyles|xmlnstbl|fldinst|bkmkstart|bkmkend|object|private)$/;
  while (i < s.length) {
    var ch = s.charAt(i);
    if (ch === '{') { depth++; i++; atStart = true; if (s.charAt(i) === '\\' && s.charAt(i + 1) === '*') { if (skipAt < 0) skipAt = depth; i += 2; } continue; }
    if (ch === '}') { if (skipAt === depth) skipAt = -1; depth--; i++; atStart = false; continue; }
    if (ch === '\\') {
      var nx = s.charAt(i + 1);
      if (nx === '\\' || nx === '{' || nx === '}') { if (skipAt < 0) out.push(nx); i += 2; atStart = false; continue; }
      if (nx === "'") { if (skipAt < 0) out.push(String.fromCharCode(parseInt(s.substr(i + 2, 2), 16) || 63)); i += 4; atStart = false; continue; }
      var m = /^\\([a-zA-Z]+)(-?\d+)? ?/.exec(s.slice(i, i + 40));
      if (m) {
        var w = m[1], p = m[2]; i += m[0].length;
        if (atStart && dest.test(w) && skipAt < 0) skipAt = depth;
        atStart = false;
        if (skipAt < 0) {
          if (w === 'par' || w === 'line' || w === 'sect' || w === 'page') out.push('\n');
          else if (w === 'tab') out.push('\t');
          else if (w === 'emdash') out.push('\u2014'); else if (w === 'endash') out.push('\u2013');
          else if (w === 'lquote') out.push('\u2018'); else if (w === 'rquote') out.push('\u2019');
          else if (w === 'ldblquote') out.push('\u201c'); else if (w === 'rdblquote') out.push('\u201d');
          else if (w === 'bullet') out.push('\u2022');
          else if (w === 'uc') uc = parseInt(p, 10) || 1;
          else if (w === 'u' && p !== undefined) { var cp = parseInt(p, 10); if (cp < 0) cp += 65536; out.push(String.fromCharCode(cp)); i += uc; }
        }
        continue;
      }
      i += 2; atStart = false; continue;
    }
    if (ch === '\r' || ch === '\n') { i++; continue; }
    if (skipAt < 0) out.push(ch);
    atStart = false; i++;
  }
  return out.join('').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function ttOdtToText(xml) {
  var b = /<office:body[\s\S]*<\/office:body>/.exec(xml); xml = b ? b[0] : xml;
  var t = xml
    .replace(/<text:line-break\s*\/>/g, '\n').replace(/<text:tab\s*\/>/g, '\t')
    .replace(/<text:s(?:\s[^>]*)?\/>/g, ' ')
    .replace(/<text:list-item[^>]*>/g, '\n\u2022 ')
    .replace(/<\/text:(p|h)>/g, '\n')
    .replace(/<[^>]+>/g, '');
  var ta = document.createElement('textarea'); ta.innerHTML = t;
  return ta.value.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function ttMakeTextPdf(text) {
  var PL = window.PDFLib;
  return PL.PDFDocument.create().then(function(doc) {
    return doc.embedFont(PL.StandardFonts.Helvetica).then(function(font) {
      var allowed = {}, replaced = 0, cs = font.getCharacterSet();
      for (var a = 0; a < cs.length; a++) allowed[cs[a]] = true;
      var clean = '';
      text = String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '    ');
      for (var j = 0; j < text.length; j++) {
        var cp = text.codePointAt(j); var chs = String.fromCodePoint(cp); if (cp > 0xffff) j++;
        if (cp === 10 || allowed[cp]) clean += chs; else { clean += '?'; replaced++; }
      }
      var size = 11, lh = 15.5, mx = 50, top = 790, bottom = 50, maxW = 595 - 2 * mx;
      var page = doc.addPage([595, 842]), y = top;
      function flush(line) { if (y < bottom) { page = doc.addPage([595, 842]); y = top; } if (line) page.drawText(line, { x: mx, y: y, size: size, font: font, color: PL.rgb(0, 0, 0) }); y -= lh; }
      clean.split('\n').forEach(function(para) {
        if (!para.trim()) { flush(''); return; }
        var words = para.split(' '), line = '';
        words.forEach(function(w) {
          while (font.widthOfTextAtSize(w, size) > maxW) {
            var cut = w.length; while (cut > 1 && font.widthOfTextAtSize(w.slice(0, cut), size) > maxW) cut--;
            if (line) { flush(line); line = ''; }
            flush(w.slice(0, cut)); w = w.slice(cut);
          }
          var test = line ? line + ' ' + w : w;
          if (font.widthOfTextAtSize(test, size) <= maxW) line = test; else { flush(line); line = w; }
        });
        if (line) flush(line);
      });
      return doc.save().then(function(bytes) { return { bytes: bytes, replaced: replaced }; });
    });
  });
}
function ttPdfNote(msg) {
  var host = document.querySelector('.tool-area-standalone') || document.getElementById('modalBody');
  if (!host) return;
  var el = document.getElementById('ttPdfWarn');
  if (!el) {
    el = document.createElement('p'); el.id = 'ttPdfWarn'; el.style.cssText = 'font-size:.85rem;color:var(--text-muted);margin:.75rem 0 0';
    var ex = host.querySelector('div[style*="border-top"]');
    if (ex) host.insertBefore(el, ex); else host.appendChild(el);
  }
  el.textContent = msg; el.style.display = msg ? 'block' : 'none';
}
function ttPdfDone(bytes, name, replaced) {
  downloadPDFBlob(new Blob([bytes], { type: 'application/pdf' }), name);
  if (replaced) { ttPdfNote('Note: ' + replaced + ' character(s) from scripts this PDF font cannot show (for example Bengali or Arabic) were replaced with ?.'); showNotification('Downloaded (some characters replaced)'); }
  else { ttPdfNote(''); showNotification('Converted!'); }
}
function runTXTToPDFTool() {
  var el = document.getElementById('t2pText'); var text = el ? el.value : '';
  if (!text.trim()) { showNotification('Enter text', 'error'); return; }
  loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName('', 'Converted', 'pdf'), r.replaced); }).catch(function(e) { showNotification('Failed: ' + e.message, 'error'); }); });
}
function runHTMLToPDFTool() {
  var el = document.getElementById('htpCode'); var html = el ? el.value : '';
  if (!html.trim()) { showNotification('Enter HTML', 'error'); return; }
  var text = ttHtmlToPlainText(html);
  if (!text) { showNotification('No visible text found in that HTML', 'error'); return; }
  loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName('', 'Converted', 'pdf'), r.replaced); }).catch(function(e) { showNotification('Failed: ' + e.message, 'error'); }); });
}
function runRTFToPDFTool() {
  var file = document.getElementById('rtfFile').files[0];
  if (!file) { showNotification('Upload RTF', 'error'); return; }
  var fr = new FileReader();
  fr.onload = function(e) {
    var text = ttRtfToText(String(e.target.result));
    if (!text) { showNotification('No text found in that RTF file', 'error'); return; }
    loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName(document.getElementById('rtfFile').files[0], 'Converted', 'pdf'), r.replaced); }).catch(function(err) { showNotification('Failed: ' + err.message, 'error'); }); });
  };
  fr.readAsText(file);
}
function runODTToPDFTool() {
  var file = document.getElementById('odtFile').files[0];
  if (!file) { showNotification('Upload ODT', 'error'); return; }
  loadJSZipT(function() {
    var fr = new FileReader();
    fr.onload = function(e) {
      JSZip.loadAsync(e.target.result).then(function(zip) { return zip.file('content.xml').async('string'); }).then(function(xml) {
        var text = ttOdtToText(xml);
        if (!text) { showNotification('No text found in that ODT file', 'error'); return; }
        loadPDFLibT(function() { ttMakeTextPdf(text).then(function(r) { ttPdfDone(r.bytes, ttOutName(document.getElementById('odtFile').files[0], 'Converted', 'pdf'), r.replaced); }); });
      }).catch(function(err) { showNotification('Failed: ' + err.message, 'error'); });
    };
    fr.readAsArrayBuffer(file);
  });
}
function parsePDFPageOrder(str, total) {
  var out = [];
  String(str).replace(/[\u2012-\u2015\u2212]/g, '-').split(',').forEach(function(tok) {
    tok = tok.trim(); if (!tok) return;
    var m = /^(\d+)\s*-\s*(\d+)$/.exec(tok);
    if (m) { var a = +m[1], b = +m[2], step = a <= b ? 1 : -1; for (var i = a; step > 0 ? i <= b : i >= b; i += step) { if (i >= 1 && i <= total) out.push(i); } }
    else if (/^\d+$/.test(tok)) { var n = +tok; if (n >= 1 && n <= total) out.push(n); }
  });
  return out;
}
function runCompressPDF() {
  var f = document.getElementById('cmpFile').files[0];
  if (!f) { showNotification('Upload PDF', 'error'); return; }
  var q = document.getElementById('cmpQ') ? document.getElementById('cmpQ').value : 'text';
  var res = document.getElementById('cmpResult');
  if (res) { res.style.display = 'block'; res.innerHTML = '<p>Working…</p>'; }
  function report(bytes, note) {
    var origKB = (f.size / 1024).toFixed(1), newKB = (bytes.byteLength / 1024).toFixed(1);
    if (bytes.byteLength >= f.size) {
      res.innerHTML = '<p>Original: <strong>' + origKB + ' KB</strong>. This mode could not make it smaller (' + newKB + ' KB), so nothing was downloaded. ' + (q === 'text' ? 'If this PDF is mostly scanned pages or photos, try one of the &quot;pages become images&quot; modes.' : 'This PDF is probably text-based and already compact.') + '</p>';
      showNotification('No smaller file possible', 'error'); return;
    }
    downloadPDFBlob(new Blob([bytes], { type: 'application/pdf' }), ttOutName(f, 'Compressed', 'pdf'));
    res.innerHTML = '<p>Original: <strong>' + origKB + ' KB</strong> → New: <strong>' + newKB + ' KB</strong> <span style="color:var(--primary)">(' + Math.round((1 - bytes.byteLength / f.size) * 100) + '% smaller)</span></p>' + note;
    showNotification('Compressed!');
  }
  if (q === 'text') {
    loadPDFLibT(async function() {
      try {
        var ab = await readPDFArrayBuffer(f);
        var doc = await window.PDFLib.PDFDocument.load(ab, { ignoreEncryption: true });
        var bytes = await doc.save({ useObjectStreams: true });
        report(bytes, '<p style="font-size:.82rem;color:var(--text-muted)">Text, links and layout are kept. This mode only removes redundant structure, so savings are usually small.</p>');
      } catch (e) { if (res) res.innerHTML = ''; showNotification('Failed: ' + e.message, 'error'); }
    });
    return;
  }
  var cfg = { screen: { s: 1, q: 0.5 }, ebook: { s: 1.5, q: 0.65 }, printer: { s: 2, q: 0.8 } }[q] || { s: 1.5, q: 0.65 };
  loadPDFJST(function() { loadPDFLibT(async function() {
    try {
      var ab = await readPDFArrayBuffer(f);
      var pdf = await pdfjsLib.getDocument({ data: ab.slice(0) }).promise;
      var out = await window.PDFLib.PDFDocument.create();
      for (var i = 1; i <= pdf.numPages; i++) {
        var page = await pdf.getPage(i), base = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: cfg.s });
        var cv = document.createElement('canvas'); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
        var ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        var bin = atob(cv.toDataURL('image/jpeg', cfg.q).split(',')[1]), u8 = new Uint8Array(bin.length);
        for (var k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
        var img = await out.embedJpg(u8), np = out.addPage([base.width, base.height]);
        np.drawImage(img, { x: 0, y: 0, width: base.width, height: base.height });
        if (res) res.innerHTML = '<p>Working… page ' + i + ' of ' + pdf.numPages + '</p>';
      }
      report(await out.save(), '<p style="font-size:.82rem;color:var(--text-muted)">Each page was saved as an image, so text can no longer be selected, searched or clicked.</p>');
    } catch (e) { if (res) res.innerHTML = ''; showNotification('Failed: ' + e.message, 'error'); }
  }); });
}

function ttPdfLines(items) {
  var its = [];
  items.forEach(function(it) { if (it.str && it.str.trim()) its.push({ x: it.transform[4], y: it.transform[5], r: it.transform[4] + (it.width || 0), s: it.str }); });
  its.sort(function(a, b) { return b.y - a.y || a.x - b.x; });
  var rows = [];
  its.forEach(function(it) {
    var last = rows[rows.length - 1];
    if (last && Math.abs(last.y - it.y) <= 2.5) last.cells.push(it); else rows.push({ y: it.y, cells: [it] });
  });
  return rows.map(function(r) { r.cells.sort(function(a, b) { return a.x - b.x; }); return r.cells; });
}
function ttCellsToColumns(cells) {
  var cols = [], cur = null, prevR = 0;
  cells.forEach(function(c) {
    if (cur === null || c.x - prevR > 10) { cur = { s: c.s }; cols.push(cur); }
    else { cur.s += (c.x - prevR > 1 ? ' ' : '') + c.s; }
    prevR = c.r;
  });
  return cols.map(function(c) { return c.s.trim(); });
}
function runPDFToTextTool(inputId, mode) {
  var file = document.getElementById(inputId).files[0];
  if (!file) { showNotification('Upload PDF', 'error'); return; }
  var progId = inputId.replace('File', 'Progress'), barId = inputId.replace('File', 'Bar');
  showPDFProgress(progId);
  loadPDFJST(function() {
    var fr = new FileReader();
    fr.onload = function(e) {
      pdfjsLib.getDocument({ data: e.target.result }).promise.then(async function(pdf) {
        var all = '';
        for (var i = 1; i <= pdf.numPages; i++) {
          var page = await pdf.getPage(i), tc = await page.getTextContent(), lines = ttPdfLines(tc.items);
          if (mode === 'csv') {
            all += '"--- Page ' + i + ' ---"\n' + lines.map(function(cells) { return ttCellsToColumns(cells).map(function(s) { return '"' + s.replace(/"/g, '""') + '"'; }).join(','); }).join('\n') + '\n';
          } else {
            all += '--- Page ' + i + ' ---\n' + lines.map(function(cells) { return ttCellsToColumns(cells).join('  '); }).join('\n') + '\n';
          }
          setPDFProgress(barId, Math.round((i / pdf.numPages) * 90));
        }
        var ext = mode === 'csv' ? 'csv' : 'txt';
        downloadPDFBlob(new Blob(['\ufeff' + all], { type: mode === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' }), ttOutName(file, 'Extracted', ext));
        setPDFProgress(barId, 100); showNotification('Converted!'); setTimeout(function() { hidePDFProgress(progId); }, 2000);
      }).catch(function(err) { hidePDFProgress(progId); showNotification('Failed: ' + err.message, 'error'); });
    };
    fr.readAsArrayBuffer(file);
  });
}

