// Sidebar navigation toggle
const menuToggle = document.getElementById("menuToggle");
const closeDrawer = document.getElementById("closeDrawer");
const lessonDrawer = document.getElementById("lessonDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");

function openDrawer() {
    lessonDrawer?.classList.add("active");
    drawerOverlay?.classList.add("active");
}

function hideDrawer() {
    lessonDrawer?.classList.remove("active");
    drawerOverlay?.classList.remove("active");
}

menuToggle?.addEventListener("click", openDrawer);
closeDrawer?.addEventListener("click", hideDrawer);
drawerOverlay?.addEventListener("click", hideDrawer);

function escapeHtml(str) {
    return str
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function buildPreviewDoc(snippet) {
    const wrappedCode = `
        <style>
            body {
                margin: 0;
                padding: 12px;
                font-family: Arial, sans-serif;
                font-size: 13px;
                color: #1e293b;
            }
            #console-output {
                margin-top: 8px;
                padding: 8px 10px;
                background: #f8fafc;
                border-left: 3px solid #eab308;
                border-radius: 4px;
                font-family: Consolas, monospace;
                font-size: 12px;
                white-space: pre-wrap;
            }
        </style>
        <div id="console-output"></div>
        <script>
            (function() {
                const out = document.getElementById("console-output");
                const origLog = console.log;
                console.log = function(...args) {
                    origLog.apply(console, args);
                    const line = args.map(a =>
                        typeof a === "object" && a !== null ? JSON.stringify(a) : String(a)
                    ).join(" ");
                    out.textContent += (out.textContent ? "\\n" : "") + "> " + line;
                };
                window.onerror = function(msg) {
                    out.textContent += (out.textContent ? "\\n" : "") + "Error: " + msg;
                };
            })();
        <\/script>
        ${snippet}
        <script>
            (function() {
                const out = document.getElementById("console-output");
                if (out && !out.textContent.trim()) {
                    out.remove();
                }
            })();
        <\/script>
    `;
    return wrappedCode.replaceAll('"', "&quot;");
}

function javascriptCodeExample(snippet) {
    const cleanSnippet = snippet.trim();
    return `
        <div class="code-example-container">
            <div class="code-example">
                <div class="code-header">
                    <span>Example Code</span>
                    <span>HTML / JS</span>
                </div>
                <pre><code>${escapeHtml(cleanSnippet)}</code></pre>
            </div>
            <div class="code-preview">
                <div class="code-header">
                    <span>Live Output</span>
                    <span>Preview</span>
                </div>
                <iframe
                    class="example-preview-frame"
                    sandbox="allow-scripts"
                    srcdoc="${buildPreviewDoc(cleanSnippet)}"
                ></iframe>
            </div>
        </div>
    `;
}

// Lessons data array (19 JavaScript Lessons)
const javascriptLessons = [
    {
        title: "Introduction to JavaScript",
        description: "Discover what JavaScript is, who created it, and how it makes websites interactive.",
        category: "GETTING STARTED",
        isPractise: false,
        content: `
            <h2>What is JavaScript?</h2>
            <p>JavaScript is a <strong>programming language</strong> used to make websites interactive, dynamic, and responsive to what users do—such as clicking buttons, submitting forms, updating text, or showing alerts.</p>
            <p>Unlike <strong>HTML</strong> (which is a markup language used to structure content) and <strong>CSS</strong> (which is a styling language used to design layout, colors, and fonts), JavaScript actually runs logic, makes decisions, and handles behavior.</p>

            <div class="info-box">
                <i class="fa-solid fa-lightbulb"></i>
                <div><strong>Remember:</strong> HTML (markup language) builds the structure, CSS (styling language) controls the visual design, and JavaScript (programming language) adds logic and interactivity.</div>
            </div>

            <h2>Your First JavaScript Code</h2>
            <p>You can use JavaScript to display a message in the browser console.</p>
            ${javascriptCodeExample(`<script>
console.log("Hello, World!");
</script>`)}

            <section class="creator-section">
                <img src="eich.jpg"
                     onerror="this.onerror=null; this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Brendan_Eich_Mozilla_Foundation_official_photo.jpg/800px-Brendan_Eich_Mozilla_Foundation_official_photo.jpg';"
                     alt="Brendan Eich, Creator of JavaScript"
                     class="creator-photo">
                <div class="creator-info">
                    <h2>Creator of JavaScript</h2>
                    <p>
                        JavaScript was originally created by <strong>Brendan Eich</strong> in <strong>1995</strong>.
                        It started as a project at Netscape Communications Corporation (where he worked) with the goal of adding scripting capabilities to their browser, Netscape Navigator. Although it was built quickly, the language grew into one of the foundations of modern web development.
                    </p>
                </div>
            </section>
        `,
        takeaways: [
            "JavaScript is a programming language, not a markup or styling language like HTML and CSS.",
            "It was created by Brendan Eich in 1995.",
            "It makes websites interactive and dynamic.",
            "It works together with HTML and CSS and can run directly in a web browser."
        ],
        mistakes: [
            "Treating JavaScript like HTML or CSS instead of a programming language with logic and rules.",
            "Confusing JavaScript with Java or Brendan Eich's name.",
            "Forgetting quotation marks around text or writing code outside the script element when using internal JavaScript."
        ]
    },
    {
        title: "JavaScript Syntax",
        description: "Learn the basic rules and structure of writing JavaScript code.",
        category: "JAVASCRIPT BASICS",
        isPractise: false,
        content: `
            <h2>What is JavaScript Syntax?</h2>
            <p>Syntax refers to the rules that must be followed when writing JavaScript code.</p>
            <p>JavaScript uses statements, expressions, quotation marks, parentheses, and curly braces to organize instructions.</p>

            <h2>Example of JavaScript Syntax</h2>
            ${javascriptCodeExample(`<script>
let message = "Welcome to JavaScript";
console.log(message);
</script>`)}

            <h2>Important Symbols</h2>
            <ul>
                <li><code>;</code> Semicolon: separates statements.</li>
                <li><code>()</code> Parentheses: used in functions.</li>
                <li><code>{}</code> Curly braces: group code blocks.</li>
                <li><code>""</code> Quotation marks: contain text.</li>
            </ul>
        `,
        takeaways: [
            "Syntax refers to the rules of writing code.",
            "JavaScript uses different symbols to organize instructions.",
            "Proper syntax helps prevent errors."
        ],
        mistakes: [
            "Forgetting quotation marks.",
            "Missing parentheses or curly braces.",
            "Using incorrect spelling for JavaScript commands."
        ]
    },
    {
        title: "Using console.log, let, and var",
        description: "Learn how to display messages in the console and declare changeable variables using let.",
        category: "JAVASCRIPT BASICS",
        isPractise: false,
        content: `
            <h2>What is console.log()?</h2>
            <p><code>console.log()</code> is a built-in JavaScript method used to print messages, variable values, or debugging information to the console.</p>

            ${javascriptCodeExample(`<script>
console.log("Learning JavaScript!");
console.log(10 + 20);
</script>`)}

            <h2>Declaring Variables with let</h2>
            <p>The <code>let</code> keyword creates a variable whose value can be updated or reassigned later in your code.</p>

            ${javascriptCodeExample(`<script>
let score = 50;
console.log("Initial score:", score);

score = 85;
console.log("Updated score:", score);
</script>`)}

            <h2>Declaring Variables with Var</h2>
            <p>The <code>var</code> s an older keyword in JavaScript used to declare a variable (a container for storing data values in memory).</p>

            ${javascriptCodeExample(`<script>
var age = 20;
console.log(age); // Outputs 20

age = 21; // The value can be updated
console.log(age); // Outputs 21
</script>`)}

            <h2>How let Compares to const and var</h2>
            <ul>
                <li><code>let</code>: Best for values that change over time (block-scoped and can be reassigned).</li>
                <li><code>const</code>: Best for values that should stay constant and cannot be reassigned.</li>
                <li><code>var</code>: Older way to declare variables; prefer <code>let</code> and <code>const</code> in modern JavaScript.</li>
            </ul>

            <div class="info-box">
                <i class="fa-solid fa-lightbulb"></i>
                <div><strong>Tip:</strong> Use <code>console.log()</code> often while practicing to check what value your <code>let</code> variables hold at different points in your code.</div>
            </div>
        `,
        takeaways: [
            "console.log() prints text, numbers, or variable values for testing and output.",
            "let declares a variable whose value can be reassigned.",
            "Use const when a value should not be reassigned."
        ],
        mistakes: [
            "Forgetting quotation marks around text inside console.log().",
            "Declaring the same let variable twice in the same scope.",
            "Using = (assignment) when you meant to check or log a value."
        ]
    },
    {
        title: "JavaScript Variables",
        description: "Understand how to store and manage information using variables.",
        category: "JAVASCRIPT BASICS",
        isPractise: false,
        content: `
            <h2>What are Variables?</h2>
            <p>Variables are containers used to store information or data that can be used later in a program.</p>

            <h2>Three Ways to Declare Variables</h2>
            <p><strong>let:</strong> Used for values that may change.</p>
            <p><strong>const:</strong> Used for variables that cannot be reassigned.</p>
            <p><strong>var:</strong> An older way of declaring variables.</p>

            ${javascriptCodeExample(`<script>
let name = "Alex";
const age = 20;
var city = "Manila";

console.log(name);
console.log(age);
console.log(city);
</script>`)}
        `,
        takeaways: [
            "Variables store information.",
            "let allows reassignment.",
            "const prevents reassignment.",
            "var is an older declaration method."
        ],
        mistakes: [
            "Using a variable without declaring it.",
            "Reassigning a const variable.",
            "Using spaces in variable names."
        ]
    },
    {
        title: "JavaScript Data Types",
        description: "Explore the different types of information JavaScript can store.",
        category: "JAVASCRIPT BASICS",
        isPractise: false,
        content: `
            <h2>What are Data Types?</h2>
            <p>Data types describe the kind of information stored in a variable.</p>

            <h2>Common JavaScript Data Types</h2>
            <ul>
                <li><strong>String:</strong> Text such as "Hello".</li>
                <li><strong>Number:</strong> Numeric values such as 25.</li>
                <li><strong>Boolean:</strong> true or false.</li>
                <li><strong>Undefined:</strong> A variable declared without an assigned value.</li>
                <li><strong>Null:</strong> An intentional absence of a value.</li>
                <li><strong>Object:</strong> A collection of related information.</li>
            </ul>

            ${javascriptCodeExample(`<script>
let student = "Alex";
let score = 95;
let passed = true;
let result;

console.log(typeof student);
console.log(typeof score);
console.log(typeof passed);
console.log(typeof result);
</script>`)}
        `,
        takeaways: [
            "Data types identify the kind of stored information.",
            "Strings contain text.",
            "Numbers contain numeric values.",
            "Booleans represent true or false."
        ],
        mistakes: [
            "Forgetting quotation marks around strings.",
            "Confusing numbers with strings.",
            "Mixing up null and undefined."
        ]
    },
    {
        title: "JavaScript Operators",
        description: "Learn how to perform calculations and comparisons using operators.",
        category: "JAVASCRIPT BASICS",
        isPractise: false,
        content: `
            <h2>What are Operators?</h2>
            <p>Operators are symbols used to perform operations on values and variables.</p>

            <h2>Types of Operators</h2>
            <ul>
                <li><strong>Arithmetic:</strong> +, -, *, /, %</li>
                <li><strong>Assignment:</strong> =, +=, -=</li>
                <li><strong>Comparison:</strong> ==, ===, !=, !==, &gt;, &lt;</li>
                <li><strong>Logical:</strong> &&, ||, !</li>
            </ul>

            ${javascriptCodeExample(`<script>
let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a > b);
</script>`)}
        `,
        takeaways: [
            "Operators perform different operations.",
            "Arithmetic operators perform calculations.",
            "Comparison operators compare values.",
            "Logical operators combine conditions."
        ],
        mistakes: [
            "Confusing = with == or ===.",
            "Using the wrong arithmetic operator.",
            "Forgetting operator precedence."
        ]
    },
    {
        title: "JavaScript Strings",
        description: "Learn how to create, display, and manipulate text in JavaScript.",
        category: "JAVASCRIPT DATA",
        isPractise: false,
        content: `
            <h2>What are Strings?</h2>
            <p>A string is a data type used to store text. It can contain letters, words, numbers, and symbols.</p>

            <h2>Creating Strings</h2>
            <p>Strings can use single quotes, double quotes, or backticks.</p>

            ${javascriptCodeExample(`<script>
let firstName = "Alex";
let message = 'Hello!';
let greeting = \`Welcome, \${firstName}!\`;

console.log(firstName);
console.log(message);
console.log(greeting);
</script>`)}

            <h2>Useful String Properties</h2>
            <p>The <code>length</code> property tells you how many characters a string contains.</p>
        `,
        takeaways: [
            "Strings store text.",
            "Strings can use single or double quotation marks.",
            "Template literals use backticks.",
            "The length property counts characters."
        ],
        mistakes: [
            "Forgetting quotation marks.",
            "Mixing quotation marks incorrectly.",
            "Using regular quotes instead of backticks for template literals."
        ]
    },
    {
        title: "JavaScript Numbers",
        description: "Understand how JavaScript handles numbers and mathematical calculations.",
        category: "JAVASCRIPT DATA",
        isPractise: false,
        content: `
            <h2>Numbers in JavaScript</h2>
            <p>JavaScript uses the Number data type for both whole numbers and decimal values.</p>

            ${javascriptCodeExample(`<script>
let price = 100;
let discount = 15;
let finalPrice = price - discount;

console.log(finalPrice);
console.log(Math.round(10.6));
console.log(Math.max(5, 10, 20));
</script>`)}

            <h2>Useful Math Methods</h2>
            <ul>
                <li><code>Math.round()</code> rounds a number.</li>
                <li><code>Math.floor()</code> rounds down.</li>
                <li><code>Math.ceil()</code> rounds up.</li>
                <li><code>Math.max()</code> finds the highest number.</li>
                <li><code>Math.min()</code> finds the lowest number.</li>
            </ul>
        `,
        takeaways: [
            "JavaScript supports whole and decimal numbers.",
            "Arithmetic operators perform calculations.",
            "Math methods help with mathematical operations."
        ],
        mistakes: [
            "Putting quotation marks around numbers when calculations are needed.",
            "Using the wrong mathematical method.",
            "Expecting decimal values to always round automatically."
        ]
    },
    {
        title: "JavaScript Functions",
        description: "Discover how functions organize reusable instructions in a program.",
        category: "JAVASCRIPT FUNCTIONS",
        isPractise: false,
        content: `
            <h2>What are Functions?</h2>
            <p>A function is a reusable block of code designed to perform a specific task.</p>

            <h2>Creating a Function</h2>
            ${javascriptCodeExample(`<script>
function divideNumbers(a, b) { 
  let sum = a + b;          
  return a/b;               
}

let result = divideNumbers(45, 5); 

console.log(result);

</script>`)}

            <p>The function is created using the <code>function</code> keyword and executed by calling its name followed by parentheses.</p>
        `,
        takeaways: [
            "Functions organize reusable code.",
            "The function keyword declares a function.",
            "A function runs when it is called."
        ],
        mistakes: [
            "Forgetting to call the function.",
            "Misspelling the function name.",
            "Forgetting parentheses."
        ]
    },
    {
        title: "JavaScript Parameters and Return",
        description: "Learn how to send information into functions and return results.",
        category: "JAVASCRIPT FUNCTIONS",
        isPractise: false,
        content: `
            <h2>Parameters and Arguments</h2>
            <p>Parameters are variables listed in a function definition. Arguments are the actual values passed when calling the function.</p>

            ${javascriptCodeExample(`<script>
function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(10, 5);

console.log(result);
</script>`)}

            <h2>Understanding return</h2>
            <p>The <code>return</code> statement sends a result back from a function.</p>
        `,
        takeaways: [
            "Parameters receive information.",
            "Arguments are values passed into functions.",
            "return sends a result back to the caller."
        ],
        mistakes: [
            "Forgetting to provide required arguments.",
            "Confusing parameters and arguments.",
            "Expecting code after return in the same function block to execute."
        ]
    },
    {
        title: "JavaScript Conditional Statements",
        description: "Make decisions in your program using if, else if, and else.",
        category: "JAVASCRIPT CONTROL FLOW",
        isPractise: false,
        content: `
            <h2>What are Conditional Statements?</h2>
            <p>Conditional statements allow JavaScript to make decisions based on whether a condition is true or false.</p>

            <h2>Using if and else</h2>
            ${javascriptCodeExample(`<script>
let age = 20;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}
</script>`)}

            <p>You can also use <code>else if</code> to check additional conditions.</p>
        `,
        takeaways: [
            "Conditions help programs make decisions.",
            "if executes code when a condition is true.",
            "else executes when the previous condition is false.",
            "else if checks additional conditions."
        ],
        mistakes: [
            "Using = instead of a comparison operator.",
            "Forgetting curly braces.",
            "Writing conditions in the wrong order."
        ]
    },
    {
        title: "JavaScript Switch Statement",
        description: "Use switch statements to select actions from multiple possible choices.",
        category: "JAVASCRIPT CONTROL FLOW",
        isPractise: false,
        content: `
            <h2>What is a Switch Statement?</h2>
            <p>A switch statement checks a value against several possible cases and executes the matching block.</p>

            ${javascriptCodeExample(`<script>
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Unknown day");
}
</script>`)}

            <p>The <code>break</code> statement stops execution from continuing into the next case.</p>
        `,
        takeaways: [
            "Switch statements check multiple possible values.",
            "case defines a possible match.",
            "break prevents unwanted fall-through.",
            "default runs when no case matches."
        ],
        mistakes: [
            "Forgetting break statements.",
            "Using incorrect case values.",
            "Forgetting the default case when a fallback is needed."
        ]
    },
    {
        title: "JavaScript Loops",
        description: "Repeat instructions using for, while, and do...while loops.",
        category: "JAVASCRIPT CONTROL FLOW",
        isPractise: false,
        content: `
            <h2>What are Loops?</h2>
            <p>Loops allow a program to execute the same block of code multiple times.</p>

            <h2>For Loop Example</h2>
            ${javascriptCodeExample(`<script>
for (let i = 1; i <= 5; i++) {
    console.log("Number: " + i);
}
</script>`)}

            <h2>Types of Loops</h2>
            <ul>
                <li><strong>for:</strong> Repeats code a specific number of times.</li>
                <li><strong>while:</strong> Repeats while a condition is true.</li>
                <li><strong>do...while:</strong> Executes at least once before checking the condition.</li>
            </ul>
        `,
        takeaways: [
            "Loops repeat blocks of code.",
            "for loops are useful for counted repetitions.",
            "while loops depend on a condition.",
            "do...while executes at least once."
        ],
        mistakes: [
            "Creating infinite loops.",
            "Forgetting to update the loop variable.",
            "Using incorrect loop conditions."
        ]
    },
    {
        title: "JavaScript Arrays",
        description: "Store multiple values in one variable using arrays.",
        category: "JAVASCRIPT DATA",
        isPractise: false,
        content: `
            <h2>What are Arrays?</h2>
            <p>An array is a special variable that can store multiple values in a single collection.</p>

            ${javascriptCodeExample(`<script>
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
console.log(fruits[1]);

fruits.push("Orange");

console.log(fruits);
</script>`)}

            <h2>Useful Array Methods</h2>
            <ul>
                <li><code>push()</code> adds an item at the end.</li>
                <li><code>pop()</code> removes the last item.</li>
                <li><code>shift()</code> removes the first item.</li>
                <li><code>unshift()</code> adds an item at the beginning.</li>
            </ul>
        `,
        takeaways: [
            "Arrays store multiple values.",
            "Array indexes start at zero.",
            "push adds an item to the end.",
            "pop removes the last item."
        ],
        mistakes: [
            "Starting array indexes at one.",
            "Accessing an item using an incorrect index.",
            "Forgetting square brackets."
        ]
    },
    {
        title: "JavaScript Objects",
        description: "Organize related information using objects and properties.",
        category: "JAVASCRIPT DATA",
        isPractise: false,
        content: `
            <h2>What are Objects?</h2>
            <p>Objects store related information using key-value pairs called properties.</p>

            ${javascriptCodeExample(`<script>
let student = {
    name: "Alex",
    age: 20,
    course: "ICT"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);
</script>`)}

            <p>You can access object properties using dot notation or bracket notation.</p>
        `,
        takeaways: [
            "Objects organize related information.",
            "Properties contain keys and values.",
            "Dot notation accesses object properties."
        ],
        mistakes: [
            "Forgetting commas between properties.",
            "Using incorrect property names.",
            "Mixing up arrays and objects."
        ]
    },
    {
        title: "JavaScript DOM Manipulation",
        description: "Learn how JavaScript interacts with HTML elements through the DOM.",
        category: "JAVASCRIPT INTERACTION",
        isPractise: false,
        content: `
            <h2>What is the DOM?</h2>
            <p>DOM stands for Document Object Model. It represents the webpage as a structure that JavaScript can access and modify.</p>

            <h2>Selecting an HTML Element</h2>
            ${javascriptCodeExample(`<script>
document.getElementById("demo");
</script>`)}

            <h2>Changing HTML Content</h2>
            <p>JavaScript can change the text displayed inside an HTML element using <code>textContent</code>.</p>

            ${javascriptCodeExample(`<div id="demo">Old Text</div>

<script>
document.getElementById("demo").textContent =
    "Hello from JavaScript!";
</script>`)}
        `,
        takeaways: [
            "DOM means Document Object Model.",
            "JavaScript can access HTML elements.",
            "getElementById selects an element using its ID.",
            "textContent changes the text inside an element."
        ],
        mistakes: [
            "Using an incorrect element ID.",
            "Selecting an element before it exists in the page.",
            "Confusing textContent with innerHTML."
        ]
    },
    {
        title: "JavaScript Events",
        description: "Make webpages respond to clicks, typing, and other user actions.",
        category: "JAVASCRIPT INTERACTION",
        isPractise: false,
        content: `
            <h2>What are Events?</h2>
            <p>Events are actions or occurrences that happen in a webpage, such as clicking a button, typing text, or moving a mouse.</p>

            <h2>Click Event Example</h2>
            ${javascriptCodeExample(`<button id="myButton">Click Me</button>
<p id="message"></p>

<script>
document.getElementById("myButton")
    .addEventListener("click", function() {
        document.getElementById("message").textContent =
            "You clicked the button!";
    });
</script>`)}

            <h2>Common JavaScript Events</h2>
            <ul>
                <li><code>click</code> – when an element is clicked.</li>
                <li><code>mouseover</code> – when the pointer moves over an element.</li>
                <li><code>keydown</code> – when a keyboard key is pressed.</li>
                <li><code>submit</code> – when a form is submitted.</li>
            </ul>
        `,
        takeaways: [
            "Events respond to user actions.",
            "addEventListener attaches an event handler.",
            "Click events respond to button clicks.",
            "Events make websites interactive."
        ],
        mistakes: [
            "Using an incorrect event name.",
            "Selecting the wrong HTML element.",
            "Forgetting to add an event listener."
        ]
    },
    {
        title: "JavaScript Forms and Validation",
        description: "Collect user information and check form inputs before submission.",
        category: "JAVASCRIPT INTERACTION",
        isPractise: false,
        content: `
            <h2>What is Form Validation?</h2>
            <p>Form validation checks whether the information entered by a user meets the required conditions.</p>

            <h2>Simple Form Validation</h2>
            ${javascriptCodeExample(`<input id="username" placeholder="Enter your name">
<button id="checkButton">Submit</button>
<p id="result"></p>

<script>
document.getElementById("checkButton")
    .addEventListener("click", function() {
        let name = document.getElementById("username").value;

        if (name.trim() === "") {
            document.getElementById("result").textContent =
                "Please enter your name.";
        } else {
            document.getElementById("result").textContent =
                "Welcome, " + name + "!";
        }
    });
</script>`)}

            <p>The <code>value</code> property gets the information entered into an input field.</p>
        `,
        takeaways: [
            "Form validation checks user input.",
            "value retrieves input information.",
            "trim removes extra spaces at the beginning and end of text.",
            "Conditions can check whether an input is empty."
        ],
        mistakes: [
            "Forgetting to retrieve the input value.",
            "Not checking empty fields.",
            "Using an incorrect input ID."
        ]
    },
    {
        title: "JavaScript Timing Functions",
        description: "Control when code runs using setTimeout and setInterval.",
        category: "JAVASCRIPT ADVANCED",
        isPractise: false,
        content: `
            <h2>What are Timing Functions?</h2>
            <p>JavaScript timing functions allow code to execute after a delay or repeatedly at set intervals.</p>

            <h2>setTimeout Example</h2>
            ${javascriptCodeExample(`<script>
setTimeout(function() {
    console.log("Hello after 2 seconds!");
}, 2000);
</script>`)}

            <h2>setInterval Example</h2>
            ${javascriptCodeExample(`<script>
let count = 0;

let timer = setInterval(function() {
    count++;
    console.log("Count: " + count);

    if (count === 3) {
        clearInterval(timer);
    }
}, 1000);
</script>`)}

            <p><code>setTimeout()</code> runs once after a delay, while <code>setInterval()</code> repeats until stopped.</p>
        `,
        takeaways: [
            "setTimeout runs code after a delay.",
            "setInterval repeats code at regular intervals.",
            "clearInterval stops a repeating timer.",
            "Timing functions use milliseconds."
        ],
        mistakes: [
            "Forgetting that 1000 milliseconds equals one second.",
            "Not stopping an interval when it is no longer needed.",
            "Confusing setTimeout and setInterval."
        ]
    }
];

// Lesson state & DOM references
let currentLessonIndex = 0;
const visitedLessons = new Set([0]);

const lessonListEl = document.getElementById("lessonList");
const lessonCategoryEl = document.getElementById("lessonCategory");
const lessonTitleEl = document.getElementById("lessonTitle");
const lessonDescriptionEl = document.getElementById("lessonDescription");
const lessonContentEl = document.getElementById("lessonContent");
const takeawaysListEl = document.getElementById("takeawaysList");
const mistakesListEl = document.getElementById("mistakesList");
const prevBtn = document.getElementById("previousLesson");
const nextBtn = document.getElementById("nextLesson");
const progressBarEl = document.getElementById("progressBar");
const progressTextEl = document.getElementById("progressText");



function renderSidebar() {
    if (!lessonListEl) return;

    lessonListEl.innerHTML = javascriptLessons
        .map((lesson, idx) => {
            const activeClass = idx === currentLessonIndex ? "active" : "";
            return `
                <a href="#lesson-${idx + 1}" class="lesson-link ${activeClass}" data-index="${idx}">
                    <span class="lesson-number">${idx + 1}</span>
                    <span>${escapeHtml(lesson.title)}</span>
                </a>
            `;
        })
        .join("");

    lessonListEl.querySelectorAll(".lesson-link").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const idx = Number(link.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
                loadLesson(idx);
                hideDrawer();
            }
        });
    });
}


function updateProgress() {
    const percent = Math.round((visitedLessons.size / javascriptLessons.length) * 100);
    if (progressBarEl) progressBarEl.style.width = `${percent}%`;
    if (progressTextEl) progressTextEl.textContent = `${percent}% Completed`;
}

function loadLesson(index) {
    if (index < 0 || index >= javascriptLessons.length) return;
    if (typeof resetJsQuizForLesson === "function") {
        resetJsQuizForLesson(index);
    }

    currentLessonIndex = index;
    visitedLessons.add(index);

    const lesson = javascriptLessons[index];

    if (lessonCategoryEl) lessonCategoryEl.textContent = lesson.category || "LESSON";
    if (lessonTitleEl) lessonTitleEl.textContent = lesson.title;
    if (lessonDescriptionEl) lessonDescriptionEl.textContent = lesson.description;
    if (lessonContentEl) lessonContentEl.innerHTML = lesson.content;

    if (takeawaysListEl) {
        takeawaysListEl.innerHTML = (lesson.takeaways || [])
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join("");
    }

    if (mistakesListEl) {
        mistakesListEl.innerHTML = (lesson.mistakes || [])
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join("");
    }

    if (prevBtn) prevBtn.disabled = currentLessonIndex === 0;
    if (nextBtn) nextBtn.disabled = currentLessonIndex === javascriptLessons.length - 1;

    renderSidebar();
    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

prevBtn?.addEventListener("click", () => {
    if (currentLessonIndex > 0) {
        loadLesson(currentLessonIndex - 1);
    }
});

nextBtn?.addEventListener("click", () => {
    if (currentLessonIndex < javascriptLessons.length - 1) {
        loadLesson(currentLessonIndex + 1);
    }
});

// Initialize first lesson
loadLesson(0);