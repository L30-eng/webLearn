// Sidebar navigation toggle
const menuToggle = document.getElementById("menuToggle");
const closeDrawer = document.getElementById("closeDrawer");
const lessonDrawer = document.getElementById("lessonDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");

function openDrawer() {
    lessonDrawer.classList.add("active");
    drawerOverlay.classList.add("active");
}

function hideDrawer() {
    lessonDrawer.classList.remove("active");
    drawerOverlay.classList.remove("active");
}

if (menuToggle) menuToggle.addEventListener("click", openDrawer);
if (closeDrawer) closeDrawer.addEventListener("click", hideDrawer);
if (drawerOverlay) drawerOverlay.addEventListener("click", hideDrawer);

// Lessons data array (24 Lessons total: Intro + 22 Lessons + Try It Yourself, including h1-h6)
const lessons = [
    {
        title: "Introduction to HTML",
        description: "Discover what HTML is and how it builds the structure of every website.",
        category: "GETTING STARTED",
        isPractice: false,
        content: `
            <div class="intro-banner">
                <div>
                    <span>Welcome to Web Development</span>
                    <h2>Learn the Basics of HTML</h2>
                    <p>In this lesson, you'll get a comprehensive introduction to HTML, the standard markup language for creating web pages.</p>
                </div>
                <div class="banner-icon">
                    <i class="fa-brands fa-html5"></i>
                </div>
            </div>
            <div class="author-card">
                <div class="author-avatar-wrap">
                    <img src="British-scientist-Tim-Berners-Lee.webp" alt="Tim Berners-Lee, creator of HTML" class="author-avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
                    <span class="author-fallback-icon" style="display: none;"><i class="fa-solid fa-user-tie"></i></span>
                </div>
                <div class="author-info">
                    <span class="author-role">Creator of HTML</span>
                    <h3>Tim Berners-Lee</h3>
                    <p>British computer scientist who created HTML and the World Wide Web in 1989–1990 to share documents across browsers.</p>
                </div>
            </div>
            <h2>What is HTML?</h2>
            <p>HTML stands for <b>HyperText Markup Language</b>. It is the standard markup language used to create the structure of a webpage.</p>
            <p>HTML tells the browser what content to display, such as headings, paragraphs, images, links, lists, and more.</p>
            <div class="info-box">
                <i class="fa-solid fa-lightbulb"></i>
                <div><strong>Remember:</strong> HTML provides structure, CSS handles appearance, and JavaScript adds interactivity.</div>
            </div>
            <h2>Basic HTML Structure</h2>
            <p>Every basic HTML document follows a structure like this:</p>
            ${codeExample(`<!DOCTYPE html>
<html>
<head>
    <title>My First Website</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first webpage.</p>
</body>
</html>`)}
        `,
        takeaways: [
            "HTML stands for <b>HyperText Markup Language</b>.",
            "HTML creates the structure of a webpage.",
            "HTML uses elements to organize content.",
            "A browser displays the HTML webpage."
        ],
        mistakes: [
            "Forgetting to close HTML tags.",
            "Saving the file with the wrong extension.",
            "Placing content outside the body element."
        ]
    },
    {
        title: "HTML Elements",
        description: "Understand HTML elements and how opening and closing tags work.",
        category: "HTML BASICS",
        isPractice: false,
        content: `
            <h2>What are HTML Elements?</h2>
            <p>An HTML element is usually made up of an opening tag, content, and a closing tag.</p>
            ${codeExample(`<p>This is a paragraph element.</p>\n<div>This is a container element.</div>`)}
            <h2>Parts of an Element</h2>
            <p><strong>Opening tag:</strong> Starts the element, such as &lt;p&gt;.</p>
            <p><strong>Content:</strong> The text or other content inside the element.</p>
            <p><strong>Closing tag:</strong> Ends the element, such as &lt;/p&gt;.</p>
        `,
        takeaways: ["Elements define content structure.", "Most elements have opening and closing tags."],
        mistakes: ["Forgetting the closing tag.", "Incorrectly nesting elements."]
    },
    {
        title: "HTML Attributes",
        description: "Learn how attributes provide additional information about HTML elements.",
        category: "HTML BASICS",
        isPractice: false,
        content: `
            <h2>What are HTML Attributes?</h2>
            <p>Attributes provide additional information about an HTML element. They are written inside the opening tag.</p>
            ${codeExample(`<a href="https://example.com">Visit Website</a>\n<img src="photo.jpg" alt="A sample photo">`)}
            <h2>Correct vs. Wrong Practices in Attributes & Values</h2>
            <p>Here are examples of how to correctly write an attribute and its value, along with common mistakes to avoid:</p>

            <div class="code-example">
                <div class="code-header">
                    <span><i class="fa-solid fa-check" style="color: #22c55e;"></i> Correct Code</span>
                    <span>correct.html</span>
                </div>
                <pre><code>&lt;a href="https://example.com"&gt;Visit Website&lt;/a&gt;</code></pre>
            </div>
            <p style="color: #166534; font-size: 12px; margin-bottom: 20px;"><strong>Why is this correct?</strong> It includes the attribute name (<code>href</code>), followed by an equal sign (<code>=</code>), and the value is properly enclosed in double quotation marks (<code>"https://example.com"</code>).</p>

            <div class="code-example">
                <div class="code-header">
                    <span><i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> Wrong Code 1 (Missing Quotation Marks)</span>
                    <span>wrong-1.html</span>
                </div>
                <pre><code>&lt;a href=https://example.com&gt;Visit Website&lt;/a&gt;</code></pre>
            </div>
            <p style="color: #991b1b; font-size: 12px; margin-bottom: 20px;"><strong>Why is this wrong?</strong> It misses the quotation marks (<code>" "</code>). If the URL contains spaces or special characters, the browser will fail to read it properly.</p>

            <div class="code-example">
                <div class="code-header">
                    <span><i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> Wrong Code 2 (Space Inside Attribute Name)</span>
                    <span>wrong-2.html</span>
                </div>
                <pre><code>&lt;a hr ef="https://example.com"&gt;Visit Website&lt;/a&gt;</code></pre>
            </div>
            <p style="color: #991b1b; font-size: 12px; margin-bottom: 20px;"><strong>Why is this wrong?</strong> There is a space in the middle of the attribute name (<code>hr ef</code> instead of <code>href</code>). The browser will not recognize this as a valid command.</p>
        `,
        takeaways: ["Attributes provide extra information.", "Attributes are written inside opening tags.", "Example: <b> src, href, alt, id, class, type, placeholder, style. </b> "],
        mistakes: ["Forgetting quotation marks around values.", "Misspelling attribute names."]
    },
    {
        title: "HTML Values",
        description: "Understand the values assigned to HTML attributes.",
        category: "HTML BASICS",
        isPractice: false,
        content: `
            <h2>Attribute Values</h2>
            <p>An attribute value is the information assigned to an attribute following an equal sign, enclosed in quotation marks.</p>
            ${codeExample(`<a href="https://example.com">Visit Example</a>`)}
        `,
        takeaways: [
            "Values provide the specific information assigned to attributes.",
            "Attribute values are always enclosed in quotation marks (\" \").",
            "The equal sign separates an attribute name from its value."
        ],
        mistakes: [
            "Forgetting to use quotation marks around the value.",
            "Forgetting the equal sign (=) between attribute and value.",
            "Putting a space inside the attribute name instead of using it properly."
        ]
    },
    {
        title: "HTML Button",
        description: "Learn how to create interactive buttons using the button element.",
        category: "HTML BASICS",
        isPractice: false,
        content: `
            <h2>The Button Element</h2>
            <p>The &lt;button&gt; element creates a clickable button used to submit forms or trigger actions.</p>
            ${codeExample(`<button type="submit">Click Me</button>`)}
        `,
        takeaways: ["Buttons create interactive triggers.", "Can be styled using CSS."],
        mistakes: ["Not specifying the button type attribute."]
    },
    {
        title: "HTML Headings (&lt;h1&gt; to &lt;h6&gt;)",
        description: "Learn how heading tags define topic hierarchy from the main title down to subheadings.",
        category: "HTML BASICS",
        isPractice: false,
        content: `
            <h2>Heading Levels (&lt;h1&gt;–&lt;h6&gt;)</h2>
            <p>HTML provides six heading levels: <code>&lt;h1&gt;</code> is the most important or largest heading by default, while <code>&lt;h6&gt;</code> is the smallest.</p>
            ${codeExample(`<h1>Main Heading (h1)</h1>
<h2>Section Heading (h2)</h2>
<h3>Subsection Heading (h3)</h3>
<h4>Minor Heading (h4)</h4>
<h5>Small Heading (h5)</h5>
<h6>Smallest Heading (h6)</h6>`)}
        `,
        takeaways: [
            "<b>&lt;h1&gt;</b> represents the main page heading and <b>&lt;h6&gt;</b> is the smallest level.",
            "Headings help structure sections so readers and screen readers can scan content easily."
        ],
        mistakes: [
            "Skipping heading levels just to change font size instead of using CSS.",
            "Using multiple unrelated &lt;h1&gt; tags without clear page structure."
        ]
    },
    {
        title: "Emphasis & Italics (<em> and <i>)",
        description: "Learn how to stress words semantically with <em> and style alternate voice or terms with <i>.",
        category: "TEXT FORMATTING",
        isPractice: false,
        content: `
            <h2>Emphasis vs. Italics</h2>
            <p>Both <code>&lt;em&gt;</code> and <code>&lt;i&gt;</code> render text in italics by default, but they have different meanings in HTML.</p>
            <p><strong>&lt;em&gt; (Emphasis):</strong> Adds spoken stress or emphasis that changes the meaning of a sentence.</p>
            <p><strong>&lt;i&gt; (Idiomatic / Alternate Voice):</strong> Used for technical terms, foreign words, thoughts, or titles without adding extra importance.</p>
            ${codeExample(`<p>Please <em>do not</em> forget to save your file.</p>\n<p>The Latin phrase <i>carpe diem</i> means seize the day.</p>`)}
        `,
        takeaways: [
            "Use <b>&lt;em&gt;</b> for stressed emphasis that affects sentence meaning.",
            "Use <b>&lt;i&gt;</b> for technical terms, foreign phrases, or alternate voice.",
            "Both tags display text in italic style in browsers."
        ],
        mistakes: [
            "Using &lt;i&gt; solely to style large blocks of text instead of CSS.",
            "Forgetting to close &lt;/em&gt; or &lt;/i&gt; tags."
        ]
    },
    {
        title: "Strong Importance & Bold (<strong> and <b>)",
        description: "Highlight critical warnings with <strong> and draw visual attention with <b>.",
        category: "TEXT FORMATTING",
        isPractice: false,
        content: `
            <h2>Strong Importance vs. Bold</h2>
            <p>Both <code>&lt;strong&gt;</code> and <code>&lt;b&gt;</code> make text appear bold, but they serve different semantic purposes.</p>
            <p><strong>&lt;strong&gt;:</strong> Indicates high importance, seriousness, or urgency (such as warnings).</p>
            <p><strong>&lt;b&gt;:</strong> Draws visual attention to keywords or product names without conveying extra urgency.</p>
            ${codeExample(`<p><strong>Warning:</strong> Deleting this file cannot be undone.</p>\n<p>This lesson covers <b>HTML</b> text formatting tags.</p>`)}
        `,
        takeaways: [
            "Use <b>&lt;strong&gt;</b> for urgent warnings and critical information.",
            "Use <b>&lt;b&gt;</b> for stylistic bolding of keywords without extra importance.",
            "Screen readers place extra vocal stress on &lt;strong&gt; text."
        ],
        mistakes: [
            "Wrapping an entire paragraph inside &lt;strong&gt;.",
            "Using &lt;b&gt; instead of CSS <code>font-weight: bold;</code> for layout styling."
        ]
    },
    {
        title: "Underlines & Highlights (<u> and <mark>)",
        description: "Annotate text carefully with <u> and highlight relevant keywords using <mark>.",
        category: "TEXT FORMATTING",
        isPractice: false,
        content: `
            <h2>Underlining and Highlighting Text</h2>
            <p><strong>&lt;u&gt; (Unarticulated Annotation):</strong> Renders text with an underline, such as marking misspelled words or proper names in certain languages.</p>
            <p><strong>&lt;mark&gt; (Highlight):</strong> Highlights text with a yellow background by default to show relevance or search matches.</p>
            ${codeExample(`<p>Always review your <mark>highlighted notes</mark> before the quiz.</p>\n<p>Check the spelling of <u>recieve</u> in the draft.</p>`)}
            <div class="info-box">
                <i class="fa-solid fa-lightbulb"></i>
                <div><strong>Tip:</strong> Avoid overusing <code>&lt;u&gt;</code> for normal text because visitors may confuse underlined words with clickable links.</div>
            </div>
        `,
        takeaways: [
            "Use <b>&lt;mark&gt;</b> to highlight relevant reference text or search matches.",
            "Use <b>&lt;u&gt;</b> sparingly so users do not mistake it for a hyperlink.",
            "Both are inline elements that stay inside a line of text."
        ],
        mistakes: [
            "Using &lt;u&gt; on normal text where users expect a link.",
            "Forgetting closing &lt;/mark&gt; or &lt;/u&gt; tags."
        ]
    },
    {
        title: "Code, Keys & Output (<code>, <kbd>, <samp>)",
        description: "Display inline code snippets, keyboard shortcuts, and sample program output cleanly.",
        category: "TEXT FORMATTING",
        isPractice: false,
        content: `
            <h2>Technical &amp; Computer Text Tags</h2>
            <p>HTML provides dedicated inline tags for technical documentation and tutorials:</p>
            <p><strong>&lt;code&gt;:</strong> Displays a short snippet of computer code in a monospace font.</p>
            <p><strong>&lt;kbd&gt;:</strong> Represents keyboard keys or user input.</p>
            <p><strong>&lt;samp&gt;:</strong> Represents sample output from a computer program.</p>
            ${codeExample(`<p>Use the <code>&lt;p&gt;</code> tag to create a paragraph.</p>\n<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save your file.</p>\n<p>Terminal output: <samp>Build succeeded!</samp></p>`)}
        `,
        takeaways: [
            "<b>&lt;code&gt;</b> formats inline programming code snippets.",
            "<b>&lt;kbd&gt;</b> indicates keyboard shortcuts or user keystrokes.",
            "<b>&lt;samp&gt;</b> shows sample output returned by a program."
        ],
        mistakes: [
            "Writing raw &lt; or &gt; inside &lt;code&gt; without HTML entities (&amp;lt; and &amp;gt;).",
            "Using &lt;code&gt; for keyboard shortcuts instead of &lt;kbd&gt;."
        ]
    },
    {
        title: "Subscript, Superscript, Quotes & Fine Print (<sub>, <sup>, <q>, <small>)",
        description: "Format chemical formulas, exponents, short inline quotes, and side comments.",
        category: "TEXT FORMATTING",
        isPractice: false,
        content: `
            <h2>Subscript, Superscript, Quotes &amp; Small Text</h2>
            <p><strong>&lt;sub&gt;:</strong> Renders subscript text slightly below the normal line (great for chemical formulas).</p>
            <p><strong>&lt;sup&gt;:</strong> Renders superscript text slightly above the normal line (great for math exponents).</p>
            <p><strong>&lt;q&gt;:</strong> Wraps a short inline quotation and automatically adds quotation marks.</p>
            <p><strong>&lt;small&gt;:</strong> Represents side comments, disclaimers, or fine print.</p>
            ${codeExample(`<p>Water is H<sub>2</sub>O and Einstein's formula is E = mc<sup>2</sup>.</p>\n<p>Our instructor reminded us, <q>Practice coding every day.</q></p>\n<p><small>Copyright &copy; 2026 WebLearn. All rights reserved.</small></p>`)}
        `,
        takeaways: [
            "Use <b>&lt;sub&gt;</b> for subscripts like H<sub>2</sub>O and <b>&lt;sup&gt;</b> for exponents like x<sup>2</sup>.",
            "Use <b>&lt;q&gt;</b> for short inline quotes inside a sentence.",
            "Use <b>&lt;small&gt;</b> for disclaimers, copyright notices, or fine print."
        ],
        mistakes: [
            "Mixing up &lt;sub&gt; (below) and &lt;sup&gt; (above).",
            "Typing manual double quotes around &lt;q&gt; when the browser already adds them."
        ]
    },
    {
        title: "HTML Links",
        description: "Learn how to connect webpages using hyperlinks.",
        category: "HTML CONTENT",
        isPractice: false,
        content: `
            <h2>What are HTML Links?</h2>
            <p>HTML links allow users to move from one webpage to another using the anchor element &lt;a&gt;.</p>
            ${codeExample(`<a href="https://www.example.com">Visit Website</a>`)}
        `,
        takeaways: ["Anchor elements create hyperlinks.", "href sets the destination."],
        mistakes: ["Forgetting the href attribute.", "Entering broken URLs."]
    },
    {
        title: "HTML Lists",
        description: "Organize information using ordered and unordered lists.",
        category: "HTML CONTENT",
        isPractice: false,
        content: `
            <h2>Lists in HTML</h2>
            <p>Use &lt;ul&gt; for bulleted lists and &lt;ol&gt; for numbered sequences, containing &lt;li&gt; items.</p>
            ${codeExample(`<ul>\n    <li>Item 1</li>\n    <li>Item 2</li>\n</ul>`)}
        `,
        takeaways: ["ul creates bulleted lists.", "ol creates numbered lists."],
        mistakes: ["Omitting list item (li) tags."]
    },
    {
        title: "HTML Tables",
        description: "Learn how to organize information into rows and columns.",
        category: "HTML CONTENT",
        isPractice: false,
        content: `
            <h2>HTML Tables</h2>
            <p>Tables organize data into rows (&lt;tr&gt;), headers (&lt;th&gt;), and cells (&lt;td&gt;).</p>
            ${codeExample(`<table>\n    <tr><th>Header</th></tr>\n    <tr><td>Data</td></tr>\n</table>`)}
        `,
        takeaways: ["Tables display tabular data clearly."],
        mistakes: ["Placing cells outside rows."]
    },
    {
        title: "HTML Forms",
        description: "Discover how forms collect information from website visitors.",
        category: "HTML CONTENT",
        isPractice: false,
        content: `
            <h2>HTML Forms</h2>
            <p>Forms gather user inputs using &lt;input&gt;, &lt;label&gt;, and &lt;button&gt; elements.</p>
            ${codeExample(`<form>\n    <label>Name:</label>\n    <input type="text">\n</form>`)}
        `,
        takeaways: ["Forms interact with users to collect data."],
        mistakes: ["Not connecting labels to inputs properly."]
    },
    {
        title: "HTML Styles",
        description: "Learn how to add styling directly to HTML elements.",
        category: "HTML CONTENT",
        isPractice: false,
        content: `
            <h2>Inline Styles</h2>
            <p>The style attribute allows you to add CSS properties directly onto elements.</p>
            ${codeExample(`<p style="color: blue;">This is a blue paragraph.</p>`)}
        `,
        takeaways: ["Style attributes apply custom visual rules."],
        mistakes: ["Syntax errors in style property values."]
    },
    {
        title: "HTML Images",
        description: "Discover how to display images on a webpage.",
        category: "HTML MEDIA",
        isPractice: false,
        content: `
            <h2>Adding Images</h2>
            <p>The &lt;img&gt; element displays pictures using the src and alt attributes.</p>
            ${codeExample(`<img src="image.jpg" alt="Description">`)}
        `,
        takeaways: ["src specifies file path.", "alt provides descriptions."],
        mistakes: ["Incorrect image paths."]
    },
    {
        title: "HTML Audio",
        description: "Learn how to embed sound clips and music on your webpage.",
        category: "HTML MEDIA",
        isPractice: false,
        content: `
            <h2>Embedding Audio</h2>
            <p>The &lt;audio&gt; element adds sound controls to web pages.</p>
            ${codeExample(`<audio controls>\n    <source src="audio.mp3" type="audio/mpeg">\n</audio>`)}
        `,
        takeaways: ["Use the controls attribute for play/pause buttons."],
        mistakes: ["Unsupported audio file formats."]
    },
    {
        title: "HTML Video",
        description: "Learn how to embed videos into your web pages.",
        category: "HTML MEDIA",
        isPractice: false,
        content: `
            <h2>Embedding Video</h2>
            <p>The &lt;video&gt; element embeds movie clips or video streams.</p>
            ${codeExample(`<video controls width="300">\n    <source src="movie.mp4" type="video/mp4">\n</video>`)}
        `,
        takeaways: ["Video elements support width, height, and controls."],
        mistakes: ["Forgetting the controls attribute."]
    },
    {
        title: "HTML href",
        description: "Master the href attribute for defining hyperlinks.",
        category: "HTML ATTRIBUTES",
        isPractice: false,
        content: `
            <h2>The href Attribute</h2>
            <p>Defines the web address linked to by an anchor tag.</p>
            ${codeExample(`<a href="https://google.com">Google</a>`)}
        `,
        takeaways: ["href is essential for navigation links."],
        mistakes: ["Omitting https:// in external links."]
    },
    {
        title: "HTML src",
        description: "Understand the source attribute for media and script embedding.",
        category: "HTML ATTRIBUTES",
        isPractice: false,
        content: `
            <h2>The src Attribute</h2>
            <p>Points to external asset files like images, scripts, or frames.</p>
            ${codeExample(`<img src="pic.jpg">`)}
        `,
        takeaways: ["src locates external files."],
        mistakes: ["Typo in file directory paths."]
    },
    {
        title: "HTML class",
        description: "Group elements together for styling and scripting using class.",
        category: "HTML ATTRIBUTES",
        isPractice: false,
        content: `
            <h2>The class Attribute</h2>
            <p>Assigns one or more class names to an element for CSS styling.</p>
            ${codeExample(`<div class="box-card">Content</div>`)}
        `,
        takeaways: ["Multiple elements can share the same class name."],
        mistakes: ["Using classes instead of IDs for unique elements."]
    },
    {
        title: "HTML Id",
        description: "Assign unique identifiers to single elements using id.",
        category: "HTML ATTRIBUTES",
        isPractice: false,
        content: `
            <h2>The id Attribute</h2>
            <p>Provides a unique identifier for a single HTML element on a page.</p>
            ${codeExample(`<p id="main-title">Welcome</p>`)}
        `,
        takeaways: ["IDs must be completely unique per document."],
        mistakes: ["Reusing the same id value on multiple elements."]
    },
    {
        title: "Try It Yourself",
        description: "Apply what you have learned by writing and running your own HTML code.",
        category: "PRACTICE",
        isPractice: true,
        takeaways: [
            "Practice helps you understand HTML elements.",
            "Experiment with different tags and attributes.",
            "Use the preview to check your output."
        ],
        mistakes: [
            "Forgetting to save or run your changes.",
            "Using incorrect tag names.",
            "Not checking the browser output."
        ]
    }
];

function buildPreviewDocument(code) {
    return `<!DOCTYPE html><html><head><style>
        body { font-family: sans-serif; padding: 10px; color: #1e293b; font-size: 13px; }
        h1, h2, h3, h4, h5, h6 { margin: 6px 0; line-height: 1.25; }
        table { border-collapse: collapse; width: 100%; margin-top: 5px; }
        th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
        th { background-color: #f1f5f9; }
    </style></head><body>${code}</body></html>`;
}

function hydrateExamplePreviews(container) {
    if (!container) return;
    container.querySelectorAll(".example-preview-frame[data-preview-code]").forEach(frame => {
        const encoded = frame.getAttribute("data-preview-code") || "";
        try {
            const rawCode = decodeURIComponent(encoded);
            frame.srcdoc = buildPreviewDocument(rawCode);
        } catch {
            frame.srcdoc = buildPreviewDocument("");
        }
    });
}

// Helper Function for Code Examples with Table & Element Styling
function codeExample(code) {
    const safeCode = code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    const encodedSnippet = encodeURIComponent(code);

    return `
        <div class="code-example-container">
            <div class="code-example">
                <div class="code-header">
                    <span><i class="fa-solid fa-code"></i> HTML Code</span>
                    <span>example.html</span>
                </div>
                <pre><code>${safeCode}</code></pre>
            </div>
            <div class="code-preview">
                <div class="code-header preview-header-title">
                    <span><i class="fa-solid fa-eye"></i> Output Preview</span>
                    <span>Browser</span>
                </div>
                <iframe class="example-preview-frame" data-preview-code="${encodedSnippet}" sandbox="allow-scripts"></iframe>
            </div>
        </div>
    `;
}

// Lesson Navigation & State Logic
let currentLesson = 0;
const completedLessons = new Set();

const lessonLinks = document.querySelectorAll("button.lesson-link[data-lesson]");
const lessonTitle = document.getElementById("lessonTitle");
const lessonDescription = document.getElementById("lessonDescription");
const lessonBody = document.getElementById("lessonBody");
const lessonCounter = document.getElementById("lessonCounter");
const lessonCategory = document.getElementById("lessonCategory");
const practiceSection = document.getElementById("practiceSection");

function loadLesson(index) {
    if (index < 0 || index >= lessons.length) return;
    currentLesson = index;
    const lesson = lessons[index];

    if (lessonTitle) lessonTitle.textContent = lesson.title;
    if (lessonDescription) lessonDescription.textContent = lesson.description;
    if (lessonCategory) lessonCategory.textContent = lesson.category;
    if (lessonCounter) lessonCounter.textContent = `Lesson ${String(index + 1).padStart(2, "0")} of ${lessons.length}`;

    if (lesson.isPractice) {
        if (lessonBody) lessonBody.style.display = "none";
        if (practiceSection) {
            practiceSection.style.display = "block";
            if (typeof editor !== "undefined" && editor) {
                editor.refresh();
            }
        }
        runHTML();
    } else {
        if (lessonBody) {
            lessonBody.style.display = "block";
            lessonBody.innerHTML = lesson.content;
            hydrateExamplePreviews(lessonBody);
        }
        if (practiceSection) practiceSection.style.display = "none";
    }

    if (typeof renderTopicQuiz === "function" && Array.isArray(htmlTopicQuizzes) && htmlTopicQuizzes.length > 0) {
        renderTopicQuiz(Math.min(index, htmlTopicQuizzes.length - 1));
    }

    const takeawayList = document.getElementById("takeawayList");
    if (takeawayList && lesson.takeaways) {
        takeawayList.innerHTML = lesson.takeaways.map(item => `<li>${item}</li>`).join("");
    }

    const mistakeList = document.getElementById("mistakeList");
    if (mistakeList && lesson.mistakes) {
        mistakeList.innerHTML = lesson.mistakes.map(item => `<li>${item}</li>`).join("");
    }

    lessonLinks.forEach((link) => {
        const targetIndex = Number(link.dataset.lesson);
        link.classList.toggle("active", targetIndex === index);
    });

    const prevBtn = document.getElementById("previousLesson");
    const nextBtn = document.getElementById("nextLesson");
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === lessons.length - 1;

    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
    hideDrawer();
}

lessonLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const targetIndex = Number(link.dataset.lesson);
        if (!Number.isNaN(targetIndex)) {
            loadLesson(targetIndex);
        }
    });
});

function updateProgress() {
    lessonLinks.forEach((link) => {
        const index = Number(link.dataset.lesson);
        const number = link.querySelector(".lesson-number");
        if (!number || Number.isNaN(index)) return;
        if (completedLessons.has(index)) {
            number.innerHTML = '<i class="fa-solid fa-check"></i>';
        } else {
            number.textContent = String(index + 1).padStart(2, "0");
        }
    });
}

const completeBtn = document.getElementById("completeLesson");
if (completeBtn) {
    completeBtn.addEventListener("click", () => {
        completedLessons.add(currentLesson);
        updateProgress();
        completeBtn.innerHTML = 'Completed <i class="fa-solid fa-check"></i>';
        setTimeout(() => {
            completeBtn.innerHTML = 'Mark as Complete <i class="fa-solid fa-check"></i>';
        }, 1500);
    });
}

const prevBtn = document.getElementById("previousLesson");
const nextBtn = document.getElementById("nextLesson");
if (prevBtn) prevBtn.addEventListener("click", () => loadLesson(currentLesson - 1));
if (nextBtn) nextBtn.addEventListener("click", () => loadLesson(currentLesson + 1));

// Codemirror setup
const editorElement = document.getElementById("htmlEditor");
const htmlPreview = document.getElementById("htmlPreview");
const starterCode = editorElement ? editorElement.value : "";

let editor = null;
if (editorElement && typeof CodeMirror !== "undefined") {
    editor = CodeMirror.fromTextArea(editorElement, {
        mode: "htmlmixed",
        theme: "default",
        lineNumbers: true,
        lineWrapping: true,
        tabSize: 4
    });
}

function runHTML() {
    if (editor && htmlPreview) {
        htmlPreview.srcdoc = editor.getValue();
    }
}

const runCodeBtn = document.getElementById("runCode");
const resetCodeBtn = document.getElementById("resetCode");

if (runCodeBtn) runCodeBtn.addEventListener("click", runHTML);
if (resetCodeBtn) {
    resetCodeBtn.addEventListener("click", () => {
        if (editor) {
            editor.setValue(starterCode);
            runHTML();
        }
    });
}

// Initial Run
loadLesson(0);