const challenges = [
    {
        title: "Challenge 1: Variables & Math",
        description: "Create two variables (such as price and quantity), calculate the total cost, and print the result using console.log().",
        hint: "Use const or let, multiply using *, and print with console.log('Total cost: ' + total);",
        starterCode: `// Calculate the total cost of items
const price = 45;
const quantity = 3;

// Compute total and log it below
const total = price * quantity;
console.log("Total cost: " + total);
`
    },
    {
        title: "Challenge 2: If / Else Condition",
        description: "Check whether a score is 'Pass' or 'Needs Improvement' (passing score is 80) and print the result.",
        hint: "Use if (score >= 80) { ... } else { ... }.",
        starterCode: `const score = 82;

if (score >= 80) {
  console.log("Result: Pass!");
} else {
  console.log("Result: Needs Improvement");
}
`
    },
    {
        title: "Challenge 3: Loops & Arrays",
        description: "Loop through an array of topics and print each item with a number.",
        hint: "Use for (let i = 0; i < topics.length; i++) or topics.forEach(...).",
        starterCode: `const topics = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < topics.length; i++) {
  console.log((i + 1) + ". " + topics[i]);
}
`
    },
    {
        title: "Challenge 4: Functions",
        description: "Create a function named greetUser(name) that returns a greeting message and print it.",
        hint: "Use return 'Hello, ' + name + '! Ready to code?' inside the function.",
        starterCode: `function greetUser(name) {
  return "Hello, " + name + "! Ready to code?";
}

console.log(greetUser("Student"));
`
    },
    {
        title: "Challenge 5: Try It!",
        description: "Try what you learned! Write your own JavaScript code and test it.",
        hint: "Declare variables with const or let, end statements with a semicolon (;), and output with console.log(...).",
        starterCode: `console.log("Hello World!");
`
    }
];

const tabsContainer = document.getElementById("challengeTabs");
const challengeTitle = document.getElementById("challengeTitle");
const challengeDesc = document.getElementById("challengeDesc");
const hintBtn = document.getElementById("hintBtn");
const hintBox = document.getElementById("hintBox");
const codeEditorEl = document.getElementById("codeEditor");
const outputConsole = document.getElementById("outputConsole");
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const clearBtn = document.getElementById("clearBtn");
const checkErrorsBtn = document.getElementById("checkErrorsBtn");
const checkerStatus = document.getElementById("checkerStatus");

let currentIndex = 0;
let jsEditor = null;
let jsErrorMarkers = [];

if (codeEditorEl && typeof CodeMirror !== "undefined") {
    codeEditorEl.value = challenges[0].starterCode;
    jsEditor = CodeMirror.fromTextArea(codeEditorEl, {
        mode: "javascript",
        lineNumbers: true,
        lineWrapping: true,
        tabSize: 2,
        indentUnit: 2
    });
    setTimeout(() => jsEditor.refresh(), 20);
} else if (codeEditorEl) {
    codeEditorEl.value = challenges[0].starterCode;
}

function getEditorCode() {
    return jsEditor ? jsEditor.getValue() : (codeEditorEl ? codeEditorEl.value : "");
}

function setEditorCode(value) {
    if (jsEditor) {
        jsEditor.setValue(value);
        setTimeout(() => jsEditor.refresh(), 10);
    } else if (codeEditorEl) {
        codeEditorEl.value = value;
    }
}

function clearEditorHighlights() {
    if (!jsEditor) return;
    jsErrorMarkers.forEach((m) => m.clear());
    jsErrorMarkers = [];
}

function highlightErrorLines(lineNumbers) {
    clearEditorHighlights();
    if (!jsEditor || !Array.isArray(lineNumbers)) return;

    const totalLines = jsEditor.lineCount();
    const uniqueLines = [...new Set(lineNumbers)];

    uniqueLines.forEach((num) => {
        const zeroIdx = num - 1;
        if (zeroIdx >= 0 && zeroIdx < totalLines) {
            const lineText = jsEditor.getLine(zeroIdx) || "";
            const marker = jsEditor.markText(
                { line: zeroIdx, ch: 0 },
                { line: zeroIdx, ch: lineText.length },
                { className: "cm-js-error-highlight" }
            );
            jsErrorMarkers.push(marker);
        }
    });
}

function resetCheckerStatus() {
    if (!checkerStatus) return;
    checkerStatus.classList.remove("ok", "warn");
    checkerStatus.textContent = "Checks missing ;, quotes, (), {}, []";
}

function loadChallenge(index) {
    currentIndex = index;
    const item = challenges[index];

    challengeTitle.textContent = item.title;
    challengeDesc.textContent = item.description;
    hintBox.textContent = item.hint;
    hintBox.hidden = true;
    hintBtn.innerHTML = '<i class="fa-regular fa-lightbulb"></i> Show Hint';
    setEditorCode(item.starterCode);
    clearEditorHighlights();
    outputConsole.classList.remove("error");
    outputConsole.textContent = `Loaded "${item.title}". Click Run Code to test.`;
    resetCheckerStatus();

    document.querySelectorAll(".tab-btn").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === index);
    });
}

function formatValue(val) {
    if (typeof val === "object" && val !== null) {
        try {
            return JSON.stringify(val, null, 2);
        } catch {
            return String(val);
        }
    }
    return String(val);
}

function stripLineComments(line) {
    let inSingle = false;
    let inDouble = false;
    let inTick = false;
    let esc = false;

    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (esc) {
            esc = false;
            continue;
        }
        if (ch === "\\") {
            esc = true;
            continue;
        }
        if (!inDouble && !inTick && ch === "'") inSingle = !inSingle;
        else if (!inSingle && !inTick && ch === '"') inDouble = !inDouble;
        else if (!inSingle && !inDouble && ch === "`") inTick = !inTick;
        else if (!inSingle && !inDouble && !inTick && ch === "/" && line[i + 1] === "/") {
            return line.slice(0, i);
        }
    }
    return line;
}

function isMissingSemicolonLine(cleanLine, nextCleanLine) {
    const trimmed = cleanLine.trim();
    if (!trimmed) return false;

    if (
        trimmed.startsWith("/*") ||
        trimmed.startsWith("*") ||
        trimmed.endsWith("*/") ||
        trimmed.endsWith(";") ||
        trimmed.endsWith("{") ||
        trimmed.endsWith("}") ||
        trimmed.endsWith(",") ||
        trimmed.endsWith(":") ||
        trimmed.endsWith("(") ||
        trimmed.endsWith("[")
    ) {
        return false;
    }

    if (/^(if|else\s+if|for|while|switch|catch)\s*\(.*\)$/.test(trimmed)) return false;
    if (/^(else|try|finally|do)$/.test(trimmed)) return false;
    if (/^(async\s+)?function\b.*\(.*\)$/.test(trimmed)) return false;
    if (/^class\b/.test(trimmed)) return false;

    if (/[+\-*/%=&|?:]$/.test(trimmed)) return false;
    if (nextCleanLine && /^[.?+\-*/%&|:]/.test(nextCleanLine.trim())) return false;

    const statementPattern = /^(const|let|var|return|throw|break|continue|console\.\w+|alert|prompt|confirm)\b|(\+\+|--)$|\)$|["'`0-9a-zA-Z_\]]$/;
    return statementPattern.test(trimmed);
}

function checkSensitiveJsIssues(code) {
    const issues = [];
    const flaggedLines = [];
    const lines = code.split("\n");
    const cleanLines = lines.map(stripLineComments);

    const openParens = [];
    const openBraces = [];
    const openBrackets = [];

    let inSingleQuote = false;
    let inDoubleQuote = false;
    let inBacktick = false;
    let escaped = false;
    let inBlockComment = false;

    lines.forEach((line, idx) => {
        const lineNum = idx + 1;
        const clean = cleanLines[idx];

        const typoMatch = clean.match(/\b(consol|consoel|conosle)\s*\.\s*log\b/i);
        if (typoMatch) {
            issues.push(`Line ${lineNum}: Possible typo "${typoMatch[0]}" — did you mean "console.log"?`);
            flaggedLines.push(lineNum);
        }

        const prevParenDepth = openParens.length;
        const prevBracketDepth = openBrackets.length;

        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            const next = line[i + 1];

            if (inBlockComment) {
                if (ch === "*" && next === "/") {
                    inBlockComment = false;
                    i++;
                }
                continue;
            }

            if (escaped) {
                escaped = false;
                continue;
            }
            if (ch === "\\") {
                escaped = true;
                continue;
            }

            if (!inSingleQuote && !inDoubleQuote && !inBacktick) {
                if (ch === "/" && next === "/") break;
                if (ch === "/" && next === "*") {
                    inBlockComment = true;
                    i++;
                    continue;
                }
            }

            if (!inDoubleQuote && !inBacktick && ch === "'") {
                inSingleQuote = !inSingleQuote;
                continue;
            }
            if (!inSingleQuote && !inBacktick && ch === '"') {
                inDoubleQuote = !inDoubleQuote;
                continue;
            }
            if (!inSingleQuote && !inDoubleQuote && ch === "`") {
                inBacktick = !inBacktick;
                continue;
            }

            if (inSingleQuote || inDoubleQuote || inBacktick) continue;

            if (ch === "(") openParens.push(lineNum);
            else if (ch === "{") openBraces.push(lineNum);
            else if (ch === "[") openBrackets.push(lineNum);

            else if (ch === ")") {
                if (openParens.length === 0) {
                    issues.push(`Line ${lineNum}: Extra closing parenthesis ")" without a matching "(".`);
                    flaggedLines.push(lineNum);
                } else {
                    openParens.pop();
                }
            } else if (ch === "}") {
                if (openBraces.length === 0) {
                    issues.push(`Line ${lineNum}: Extra closing brace "}" without a matching "{".`);
                    flaggedLines.push(lineNum);
                } else {
                    openBraces.pop();
                }
            } else if (ch === "]") {
                if (openBrackets.length === 0) {
                    issues.push(`Line ${lineNum}: Extra closing bracket "]" without a matching "[".`);
                    flaggedLines.push(lineNum);
                } else {
                    openBrackets.pop();
                }
            }
        }

        if (inSingleQuote) {
            issues.push(`Line ${lineNum}: Missing closing single quote (').`);
            flaggedLines.push(lineNum);
            inSingleQuote = false;
        }
        if (inDoubleQuote) {
            issues.push(`Line ${lineNum}: Missing closing double quote (").`);
            flaggedLines.push(lineNum);
            inDoubleQuote = false;
        }

        if (
            !inBlockComment &&
            !inBacktick &&
            prevParenDepth === 0 &&
            openParens.length === 0 &&
            prevBracketDepth === 0 &&
            openBrackets.length === 0 &&
            isMissingSemicolonLine(clean, cleanLines[idx + 1] || "")
        ) {
            issues.push(`Line ${lineNum}: Missing semicolon (;) at the end of the statement.`);
            flaggedLines.push(lineNum);
        }
    });

    if (inBacktick) {
        issues.push("Missing closing backtick (`) for template literal.");
    }

    openParens.forEach((openLine) => {
        issues.push(`Line ${openLine}: Unclosed opening parenthesis "(" — missing closing ")".`);
        flaggedLines.push(openLine);
    });

    openBraces.forEach((openLine) => {
        issues.push(`Line ${openLine}: Unclosed opening brace "{" — missing closing "}".`);
        flaggedLines.push(openLine);
    });

    openBrackets.forEach((openLine) => {
        issues.push(`Line ${openLine}: Unclosed opening bracket "[" — missing closing "]".`);
        flaggedLines.push(openLine);
    });

    try {
        new Function(code);
    } catch (syntaxErr) {
        issues.push(`Parser (${syntaxErr.name}): ${syntaxErr.message}`);
    }

    return { issues, flaggedLines };
}

function getFriendlyRuntimeTip(err) {
    const msg = err && err.message ? err.message : "";
    if (err instanceof SyntaxError) {
        return "Tip: Check for missing semicolons (;), quotes (\" or '), parentheses (), or braces {}.";
    }
    if (err instanceof ReferenceError) {
        const match = msg.match(/(\w+) is not defined/);
        return match
            ? `Tip: "${match[1]}" might be misspelled, not declared yet (using let/const/function), or outside its scope.`
            : "Tip: Check if a variable or function name is spelled right and declared before use.";
    }
    if (err instanceof TypeError) {
        return "Tip: Check if you are calling something that is not a function or accessing a property on undefined/null.";
    }
    return "Tip: Review the line mentioned above and check for missing characters or typos.";
}

function runErrorCheckerOnly() {
    const code = getEditorCode();
    const { issues, flaggedLines } = checkSensitiveJsIssues(code);
    highlightErrorLines(flaggedLines);

    if (issues.length === 0) {
        outputConsole.classList.remove("error");
        outputConsole.textContent = "No syntax, semicolon, quote, or bracket issues found! Click Run Code to test output.";
        if (checkerStatus) {
            checkerStatus.classList.remove("warn");
            checkerStatus.classList.add("ok");
            checkerStatus.textContent = "0 issues found";
        }
    } else {
        outputConsole.classList.add("error");
        outputConsole.textContent = "Issues Found:\n- " + issues.join("\n- ");
        if (checkerStatus) {
            checkerStatus.classList.remove("ok");
            checkerStatus.classList.add("warn");
            checkerStatus.textContent = `${issues.length} issue${issues.length > 1 ? "s" : ""} found`;
        }
    }
}

function runUserCode() {
    const code = getEditorCode();
    clearEditorHighlights();

    const logs = [];
    const customConsole = {
        log: (...args) => logs.push(args.map(formatValue).join(" ")),
        warn: (...args) => logs.push("[WARN] " + args.map(formatValue).join(" ")),
        error: (...args) => logs.push("[ERROR] " + args.map(formatValue).join(" "))
    };

    outputConsole.classList.remove("error");

    try {
        const runner = new Function("console", code);
        runner(customConsole);
        outputConsole.textContent = logs.length > 0
            ? logs.join("\n")
            : "Code ran with no console output. Try adding console.log(...).";
    } catch (err) {
        const { issues: extraIssues, flaggedLines } = checkSensitiveJsIssues(code);
        highlightErrorLines(flaggedLines);
        const tip = getFriendlyRuntimeTip(err);
        outputConsole.classList.add("error");
        outputConsole.textContent = [
            `${err.name}: ${err.message}`,
            tip,
            ...extraIssues.map((issue) => `• ${issue}`)
        ].join("\n");
    }
}

tabsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    loadChallenge(Number(btn.dataset.index));
});

hintBtn.addEventListener("click", () => {
    const isHidden = hintBox.hidden;
    hintBox.hidden = !isHidden;
    hintBtn.innerHTML = isHidden
        ? '<i class="fa-solid fa-lightbulb"></i> Hide Hint'
        : '<i class="fa-regular fa-lightbulb"></i> Show Hint';
});

if (checkErrorsBtn) {
    checkErrorsBtn.addEventListener("click", runErrorCheckerOnly);
}

runBtn.addEventListener("click", runUserCode);
resetBtn.addEventListener("click", () => loadChallenge(currentIndex));
clearBtn.addEventListener("click", () => {
    outputConsole.classList.remove("error");
    outputConsole.textContent = "";
    clearEditorHighlights();
    resetCheckerStatus();
});

loadChallenge(0);