// JavaScript Lesson Quizzes (5 items per lesson, 3 hearts)
const JS_MAX_HEARTS = 3;

const javascriptLessonQuizzes = [
    // 1. Introduction to JavaScript
    [
        {
            q: "What type of language is JavaScript?",
            options: ["A markup language", "A styling language", "A programming language", "A database language"],
            answer: 2,
            explain: "JavaScript is a programming language used to add logic and interactivity to web pages."
        },
        {
            q: "Who created JavaScript and in what year?",
            options: ["Håkon Wium Lie in 1994", "Brendan Eich in 1995", "Tim Berners-Lee in 1989", "Guido van Rossum in 1991"],
            answer: 1,
            explain: "Brendan Eich created JavaScript in 1995 while working at Netscape."
        },
        {
            q: "Which statement correctly compares HTML, CSS, and JavaScript?",
            options: [
                "HTML adds logic, CSS structures text, JS colors pages",
                "HTML structures content, CSS styles design, JS adds interactivity",
                "CSS runs loops, HTML stores variables, JS is markup",
                "None of them work together"
            ],
            answer: 1,
            explain: "HTML builds structure, CSS styles appearance, and JavaScript handles behavior and logic."
        },
        {
            q: "Where can JavaScript run directly?",
            options: ["Inside a web browser", "Only in spreadsheets", "Only inside CSS files", "Only on paper"],
            answer: 0,
            explain: "Web browsers have built-in JavaScript engines that execute JavaScript code."
        },
        {
            q: "What does `console.log(\"Hello, World!\");` do?",
            options: ["Deletes HTML tags", "Prints a message to the console", "Creates a CSS border", "Refreshes the server"],
            answer: 1,
            explain: "console.log() outputs messages or values to the console."
        }
    ],

    // 2. JavaScript Syntax
    [
        {
            q: "What is JavaScript syntax?",
            options: ["The color palette of a site", "The set of rules for writing valid JavaScript code", "A type of image file", "An HTML tag"],
            answer: 1,
            explain: "Syntax refers to the rules and structure required when writing code."
        },
        {
            q: "What are curly braces `{}` commonly used for in JavaScript?",
            options: ["Grouping code blocks", "Wrapping text strings", "Linking CSS files", "Ending every comment"],
            answer: 0,
            explain: "Curly braces {} group blocks of code together, such as in functions or conditions."
        },
        {
            q: "What are parentheses `()` used for in a function call like `greet()`?",
            options: ["Hiding variables", "Calling/executing the function and passing arguments", "Creating a border", "Declaring a stylesheet"],
            answer: 1,
            explain: "Parentheses () are used when defining or calling functions."
        },
        {
            q: "What should surround text (a string literal) in JavaScript?",
            options: ["Quotation marks (\"\" or '')", "Square brackets only", "Semicolons only", "Hashtags (#)"],
            answer: 0,
            explain: "Text literals must be enclosed in quotation marks."
        },
        {
            q: "Which of these is a common syntax mistake?",
            options: ["Missing parentheses or quotation marks", "Using clear variable names", "Indenting code neatly", "Adding helpful comments"],
            answer: 0,
            explain: "Missing quotes, parentheses, or braces causes syntax errors."
        }
    ],

    // 3. Using console.log and let
    [
        {
            q: "What is `console.log()` used for?",
            options: ["Printing messages or values to the console", "Styling fonts", "Creating database tables", "Closing the browser"],
            answer: 0,
            explain: "console.log() prints text, numbers, or variable values for output and debugging."
        },
        {
            q: "Which keyword declares a variable whose value can be reassigned?",
            options: ["let", "const", "print", "log"],
            answer: 0,
            explain: "let creates a variable that can be updated/reassigned later."
        },
        {
            q: "What happens if you reassign a variable declared with `let`?",
            options: ["It updates to the new value", "It always throws a syntax error", "It deletes the variable", "It converts to HTML"],
            answer: 0,
            explain: "Variables declared with let can be reassigned new values."
        },
        {
            q: "When should you use `const` instead of `let`?",
            options: ["When the value should not be reassigned", "Whenever you want to print to the console", "Only for numbers", "Never in JavaScript"],
            answer: 0,
            explain: "const is used for variables whose reference/value shouldn't be reassigned."
        },
        {
            q: "What mistake happens when declaring the same `let` variable twice in the same scope?",
            options: ["It causes a redeclaration error", "It doubles the value", "It opens a new tab", "It becomes a comment"],
            answer: 0,
            explain: "You cannot redeclare the same let identifier in the same scope."
        }
    ],

    // 4. JavaScript Variables
    [
        {
            q: "What is a variable in JavaScript?",
            options: ["A container that stores data/values", "A CSS selector", "An HTML heading", "A browser extension"],
            answer: 0,
            explain: "Variables store data values so they can be referenced and used in a program."
        },
        {
            q: "Which of the following is an older way to declare variables?",
            options: ["var", "let", "const", "class"],
            answer: 0,
            explain: "var is an older variable declaration keyword; let and const are preferred in modern JS."
        },
        {
            q: "What happens if you try to reassign a `const` variable?",
            options: ["It throws a TypeError", "It automatically becomes `let`", "It resets to 0", "It ignores the line"],
            answer: 0,
            explain: "Reassigning a const variable is not allowed and causes an error."
        },
        {
            q: "Which variable name is invalid because of a space?",
            options: ["userName", "user name", "_userName", "user_name"],
            answer: 1,
            explain: "Variable names cannot contain spaces."
        },
        {
            q: "What is a common beginner mistake with variables?",
            options: ["Using a variable without declaring it", "Giving meaningful names", "Logging values to check them", "Using const for fixed values"],
            answer: 0,
            explain: "Referencing an undeclared variable can cause a ReferenceError."
        }
    ],

    // 5. JavaScript Data Types
    [
        {
            q: "Which operator checks the data type of a value or variable?",
            options: ["typeof", "nameof", "checktype", "datatype"],
            answer: 0,
            explain: "The typeof operator returns a string indicating the type of an operand."
        },
        {
            q: "What data type is `true` or `false`?",
            options: ["Boolean", "String", "Number", "Null"],
            answer: 0,
            explain: "Boolean represents logical values: true or false."
        },
        {
            q: "What is the value/type of a variable declared with `let result;` without an assigned value?",
            options: ["undefined", "boolean", "array", "symbol"],
            answer: 0,
            explain: "An uninitialized variable holds undefined by default."
        },
        {
            q: "What is `null` in JavaScript?",
            options: ["An intentional absence of a value", "A text string", "A loop statement", "A CSS property"],
            answer: 0,
            explain: "null represents an intentional empty or non-existent value."
        },
        {
            q: "What is the difference between `\"25\"` and `25`?",
            options: ["\"25\" is a String, while 25 is a Number", "Both are Booleans", "25 is a String, \"25\" is a Number", "There is no difference"],
            answer: 0,
            explain: "Quotes around 25 make it a String instead of a numeric Number."
        }
    ],

    // 6. JavaScript Operators
    [
        {
            q: "Which operator is used to assign a value to a variable?",
            options: ["=", "==", "===", "+"],
            answer: 0,
            explain: "The single equals sign (=) is the assignment operator."
        },
        {
            q: "What does the modulo operator `%` return?",
            options: ["The remainder of division", "The square root", "A percentage sign", "A boolean value"],
            answer: 0,
            explain: "% (remainder/modulo) gives the remainder after integer division."
        },
        {
            q: "What does `10 > 5` evaluate to?",
            options: ["true", "false", "15", "undefined"],
            answer: 0,
            explain: "10 is greater than 5, so the comparison evaluates to true."
        },
        {
            q: "Which operator is a logical AND operator?",
            options: ["&&", "||", "!", "%"],
            answer: 0,
            explain: "&& (logical AND) requires both conditions to be truthy."
        },
        {
            q: "What is a common mistake with operators?",
            options: ["Confusing assignment (=) with comparison (== or ===)", "Using arithmetic operators", "Testing conditions", "Logging results"],
            answer: 0,
            explain: "= assigns a value, whereas == or === compares values."
        }
    ],

    // 7. JavaScript Strings
    [
        {
            q: "Which quotes are used for template literals with `${...}` interpolation?",
            options: ["Backticks (``)", "Single quotes ('')", "Double quotes (\"\")", "Parentheses ()"],
            answer: 0,
            explain: "Template literals use backticks (``) and allow ${expression} interpolation."
        },
        {
            q: "What does the `.length` property on a string return?",
            options: ["The number of characters in the string", "The first letter", "The uppercase version", "The number of spaces only"],
            answer: 0,
            explain: "string.length returns how many characters the string contains."
        },
        {
            q: "Which of these creates a valid string?",
            options: ["\"Hello!\"", "Hello!", "(Hello!)", "[Hello!]"],
            answer: 0,
            explain: "Strings require quotes such as \"\", '', or ``."
        },
        {
            q: "If `let firstName = \"Alex\";`, what does `` `Welcome, ${firstName}!` `` produce?",
            options: ["\"Welcome, Alex!\"", "\"Welcome, firstName!\"", "undefined", "Error"],
            answer: 0,
            explain: "${firstName} is replaced by the value \"Alex\"."
        },
        {
            q: "What happens if you try to use `${variable}` inside regular double quotes `\"...\"`?",
            options: ["It is treated as plain text instead of interpolating", "It runs faster", "It deletes the variable", "It becomes a number"],
            answer: 0,
            explain: "String interpolation only works inside backticks (template literals)."
        }
    ],

    // 8. JavaScript Numbers
    [
        {
            q: "Does JavaScript use a single Number type for both whole numbers and decimals?",
            options: ["Yes", "No, decimals use a separate keyword", "Only whole numbers are allowed", "Decimals must be strings"],
            answer: 0,
            explain: "JavaScript's Number type represents both integers and floating-point numbers."
        },
        {
            q: "What does `Math.round(10.6)` return?",
            options: ["11", "10", "10.5", "0"],
            answer: 0,
            explain: "Math.round(10.6) rounds to the nearest integer, which is 11."
        },
        {
            q: "Which method returns the largest number from `Math.max(5, 10, 20)`?",
            options: ["20", "10", "5", "35"],
            answer: 0,
            explain: "Math.max() returns the highest value among the arguments."
        },
        {
            q: "Which method rounds a number down to the nearest integer?",
            options: ["Math.floor()", "Math.ceil()", "Math.max()", "Math.min()"],
            answer: 0,
            explain: "Math.floor() rounds down toward negative infinity/lower integer."
        },
        {
            q: "What happens if you add `\"100\" + 15` when `\"100\"` is a string?",
            options: ["String concatenation gives \"10015\"", "It gives 115", "It always throws an error", "It gives NaN"],
            answer: 0,
            explain: "Using + with a string concatenates text instead of doing numeric addition."
        }
    ],

    // 9. JavaScript Functions
    [
        {
            q: "What is a function in JavaScript?",
            options: ["A reusable block of code designed to perform a task", "A CSS grid layout", "An HTML meta tag", "A static image"],
            answer: 0,
            explain: "Functions group reusable instructions that can be called when needed."
        },
        {
            q: "Which keyword declares a function?",
            options: ["function", "def", "method", "func"],
            answer: 0,
            explain: "The function keyword is used to declare a function."
        },
        {
            q: "How do you call a function named `greet`?",
            options: ["greet();", "call greet;", "function greet;", "<greet>"],
            answer: 0,
            explain: "Calling a function uses its name followed by parentheses: greet()."
        },
        {
            q: "What happens if you define a function but never call it?",
            options: ["The code inside it does not run", "It runs automatically every second", "It deletes the page", "It turns into a variable"],
            answer: 0,
            explain: "A function body executes only when the function is invoked/called."
        },
        {
            q: "What is a common mistake when calling functions?",
            options: ["Misspelling the function name or forgetting parentheses", "Reusing code", "Using clear names", "Logging output"],
            answer: 0,
            explain: "Misspelling the name or omitting () prevents the function from running properly."
        }
    ],

    // 10. JavaScript Parameters and Return
    [
        {
            q: "What is the difference between parameters and arguments?",
            options: [
                "Parameters are variables in the function definition; arguments are values passed when calling it",
                "Arguments are always CSS colors; parameters are HTML tags",
                "They mean the exact same thing in every case",
                "Parameters are only for loops"
            ],
            answer: 0,
            explain: "Parameters receive inputs in the definition; arguments are the actual values passed in."
        },
        {
            q: "What does the `return` statement do in a function?",
            options: ["Sends a result value back to where the function was called", "Restarts the browser", "Prints to HTML automatically", "Declares a new loop"],
            answer: 0,
            explain: "return outputs a value from the function back to the caller."
        },
        {
            q: "In `addNumbers(10, 5)` where `return a + b;`, what value is returned?",
            options: ["15", "105", "5", "undefined"],
            answer: 0,
            explain: "10 + 5 returns 15."
        },
        {
            q: "What happens to code written after `return` inside the same block?",
            options: ["It is unreachable and will not execute", "It runs before return", "It repeats forever", "It styles the page"],
            answer: 0,
            explain: "Execution exits the function upon reaching return, so later lines in that block don't run."
        },
        {
            q: "What is a common mistake with function arguments?",
            options: ["Forgetting required arguments or mixing up parameter order", "Using return values", "Storing results in a variable", "Testing with sample inputs"],
            answer: 0,
            explain: "Omitting expected arguments or passing them out of order leads to wrong results."
        }
    ],

    // 11. JavaScript Conditional Statements
    [
        {
            q: "What do conditional statements (`if`, `else if`, `else`) allow a program to do?",
            options: ["Make decisions based on true/false conditions", "Create image galleries", "Style borders", "Connect to Wi-Fi"],
            answer: 0,
            explain: "Conditionals run specific blocks of code depending on whether conditions are true or false."
        },
        {
            q: "When does the `else` block execute?",
            options: ["When the previous `if` / `else if` condition is false", "Always before `if`", "Only when the page loads", "Only when there is a syntax error"],
            answer: 0,
            explain: "else runs as a fallback when preceding conditions evaluate to false."
        },
        {
            q: "If `let age = 20;` and condition is `age >= 18`, which branch runs?",
            options: ["The `if` branch", "The `else` branch", "Neither", "Both"],
            answer: 0,
            explain: "20 >= 18 is true, so the if block runs."
        },
        {
            q: "What is used to check additional conditions after `if`?",
            options: ["else if", "then if", "otherwise", "case of"],
            answer: 0,
            explain: "else if tests another condition when the earlier condition is false."
        },
        {
            q: "What mistake happens when writing `if (age = 18)` instead of a comparison?",
            options: ["It assigns 18 instead of comparing values", "It creates a loop", "It deletes `age`", "It opens DevTools"],
            answer: 0,
            explain: "Single = assigns a value rather than comparing equality."
        }
    ],

    // 12. JavaScript Switch Statement
    [
        {
            q: "What does a `switch` statement do?",
            options: ["Compares an expression against multiple `case` values", "Repeats code 100 times", "Formats CSS grids", "Sends an email"],
            answer: 0,
            explain: "switch evaluates a value and runs the matching case block."
        },
        {
            q: "Why is `break` important inside `switch` cases?",
            options: ["It stops execution from falling through into the next case", "It deletes the variable", "It hides the console", "It ends the HTML document"],
            answer: 0,
            explain: "Without break, execution continues into subsequent cases (fall-through)."
        },
        {
            q: "When does the `default` block run in a `switch` statement?",
            options: ["When none of the `case` values match", "Before the first case", "Every time regardless of match", "Only on numbers"],
            answer: 0,
            explain: "default acts as the fallback when no case matches."
        },
        {
            q: "In the day example where `let day = 2;`, which case matches?",
            options: ["case 2 (\"Tuesday\")", "case 1 (\"Monday\")", "case 3 (\"Wednesday\")", "default"],
            answer: 0,
            explain: "day equals 2, so case 2 runs and logs \"Tuesday\"."
        },
        {
            q: "What is a common mistake with `switch` statements?",
            options: ["Forgetting `break` statements", "Using clear case values", "Handling unknown values with `default`", "Matching types carefully"],
            answer: 0,
            explain: "Forgetting break causes unintended fall-through into the next case."
        }
    ],

    // 13. JavaScript Loops
    [
        {
            q: "What is the purpose of a loop in JavaScript?",
            options: ["To repeat a block of code multiple times", "To style text colors", "To rename HTML files", "To stop JavaScript"],
            answer: 0,
            explain: "Loops automate repetitive tasks by executing code repeatedly."
        },
        {
            q: "Which loop executes at least once before checking its condition?",
            options: ["do...while", "for", "while", "if"],
            answer: 0,
            explain: "do...while runs its body first and checks the condition afterward."
        },
        {
            q: "In `for (let i = 1; i <= 5; i++)`, how many times does the loop run?",
            options: ["5 times (1, 2, 3, 4, 5)", "4 times", "6 times", "0 times"],
            answer: 0,
            explain: "i starts at 1 and increments by 1 while i <= 5, running 5 times."
        },
        {
            q: "What happens if a loop condition never becomes false and the counter isn't updated properly?",
            options: ["An infinite loop can occur", "It automatically finishes in 1ms", "It fixes syntax errors", "It saves to a file"],
            answer: 0,
            explain: "A loop that never terminates causes an infinite loop."
        },
        {
            q: "Which loop is great when you know how many times you want to repeat?",
            options: ["for loop", "switch statement", "return statement", "comment"],
            answer: 0,
            explain: "for loops clearly organize initialization, condition, and increment in one place."
        }
    ],

    // 14. JavaScript Arrays
    [
        {
            q: "What index does the first element of a JavaScript array have?",
            options: ["0", "1", "-1", "length"],
            answer: 0,
            explain: "JavaScript arrays are zero-indexed, so the first item is at index 0."
        },
        {
            q: "Which method adds a new item to the end of an array?",
            options: ["push()", "pop()", "shift()", "slice()"],
            answer: 0,
            explain: "push() appends one or more elements to the end of an array."
        },
        {
            q: "Which method removes the last item from an array?",
            options: ["pop()", "push()", "unshift()", "concat()"],
            answer: 0,
            explain: "pop() removes and returns the last element of an array."
        },
        {
            q: "Which method removes the first item from an array?",
            options: ["shift()", "unshift()", "pop()", "push()"],
            answer: 0,
            explain: "shift() removes the first element of an array."
        },
        {
            q: "What is a common mistake with arrays?",
            options: ["Assuming index 1 is the first item instead of index 0", "Using square brackets []", "Storing multiple values", "Using push()"],
            answer: 0,
            explain: "Starting at index 1 instead of 0 shifts every element access."
        }
    ],

    // 15. JavaScript Objects
    [
        {
            q: "How are data items stored inside a JavaScript object?",
            options: ["As key-value pairs (properties)", "As plain numbers only", "As CSS classes", "As HTML tables"],
            answer: 0,
            explain: "Objects group related data into named properties (key-value pairs)."
        },
        {
            q: "If `let student = { name: \"Alex\", age: 20 };`, how do you access `name` using dot notation?",
            options: ["student.name", "student->name", "student::name", "name.student"],
            answer: 0,
            explain: "Dot notation accesses a property using objectName.propertyName."
        },
        {
            q: "What separates properties inside an object literal `{ ... }`?",
            options: ["Commas (,)", "Periods (.)", "Slashes (/)", "Question marks (?)"],
            answer: 0,
            explain: "Properties in an object literal are separated by commas."
        },
        {
            q: "Which symbol pair wraps an object literal?",
            options: ["Curly braces {}", "Angle brackets <>", "Parentheses ()", "Vertical bars ||"],
            answer: 0,
            explain: "Object literals are enclosed in curly braces {}."
        },
        {
            q: "What is a common mistake when writing objects?",
            options: ["Forgetting commas between properties or misspelling property names", "Using dot notation", "Grouping related data", "Using descriptive keys"],
            answer: 0,
            explain: "Missing commas or wrong property names causes syntax errors or undefined values."
        }
    ],

    // 16. JavaScript DOM Manipulation
    [
        {
            q: "What does DOM stand for?",
            options: ["Document Object Model", "Data Output Manager", "Digital Ordinance Module", "Document Order Map"],
            answer: 0,
            explain: "DOM stands for Document Object Model."
        },
        {
            q: "Which method selects an HTML element by its `id` attribute?",
            options: ["document.getElementById()", "document.getTag()", "document.findId()", "window.selectId()"],
            answer: 0,
            explain: "document.getElementById(\"id\") returns the element with that matching ID."
        },
        {
            q: "Which property changes the text inside an HTML element?",
            options: ["textContent", "borderWidth", "href", "src"],
            answer: 0,
            explain: "textContent updates the text content of an element."
        },
        {
            q: "What mistake happens when selecting an element before it exists in the HTML?",
            options: ["It can return `null` and cause an error when setting properties", "It creates a new CSS file", "It speeds up loading", "It adds extra margins"],
            answer: 0,
            explain: "If the target element hasn't been parsed yet, getElementById returns null."
        },
        {
            q: "Why should you be careful with ID names in DOM selection?",
            options: ["The ID in JS must match the `id` attribute in HTML", "IDs must be uppercase only", "IDs cannot be used in JS", "IDs require a dot"],
            answer: 0,
            explain: "A mismatched ID string won't find the intended element."
        }
    ],

    // 17. JavaScript Events
    [
        {
            q: "What is an event in JavaScript?",
            options: ["An action or occurrence on a webpage, such as a click or key press", "A CSS color name", "A server restart", "A static comment"],
            answer: 0,
            explain: "Events represent user or browser actions like click, keydown, mouseover, or submit."
        },
        {
            q: "Which method attaches an event listener to an element?",
            options: ["addEventListener()", "attachEventClick()", "onEvent()", "listenClick()"],
            answer: 0,
            explain: "element.addEventListener(eventName, callback) listens for events."
        },
        {
            q: "Which event fires when a user clicks an element?",
            options: ["click", "resize-only", "print-only", "blur-all"],
            answer: 0,
            explain: "The \"click\" event triggers when an element is clicked."
        },
        {
            q: "Which event is associated with submitting a form?",
            options: ["submit", "hover", "scroll-up", "blink"],
            answer: 0,
            explain: "The \"submit\" event occurs when a form is submitted."
        },
        {
            q: "What happens if you forget to attach an event listener to a button?",
            options: ["Clicking the button won't run your handler code", "The page deletes itself", "CSS turns off", "Console closes"],
            answer: 0,
            explain: "Without an event listener, the browser doesn't know what code to run on click."
        }
    ],

    // 18. JavaScript Forms and Validation
    [
        {
            q: "What is form validation?",
            options: ["Checking user input to ensure it meets required rules/conditions", "Changing browser fonts", "Uploading images to a database", "Hiding the navigation bar"],
            answer: 0,
            explain: "Validation verifies whether entered data is valid (such as non-empty)."
        },
        {
            q: "Which property retrieves the text currently inside an `<input>` element?",
            options: ["value", "innerHTML", "placeholder", "type"],
            answer: 0,
            explain: "inputElement.value gets the current value typed into the input."
        },
        {
            q: "What does `.trim()` do on a string like `\"  Alex  \"`?",
            options: ["Removes leading and trailing spaces (\"Alex\")", "Converts to uppercase", "Reverses the letters", "Counts words"],
            answer: 0,
            explain: "trim() removes whitespace from both ends of a string."
        },
        {
            q: "How do you check if a trimmed input `name.trim()` is empty?",
            options: ["name.trim() === \"\"", "name.trim() = 0", "name.trim() > 100", "typeof name"],
            answer: 0,
            explain: "Comparing name.trim() === \"\" checks if there are no non-space characters."
        },
        {
            q: "What is a common mistake in form validation?",
            options: ["Forgetting to read `.value` or not checking empty inputs", "Trimming extra spaces", "Showing clear error messages", "Checking input IDs"],
            answer: 0,
            explain: "Reading the element instead of .value or skipping empty checks lets blank inputs pass."
        }
    ],

    // 19. JavaScript Timing Functions
    [
        {
            q: "What does `setTimeout(fn, 2000)` do?",
            options: ["Runs `fn` once after a 2000ms (2-second) delay", "Repeats `fn` every 2000ms forever", "Stops all timers", "Clears the console"],
            answer: 0,
            explain: "setTimeout schedules a function to run once after the specified delay in milliseconds."
        },
        {
            q: "What does `setInterval(fn, 1000)` do?",
            options: ["Repeatedly runs `fn` every 1000ms until stopped", "Runs `fn` once immediately", "Deletes variables", "Pauses CSS animations"],
            answer: 0,
            explain: "setInterval repeatedly invokes a callback at the given interval."
        },
        {
            q: "How many milliseconds are in 1 second?",
            options: ["1000", "100", "60", "10"],
            answer: 0,
            explain: "1 second equals 1000 milliseconds."
        },
        {
            q: "Which function stops a repeating interval timer?",
            options: ["clearInterval(timer)", "stopTimeout()", "endLoop()", "removeTimer()"],
            answer: 0,
            explain: "clearInterval() cancels a timer created by setInterval()."
        },
        {
            q: "What is a common mistake with timing functions?",
            options: ["Forgetting 1000ms = 1s or not stopping an interval with clearInterval()", "Using milliseconds", "Testing timers", "Logging counts"],
            answer: 0,
            explain: "Misreading milliseconds or forgetting clearInterval() can cause unexpected behavior."
        }
    ]
];

let jsQuizIndex = 0;
let jsQuizHearts = JS_MAX_HEARTS;
let jsQuizScore = 0;
let jsQuizAnswered = false;
let jsActiveLessonIndex = 0;

function renderJsHearts() {
    const heartsContainer = document.getElementById("jsHeartsContainer");
    if (!heartsContainer) return;

    const icons = heartsContainer.querySelectorAll(".js-heart-icon");
    icons.forEach((icon, i) => {
        icon.classList.toggle("lost", i >= jsQuizHearts);
    });
}

function resetJsQuizForLesson(lessonIndex) {
    jsActiveLessonIndex = lessonIndex;
    const quizSection = document.getElementById("jsQuizSection");
    if (!quizSection) return;

    const questions = javascriptLessonQuizzes[lessonIndex];
    if (!Array.isArray(questions) || questions.length === 0) {
        quizSection.style.display = "none";
        return;
    }

    quizSection.style.display = "block";
    jsQuizIndex = 0;
    jsQuizHearts = JS_MAX_HEARTS;
    jsQuizScore = 0;
    jsQuizAnswered = false;
    renderJsHearts();
    renderJsQuizQuestion();
}

function renderJsQuizQuestion() {
    const questions = javascriptLessonQuizzes[jsActiveLessonIndex];
    const quizBody = document.getElementById("jsQuizBody");
    const progressText = document.getElementById("jsQuizProgressText");
    if (!Array.isArray(questions) || !quizBody) return;

    const totalQuestions = questions.length;

    if (jsQuizHearts <= 0) {
        if (progressText) progressText.textContent = "Out of Hearts";
        quizBody.innerHTML = `
            <div class="js-quiz-summary">
                <h3>Out of Hearts!</h3>
                <p>You lost all 3 hearts on this lesson quiz. Review the lesson above and try again!</p>
                <button type="button" class="js-quiz-btn retry-btn" id="jsRetryQuizBtn">
                    <i class="fa-solid fa-rotate-right"></i> Try Again (3 Hearts)
                </button>
            </div>
        `;
        document.getElementById("jsRetryQuizBtn")?.addEventListener("click", () => {
            resetJsQuizForLesson(jsActiveLessonIndex);
        });
        return;
    }

    if (jsQuizIndex >= totalQuestions) {
        if (progressText) progressText.textContent = `Completed (${jsQuizScore}/${totalQuestions})`;
        quizBody.innerHTML = `
            <div class="js-quiz-summary">
                <h3>Quiz Complete!</h3>
                <p>You scored <strong>${jsQuizScore} out of ${totalQuestions}</strong> with <strong>${jsQuizHearts}</strong> heart(s) remaining.</p>
                <button type="button" class="js-quiz-btn retry-btn" id="jsRetryQuizBtn">
                    <i class="fa-solid fa-rotate-right"></i> Play Again
                </button>
            </div>
        `;
        document.getElementById("jsRetryQuizBtn")?.addEventListener("click", () => {
            resetJsQuizForLesson(jsActiveLessonIndex);
        });
        return;
    }

    jsQuizAnswered = false;
    const item = questions[jsQuizIndex];
    if (progressText) progressText.textContent = `Question ${jsQuizIndex + 1} of ${totalQuestions}`;

    const choiceLetters = ["A", "B", "C", "D"];

    quizBody.innerHTML = `
        <p class="js-quiz-question-text">${jsQuizIndex + 1}. ${escapeHtml(item.q)}</p>
        <div class="js-quiz-options" id="jsQuizOptions">
            ${item.options.map((opt, idx) => {
                const letter = choiceLetters[idx] || String.fromCharCode(65 + idx);
                return `
                    <button type="button" class="js-quiz-option" data-opt="${idx}">
                        <strong>${letter}.</strong> ${escapeHtml(opt)}
                    </button>
                `;
            }).join("")}
        </div>
        <div id="jsQuizFeedbackArea"></div>
        <div id="jsQuizNextArea"></div>
    `;

    quizBody.querySelectorAll(".js-quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (jsQuizAnswered) return;
            jsQuizAnswered = true;

            const chosen = Number(btn.getAttribute("data-opt"));
            const isCorrect = chosen === item.answer;
            const allOptionBtns = quizBody.querySelectorAll(".js-quiz-option");

            allOptionBtns.forEach((b, idx) => {
                b.disabled = true;
                if (idx === item.answer) b.classList.add("correct");
                if (idx === chosen && !isCorrect) b.classList.add("wrong");
            });

            if (isCorrect) {
                jsQuizScore += 1;
            } else {
                jsQuizHearts = Math.max(0, jsQuizHearts - 1);
                renderJsHearts();
            }

            const feedbackArea = document.getElementById("jsQuizFeedbackArea");
            if (feedbackArea) {
                feedbackArea.innerHTML = `
                    <div class="js-quiz-feedback ${isCorrect ? "correct" : "wrong"}">
                        <strong>${isCorrect ? "Correct!" : "Incorrect (-1 Heart):"}</strong> ${escapeHtml(item.explain)}
                    </div>
                `;
            }

            const nextArea = document.getElementById("jsQuizNextArea");
            if (nextArea) {
                const isLastQuestion = jsQuizIndex === totalQuestions - 1;
                const buttonLabel = jsQuizHearts <= 0
                    ? "See Result"
                    : (isLastQuestion ? "Finish Quiz" : "Next Question");

                nextArea.innerHTML = `
                    <div class="js-quiz-footer-actions">
                        <button type="button" class="js-quiz-btn" id="jsNextQuizBtn">
                            ${buttonLabel} <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                `;

                document.getElementById("jsNextQuizBtn")?.addEventListener("click", () => {
                    jsQuizIndex += 1;
                    renderJsQuizQuestion();
                });
            }
        });
    });
}