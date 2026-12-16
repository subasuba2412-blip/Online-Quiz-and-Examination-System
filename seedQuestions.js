require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const Question = require("./models/Question");




const questions = [
    {
        category: "Programming",
        question: "Which language is commonly used for web development?",
        options: ["Python", "HTML", "C", "Java"],
        answer: "HTML",
        explanation: "HTML is used to create the structure of web pages."
    },
    {
        category: "Programming",
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "#", "<!--", "**"],
        answer: "//",
        explanation: "JavaScript uses two forward slashes for single-line comments."
    },
    {
        category: "Programming",
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "define", "string"],
        answer: "var",
        explanation: "The var keyword declares a variable in JavaScript. let and const are also used."
    },
    {
        category: "Programming",
        question: "Which data type stores true or false values?",
        options: ["String", "Boolean", "Integer", "Float"],
        answer: "Boolean",
        explanation: "Boolean is a data type that represents true or false."
    },
    {
        category: "Programming",
        question: "Which loop executes while a condition is true?",
        options: ["if", "while", "switch", "break"],
        answer: "while",
        explanation: "A while loop repeats its statements as long as its condition is true."
    },
    {
        category: "Programming",
        question: "Which operator is used for addition?",
        options: ["-", "+", "*", "/"],
        answer: "+",
        explanation: "The plus (+) operator performs addition."
    },
    {
        category: "Programming",
        question: "Which function displays output in the JavaScript console?",
        options: ["print()", "echo()", "console.log()", "display()"],
        answer: "console.log()",
        explanation: "console.log() displays messages and values in the browser console."
    },
    {
        category: "Programming",
        question: "What is an array?",
        options: ["A collection of values", "A single character", "A loop", "An operator"],
        answer: "A collection of values",
        explanation: "An array stores multiple values in a single variable."
    },
    {
        category: "Programming",
        question: "Which keyword is used to define a function in JavaScript?",
        options: ["func", "function", "method", "define"],
        answer: "function",
        explanation: "The function keyword is used to declare a function in JavaScript."
    },
    {
        category: "Programming",
        question: "Which language is known for its use in data science and AI?",
        options: ["HTML", "CSS", "Python", "XML"],
        answer: "Python",
        explanation: "Python has many libraries for AI, machine learning and data science."
    },
    {
        category: "Programming",
        question: "What does IDE stand for?",
        options: [
            "Integrated Development Environment",
            "Internet Data Engine",
            "Internal Design Editor",
            "Integrated Digital Equipment"
        ],
        answer: "Integrated Development Environment",
        explanation: "An IDE provides tools to write, run and debug programs."
    },
    {
        category: "Programming",
        question: "Which statement is used for decision-making in programming?",
        options: ["for", "if", "while", "continue"],
        answer: "if",
        explanation: "The if statement executes code based on a condition."
    },
    {
        category: "Programming",
        question: "What is debugging?",
        options: [
            "Finding and fixing errors",
            "Writing comments",
            "Deleting a program",
            "Installing software"
        ],
        answer: "Finding and fixing errors",
        explanation: "Debugging is the process of identifying and correcting errors in code."
    },
    {
        category: "Programming",
        question: "Which data type stores text?",
        options: ["Integer", "Boolean", "String", "Float"],
        answer: "String",
        explanation: "A string stores text or a sequence of characters."
    },
    {
        category: "Programming",
        question: "Which operator checks equality in JavaScript?",
        options: ["=", "===", "+", "!="],
        answer: "===",
        explanation: "The strict equality operator === checks value and data type."
    },
    {
        category: "Programming",
        question: "What is a variable?",
        options: [
            "A named storage location",
            "A type of loop",
            "A programming error",
            "A web browser"
        ],
        answer: "A named storage location",
        explanation: "A variable stores data that a program can use."
    },
    {
        category: "Programming",
        question: "Which loop is commonly used when the number of iterations is known?",
        options: ["while", "for", "if", "switch"],
        answer: "for",
        explanation: "A for loop is useful when the number of repetitions is known."
    },
    {
        category: "Programming",
        question: "What is the purpose of the return statement?",
        options: [
            "To stop the computer",
            "To send a value back from a function",
            "To create a variable",
            "To display an image"
        ],
        answer: "To send a value back from a function",
        explanation: "The return statement sends a result from a function to the calling code."
    },
    {
        category: "Programming",
        question: "Which of these is a programming language?",
        options: ["Python", "Chrome", "Windows", "Photoshop"],
        answer: "Python",
        explanation: "Python is a high-level, general-purpose programming language."
    },
    {
        category: "Programming",
        question: "What does OOP stand for?",
        options: [
            "Object-Oriented Programming",
            "Online Operating Process",
            "Open Output Program",
            "Object Order Protocol"
        ],
        answer: "Object-Oriented Programming",
        explanation: "OOP organizes programs around objects and classes."
    },
    {
        category: "Programming",
        question: "Which keyword creates a class in JavaScript?",
        options: ["object", "class", "newclass", "struct"],
        answer: "class",
        explanation: "The class keyword defines a class in JavaScript."
    },
    {
        category: "Programming",
        question: "What is an infinite loop?",
        options: [
            "A loop that never ends",
            "A loop that runs once",
            "A loop without code",
            "A loop that runs backwards"
        ],
        answer: "A loop that never ends",
        explanation: "An infinite loop continues because its stopping condition is never reached."
    },
    {
        category: "Programming",
        question: "Which symbol is used for multiplication in JavaScript?",
        options: ["x", "*", "%", "&"],
        answer: "*",
        explanation: "The asterisk (*) operator performs multiplication."
    },
    {
        category: "Programming",
        question: "What is an algorithm?",
        options: [
            "A step-by-step solution to a problem",
            "A computer virus",
            "A programming language",
            "A storage device"
        ],
        answer: "A step-by-step solution to a problem",
        explanation: "An algorithm is a sequence of steps used to solve a problem."
    },
    {
        category: "Programming",
        question: "Which keyword skips the current loop iteration?",
        options: ["break", "return", "continue", "stop"],
        answer: "continue",
        explanation: "The continue statement skips the current iteration and moves to the next one."
    },

    {
        category: "Web Development",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language",
        explanation: "HTML stands for Hyper Text Markup Language and defines webpage structure."
    },
    {
        category: "Web Development",
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "SQL"],
        answer: "CSS",
        explanation: "CSS controls the appearance and layout of web pages."
    },
    {
        category: "Web Development",
        question: "Which language adds interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "XML"],
        answer: "JavaScript",
        explanation: "JavaScript adds dynamic behavior and interactivity to websites."
    },
    {
        category: "Web Development",
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>",
        explanation: "The anchor tag <a> creates hyperlinks using the href attribute."
    },
    {
        category: "Web Development",
        question: "Which HTML tag displays an image?",
        options: ["<image>", "<picture>", "<img>", "<src>"],
        answer: "<img>",
        explanation: "The img tag displays an image using the src attribute."
    },
    {
        category: "Web Development",
        question: "Which CSS property changes text color?",
        options: ["font-size", "color", "background", "text-align"],
        answer: "color",
        explanation: "The color property changes the foreground color of text."
    },
    {
        category: "Web Development",
        question: "Which HTML tag creates the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: "<h1>",
        explanation: "The h1 element represents the highest-level heading."
    },
    {
        category: "Web Development",
        question: "Which CSS property changes the background color?",
        options: ["color", "background-color", "font-color", "bg"],
        answer: "background-color",
        explanation: "The background-color property sets an element's background color."
    },
    {
        category: "Web Development",
        question: "Which HTML element creates an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: "<ul>",
        explanation: "The ul element creates a bulleted, unordered list."
    },
    {
        category: "Web Development",
        question: "Which attribute provides alternative text for an image?",
        options: ["src", "title", "alt", "href"],
        answer: "alt",
        explanation: "The alt attribute provides text describing an image."
    },
    {
        category: "Web Development",
        question: "Which CSS property makes text bold?",
        options: ["font-style", "font-weight", "text-decoration", "font-size"],
        answer: "font-weight",
        explanation: "The font-weight property controls how bold or light text appears."
    },
    {
        category: "Web Development",
        question: "Which HTML tag creates a paragraph?",
        options: ["<p>", "<para>", "<text>", "<pg>"],
        answer: "<p>",
        explanation: "The p element represents a paragraph of text."
    },
    {
        category: "Web Development",
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style System",
            "Creative Styling Software",
            "Colorful Style Syntax"
        ],
        answer: "Cascading Style Sheets",
        explanation: "CSS stands for Cascading Style Sheets."
    },
    {
        category: "Web Development",
        question: "Which CSS layout system is one-dimensional?",
        options: ["Grid", "Flexbox", "Table", "Float"],
        answer: "Flexbox",
        explanation: "Flexbox is designed for one-dimensional row or column layouts."
    },
    {
        category: "Web Development",
        question: "Which HTML tag is used to create a form?",
        options: ["<input>", "<form>", "<button>", "<fieldset>"],
        answer: "<form>",
        explanation: "The form element groups controls for submitting user information."
    },
    {
        category: "Web Development",
        question: "Which attribute specifies a link destination?",
        options: ["src", "alt", "href", "target"],
        answer: "href",
        explanation: "The href attribute specifies the destination URL of a link."
    },
    {
        category: "Web Development",
        question: "Which CSS property controls space inside an element?",
        options: ["margin", "padding", "border", "outline"],
        answer: "padding",
        explanation: "Padding creates space between an element's content and its border."
    },
    {
        category: "Web Development",
        question: "Which CSS property controls space outside an element?",
        options: ["padding", "margin", "height", "width"],
        answer: "margin",
        explanation: "Margin creates space outside an element's border."
    },
    {
        category: "Web Development",
        question: "Which HTML tag creates a table row?",
        options: ["<td>", "<th>", "<tr>", "<table>"],
        answer: "<tr>",
        explanation: "The tr element defines a row in an HTML table."
    },
    {
        category: "Web Development",
        question: "Which JavaScript method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "selectId()"
        ],
        answer: "getElementById()",
        explanation: "document.getElementById() selects the element with the specified ID."
    },
    {
        category: "Web Development",
        question: "What does responsive web design mean?",
        options: [
            "A website works across different screen sizes",
            "A website only works on computers",
            "A website loads only images",
            "A website has no CSS"
        ],
        answer: "A website works across different screen sizes",
        explanation: "Responsive design adapts layouts to different devices and screen sizes."
    },
    {
        category: "Web Development",
        question: "Which CSS rule is used for responsive breakpoints?",
        options: ["@keyframes", "@media", "@import", "@font-face"],
        answer: "@media",
        explanation: "Media queries apply CSS rules based on screen or device conditions."
    },
    {
        category: "Web Development",
        question: "Which HTML tag is used to include JavaScript?",
        options: ["<style>", "<script>", "<js>", "<code>"],
        answer: "<script>",
        explanation: "The script element embeds or links JavaScript code."
    },
    {
        category: "Web Development",
        question: "Which HTTP method is commonly used to retrieve data?",
        options: ["POST", "DELETE", "GET", "PATCH"],
        answer: "GET",
        explanation: "GET requests retrieve a representation of a resource from a server."
    },
    {
        category: "Web Development",
        question: "What is the DOM?",
        options: [
            "Document Object Model",
            "Data Output Method",
            "Digital Order Machine",
            "Document Online Manager"
        ],
        answer: "Document Object Model",
        explanation: "The DOM represents a web page as objects that JavaScript can access and modify."
    },

    {
        category: "Cyber Security",
        question: "What is phishing?",
        options: [
            "A type of cyber attack",
            "A programming language",
            "A web browser",
            "An operating system"
        ],
        answer: "A type of cyber attack",
        explanation: "Phishing tricks people into revealing sensitive information through fake messages or websites."
    },
    {
        category: "Cyber Security",
        question: "What makes a password strong?",
        options: [
            "Only numbers",
            "Your name",
            "Letters, numbers and symbols",
            "Your birth year"
        ],
        answer: "Letters, numbers and symbols",
        explanation: "A strong password uses a combination of characters and is difficult to guess."
    },
    {
        category: "Cyber Security",
        question: "What does HTTPS provide?",
        options: [
            "Secure communication",
            "Free internet",
            "Faster typing",
            "File compression"
        ],
        answer: "Secure communication",
        explanation: "HTTPS uses encryption to protect data exchanged between a browser and a website."
    },
    {
        category: "Cyber Security",
        question: "What is malware?",
        options: [
            "Helpful software",
            "Malicious software",
            "A search engine",
            "A programming tool"
        ],
        answer: "Malicious software",
        explanation: "Malware is software designed to damage systems, steal information or disrupt operations."
    },
    {
        category: "Cyber Security",
        question: "What is a firewall?",
        options: [
            "A network security system",
            "A computer game",
            "A storage device",
            "A web browser"
        ],
        answer: "A network security system",
        explanation: "A firewall monitors and controls network traffic based on security rules."
    },
    {
        category: "Cyber Security",
        question: "What is two-factor authentication?",
        options: [
            "Using two usernames",
            "Using two verification methods",
            "Changing a password twice",
            "Creating two accounts"
        ],
        answer: "Using two verification methods",
        explanation: "Two-factor authentication adds a second verification step to protect an account."
    },
    {
        category: "Cyber Security",
        question: "What is ransomware?",
        options: [
            "Software that improves speed",
            "Malware that locks data for payment",
            "A backup tool",
            "An antivirus program"
        ],
        answer: "Malware that locks data for payment",
        explanation: "Ransomware encrypts or locks files and demands payment to restore access."
    },
    {
        category: "Cyber Security",
        question: "What should you do with a suspicious email attachment?",
        options: [
            "Open it immediately",
            "Forward it to everyone",
            "Avoid opening it and verify the sender",
            "Download it twice"
        ],
        answer: "Avoid opening it and verify the sender",
        explanation: "Unexpected attachments may contain malware, so verify the sender before opening them."
    },
    {
        category: "Cyber Security",
        question: "What is encryption?",
        options: [
            "Converting data into a protected format",
            "Deleting all files",
            "Increasing internet speed",
            "Creating a website"
        ],
        answer: "Converting data into a protected format",
        explanation: "Encryption transforms readable data into ciphertext that requires a key to decode."
    },
    {
        category: "Cyber Security",
        question: "What is a computer virus?",
        options: [
            "A type of malware",
            "A hardware component",
            "A web browser",
            "An operating system"
        ],
        answer: "A type of malware",
        explanation: "A computer virus is malicious code that can attach to files and spread when they run."
    },
    {
        category: "Cyber Security",
        question: "Why are software updates important?",
        options: [
            "They remove the keyboard",
            "They fix bugs and security weaknesses",
            "They delete the internet",
            "They reduce screen size"
        ],
        answer: "They fix bugs and security weaknesses",
        explanation: "Updates often fix vulnerabilities that attackers could otherwise exploit."
    },
    {
        category: "Cyber Security",
        question: "What is social engineering?",
        options: [
            "Manipulating people to reveal information",
            "Building computer hardware",
            "Writing web pages",
            "Designing computer games"
        ],
        answer: "Manipulating people to reveal information",
        explanation: "Social engineering uses deception to trick people into sharing information or taking unsafe actions."
    },
    {
        category: "Cyber Security",
        question: "What is a VPN?",
        options: [
            "Virtual Private Network",
            "Visual Program Node",
            "Verified Public Number",
            "Virtual Personal Name"
        ],
        answer: "Virtual Private Network",
        explanation: "A VPN creates an encrypted connection between a device and a VPN server."
    },
    {
        category: "Cyber Security",
        question: "What is spyware?",
        options: [
            "Software that secretly monitors activity",
            "A photo editor",
            "A secure browser",
            "A backup application"
        ],
        answer: "Software that secretly monitors activity",
        explanation: "Spyware secretly collects information about a user's activity."
    },
    {
        category: "Cyber Security",
        question: "What is a brute-force attack?",
        options: [
            "Trying many possible passwords",
            "Installing antivirus software",
            "Backing up files",
            "Updating a website"
        ],
        answer: "Trying many possible passwords",
        explanation: "A brute-force attack repeatedly tries possible passwords or keys until one works."
    },
    {
        category: "Cyber Security",
        question: "What is the purpose of antivirus software?",
        options: [
            "Create websites",
            "Detect and remove malware",
            "Increase screen brightness",
            "Edit documents"
        ],
        answer: "Detect and remove malware",
        explanation: "Antivirus software helps identify, block and remove malicious software."
    },
    {
        category: "Cyber Security",
        question: "What does a data breach mean?",
        options: [
            "Unauthorized access to sensitive data",
            "Creating a new file",
            "Installing an application",
            "Changing a desktop wallpaper"
        ],
        answer: "Unauthorized access to sensitive data",
        explanation: "A data breach occurs when protected information is accessed or disclosed without permission."
    },
    {
        category: "Cyber Security",
        question: "Which connection is safer for sensitive online activities?",
        options: [
            "Unknown public Wi-Fi",
            "A trusted secured network",
            "An unknown hotspot",
            "Any open network"
        ],
        answer: "A trusted secured network",
        explanation: "A trusted network with appropriate security is safer than an unknown open hotspot."
    },
    {
        category: "Cyber Security",
        question: "What is identity theft?",
        options: [
            "Using someone's personal information without permission",
            "Creating a new email account",
            "Changing a password",
            "Updating an operating system"
        ],
        answer: "Using someone's personal information without permission",
        explanation: "Identity theft involves using another person's personal information fraudulently."
    },
    {
        category: "Cyber Security",
        question: "What is a DDoS attack?",
        options: [
            "Overwhelming a service with traffic from multiple sources",
            "Deleting a browser",
            "Encrypting a personal file",
            "Updating a database"
        ],
        answer: "Overwhelming a service with traffic from multiple sources",
        explanation: "A distributed denial-of-service attack floods a service with traffic to disrupt availability."
    },
    {
        category: "Cyber Security",
        question: "Why should you back up important files?",
        options: [
            "To recover data if it is lost",
            "To make passwords public",
            "To stop software updates",
            "To remove internet access"
        ],
        answer: "To recover data if it is lost",
        explanation: "Backups help restore important information after accidental deletion, hardware failure or attacks."
    },
    {
        category: "Cyber Security",
        question: "What is a security vulnerability?",
        options: [
            "A weakness that can be exploited",
            "A strong password",
            "A backup copy",
            "A secure connection"
        ],
        answer: "A weakness that can be exploited",
        explanation: "A vulnerability is a weakness in software, hardware or configuration that may be exploited."
    },
    {
        category: "Cyber Security",
        question: "What is the safest way to share a password?",
        options: [
            "Post it online",
            "Send it in a public group",
            "Avoid sharing it",
            "Write it on a public notice"
        ],
        answer: "Avoid sharing it",
        explanation: "Passwords should remain confidential and should not be shared with other people."
    },
    {
        category: "Cyber Security",
        question: "What is an ethical hacker?",
        options: [
            "A person who tests security with permission",
            "A person who steals data",
            "A person who spreads malware",
            "A person who creates fake accounts"
        ],
        answer: "A person who tests security with permission",
        explanation: "Ethical hackers test systems with authorization to identify and report security weaknesses."
    },
    {
        category: "Cyber Security",
        question: "What should you do if you suspect your account has been hacked?",
        options: [
            "Ignore the warning",
            "Change your password and secure the account",
            "Share your password",
            "Disable all security features"
        ],
        answer: "Change your password and secure the account",
        explanation: "Use a trusted device to change the password, enable MFA and review account activity."
    }
];


async function seedQuestions() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected!");

        for (const question of questions) {
            await Question.updateOne(
                {
                    category: question.category,
                    question: question.question
                },
                { $set: question },
                { upsert: true }
            );
        }

        console.log("Questions saved successfully!");
    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

seedQuestions();