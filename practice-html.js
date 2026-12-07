const presets = {
    starter: `<!DOCTYPE html>\n<html>\n<head>\n    <title>My Practice Page</title>\n</head>\n<body>\n    <h1>Hello, WebLearn!</h1>\n    <p>I am starting to practice HTML.</p>\n</body>\n</html>`,

image: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>HTML Image Example</h2>\n    <p>We will use a sample image using the &lt;img&gt; tag:</p>\n    <img src="https://via.placeholder.com/300x150" alt="Sample Picture" width="300" height="150">\n</body>\n</html>`,

    video: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>HTML Video Example</h2>\n    <p>Displays a video using the &lt;video&gt; tag and controls attribute:</p>\n    <video width="320" height="240" controls>\n        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n        Your browser does not support the video tag.\n    </video>\n</body>\n</html>`,

    audio: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>HTML Audio Example</h2>\n    <p>Play a sound clip using the &lt;audio&gt; tag:</p>\n    <audio controls>\n        <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">\n        Your browser does not support the audio element.\n    </audio>\n</body>\n</html>`,

    style: `<!DOCTYPE html>\n<html>\n<head>\n    <title>Inline Style Example</title>\n</head>\n<body>\n    <h2 style="color: #2563eb; text-align: center;">Using Inline CSS Style</h2>\n    \n    <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin-bottom: 15px; font-family: sans-serif; font-size: 13px; color: #334155; border-left: 4px solid #2563eb;">\n        <strong>Definition:</strong> An <em>inline style</em> is used to apply direct styling (such as color, size, or background) to a specific HTML element using the <code>style</code> attribute.\n    </div>\n\n    <p style="background-color: #fef08a; padding: 12px; border-radius: 6px; border-left: 4px solid #ca8a04; font-family: sans-serif;">\n        This is an example of a paragraph with direct inline styling.\n    </p>\n    \n</body>\n</html>`,

    table: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>HTML Table Example</h2>\n    <p>This is the simple structure of a table using the &lt;table&gt;, &lt;tr&gt;, &lt;th&gt;, and &lt;td&gt; tags.</p>\n    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">\n        <tr>\n            <th>Name</th>\n            <th>Course</th>\n        </tr>\n        <tr>\n            <td>Juan Cruz</td>\n            <td>BTLED-ICT</td>\n        </tr>\n        <tr>\n            <td>Maria Santos</td>\n            <td>BTLED-ICT</td>\n        </tr>\n    </table>\n</body>\n</html>`,
    form: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>Registration Form</h2>\n    <form>\n        <label for="name">Name:</label><br>\n        <input type="text" id="name" placeholder="Enter your name"><br>\n        <label for="password">Password:</label><br>\n        <input type="password" id="password" placeholder="Password"><br><br>\n        <button type="submit">Submit</button>\n    </form>\n</body>\n</html>`,

    list: `<!DOCTYPE html>\n<html>\n<body>\n    <h2>My Favorite Topics</h2>\n    <ul>\n        <li>HTML Basics</li>\n        <li>CSS Layouts</li>\n        <li>JavaScript Fundamentals</li>\n    </ul>\n</body>\n</html>`
};

const editorElement = document.getElementById("htmlEditor");
const htmlPreview = document.getElementById("htmlPreview");
const presetButtons = document.querySelectorAll(".preset-btn");
const clearBtn = document.getElementById("clearBtn");

if (editorElement) {
    editorElement.value = presets.starter;
}
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        if (editor) {
            editor.setValue("");
            editor.focus();
        }
        if (htmlPreview) {
            htmlPreview.srcdoc = "";
        }
        presetButtons.forEach(btn => btn.classList.remove("active"));
    });
}

const editor = CodeMirror.fromTextArea(editorElement, {
    mode: "htmlmixed",
    lineNumbers: true,
    lineWrapping: true,
    tabSize: 4
});

function updatePreview() {
    const code = editor ? editor.getValue() : "";
    if (htmlPreview) {
        htmlPreview.srcdoc = code;
    }
}

presetButtons.forEach(button => {
    button.addEventListener("click", () => {
        const key = button.getAttribute("data-preset");
        if (presets[key]) {
            editor.setValue(presets[key]);
            presetButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            updatePreview();
        }
    });
});

const runCodeBtn = document.getElementById("runCode");
const resetCodeBtn = document.getElementById("resetCode");

if (runCodeBtn) {
    runCodeBtn.addEventListener("click", () => {
        updatePreview();
        htmlPreview?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
}

if (resetCodeBtn) {
    resetCodeBtn.addEventListener("click", () => {
        const activeBtn = document.querySelector(".preset-btn.active");
        const key = activeBtn ? activeBtn.getAttribute("data-preset") : "starter";
        editor.setValue(presets[key] || presets.starter);
        updatePreview();
    });
}

updatePreview();