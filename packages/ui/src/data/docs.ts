export interface DocArticle {
	title: string;
	content: string;
}

export interface DocCategory {
	id: string;
	title: string;
	icon: 'Zap' | 'Code' | 'GitBranch' | 'Database' | 'Cloud' | 'Lock';
	articles: DocArticle[];
}

export const docCategories: DocCategory[] = [
	{
		id: 'getting-started',
		title: 'Getting Started',
		icon: 'Zap',
		articles: [
			{
				title: 'What is Praxis?',
				content: `Praxis is an adaptive programming education platform that combines real-world coding challenges with a phase-based progression system.

Unlike traditional learning platforms, Praxis adapts to your existing knowledge and creates a personalized learning path based on your goals and experience level.`
			},
			{
				title: 'How to Use the Skill Tree',
				content: `The skill tree is your visual roadmap to mastering programming. Each node represents a skill you can learn.

**Node States:**
- 🔒 Locked: Complete prerequisites first
- ▶️ Available: Ready to start
- ⏳ In Progress: Currently learning
- ✅ Completed: Finished successfully
- ⭐ Mastered: Achieved mastery

Click on any available node to open the workspace and start learning.`
			},
			{
				title: 'Understanding Phases',
				content: `Praxis organizes learning into 5 progressive phases:

**Phase 1: Foundations** - Logic, CLI, Git, Basic Programming
**Phase 2: Core Development** - Frontend, Backend basics
**Phase 3: Specialization** - React, Node.js, Python, etc.
**Phase 4: Advanced Systems** - Databases, APIs, DevOps
**Phase 5: Real-World Engineering** - Scaling, Architecture, Production

Complete required nodes in each phase to unlock the next.`
			}
		]
	},
	{
		id: 'fundamentals',
		title: 'Programming Fundamentals',
		icon: 'Code',
		articles: [
			{
				title: 'Variables and Data Types',
				content: `Variables store data that your program can use and manipulate.

**Common Data Types:**
\`\`\`javascript
// String
const name = "Praxis";

// Number
const age = 25;

// Boolean
const isActive = true;

// Array
const skills = ["JavaScript", "React", "Node.js"];

// Object
const user = {
  name: "Developer",
  level: "intermediate"
};
\`\`\`

Variables act as containers for values that can change during program execution.`
			},
			{
				title: 'Functions and Methods',
				content: `Functions are reusable blocks of code that perform specific tasks.

**Function Declaration:**
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

**Arrow Functions (ES6):**
\`\`\`javascript
const greet = (name) => \`Hello, \${name}!\`;
\`\`\`

**Higher-Order Functions:**
\`\`\`javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
// Result: [2, 4, 6, 8, 10]
\`\`\`

Functions help organize code and make it more maintainable.`
			},
			{
				title: 'Control Flow',
				content: `Control flow determines the order in which code executes.

**Conditionals:**
\`\`\`javascript
if (score >= 90) {
  console.log("Excellent!");
} else if (score >= 70) {
  console.log("Good job!");
} else {
  console.log("Keep practicing!");
}
\`\`\`

**Loops:**
\`\`\`javascript
// For loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// While loop
let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}

// For...of loop
for (const item of array) {
  console.log(item);
}
\`\`\``
			}
		]
	},
	{
		id: 'web-development',
		title: 'Web Development',
		icon: 'GitBranch',
		articles: [
			{
				title: 'HTML Basics',
				content: `HTML (HyperText Markup Language) structures web content.

**Basic Structure:**
\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
\`\`\`

**Common Elements:**
- \`<div>\` - Container
- \`<p>\` - Paragraph
- \`<a>\` - Link
- \`<img>\` - Image
- \`<ul>\`/\`<ol>\` - Lists`
			},
			{
				title: 'CSS Fundamentals',
				content: `CSS (Cascading Style Sheets) styles HTML elements.

**Selectors:**
\`\`\`css
/* Element selector */
h1 {
  color: blue;
}

/* Class selector */
.container {
  padding: 20px;
}

/* ID selector */
#header {
  background: #333;
}
\`\`\`

**Flexbox Layout:**
\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\``
			},
			{
				title: 'JavaScript in the Browser',
				content: `JavaScript adds interactivity to web pages.

**DOM Manipulation:**
\`\`\`javascript
// Select element
const button = document.querySelector('#myButton');

// Add event listener
button.addEventListener('click', () => {
  alert('Button clicked!');
});

// Modify content
document.getElementById('text').textContent = 'Updated!';

// Add class
element.classList.add('active');
\`\`\`

**Fetch API:**
\`\`\`javascript
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
\`\`\``
			}
		]
	},
	{
		id: 'backend',
		title: 'Backend Development',
		icon: 'Database',
		articles: [
			{
				title: 'REST API Basics',
				content: `REST APIs enable communication between client and server.

**HTTP Methods:**
- \`GET\` - Retrieve data
- \`POST\` - Create new data
- \`PUT\` - Update existing data
- \`DELETE\` - Remove data

**Example with Express.js:**
\`\`\`javascript
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.post('/api/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(newUser);
});
\`\`\``
			},
			{
				title: 'Database Fundamentals',
				content: `Databases store and organize data persistently.

**SQL Example:**
\`\`\`sql
-- Create table
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

-- Insert data
INSERT INTO users (name, email)
VALUES ('John Doe', 'john@example.com');

-- Query data
SELECT * FROM users WHERE id = 1;
\`\`\`

**NoSQL (MongoDB) Example:**
\`\`\`javascript
// Insert document
db.users.insertOne({
  name: "John Doe",
  email: "john@example.com"
});

// Find documents
db.users.find({ name: "John Doe" });
\`\`\``
			}
		]
	},
	{
		id: 'devops',
		title: 'DevOps & Deployment',
		icon: 'Cloud',
		articles: [
			{
				title: 'Git Version Control',
				content: `Git tracks changes in your codebase.

**Basic Commands:**
\`\`\`bash
# Initialize repository
git init

# Add files
git add .

# Commit changes
git commit -m "Add new feature"

# Push to remote
git push origin main

# Pull latest changes
git pull

# Create branch
git checkout -b feature-branch
\`\`\`

**Best Practices:**
- Commit often with clear messages
- Use branches for features
- Pull before pushing
- Review changes before committing`
			},
			{
				title: 'Docker Containers',
				content: `Docker packages applications with their dependencies.

**Dockerfile Example:**
\`\`\`dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

**Docker Commands:**
\`\`\`bash
# Build image
docker build -t myapp .

# Run container
docker run -p 3000:3000 myapp

# List containers
docker ps
\`\`\``
			}
		]
	},
	{
		id: 'best-practices',
		title: 'Best Practices',
		icon: 'Lock',
		articles: [
			{
				title: 'Code Quality',
				content: `Writing clean, maintainable code is essential.

**Principles:**
1. **DRY** - Don't Repeat Yourself
2. **KISS** - Keep It Simple, Stupid
3. **YAGNI** - You Aren't Gonna Need It
4. **Single Responsibility** - One function, one purpose

**Example:**
\`\`\`javascript
// Bad
function handleUserData(user) {
  // validate, save, send email, log
}

// Good
function validateUser(user) { }
function saveUser(user) { }
function sendWelcomeEmail(user) { }
\`\`\``
			},
			{
				title: 'Security Basics',
				content: `Protect your applications from common vulnerabilities.

**OWASP Top 10:**
1. Injection (SQL, XSS)
2. Broken Authentication
3. Sensitive Data Exposure
4. XML External Entities
5. Broken Access Control

**Best Practices:**
- Validate all input
- Use HTTPS
- Hash passwords (bcrypt)
- Implement rate limiting
- Keep dependencies updated
- Use environment variables for secrets`
			}
		]
	}
];

export type DocBlock =
	| { type: 'paragraph'; text: string }
	| { type: 'heading'; text: string }
	| { type: 'list'; items: string[] }
	| { type: 'code'; language: string; text: string };

export function parseDocContent(content: string): DocBlock[] {
	const blocks: DocBlock[] = [];
	const paragraph: string[] = [];
	const list: string[] = [];
	let code: string[] | null = null;
	let language = '';

	const flushParagraph = () => {
		if (paragraph.length === 0) return;
		blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
		paragraph.length = 0;
	};

	const flushList = () => {
		if (list.length === 0) return;
		blocks.push({ type: 'list', items: [...list] });
		list.length = 0;
	};

	for (const line of content.split('\n')) {
		const trimmed = line.trim();

		if (code) {
			if (trimmed.startsWith('```')) {
				blocks.push({ type: 'code', language, text: code.join('\n').trimEnd() });
				code = null;
				language = '';
			} else {
				code.push(line);
			}
			continue;
		}

		const fence = trimmed.match(/^```(\w*)/);
		if (fence) {
			flushParagraph();
			flushList();
			code = [];
			language = fence[1] ?? '';
			continue;
		}

		if (!trimmed) {
			flushParagraph();
			flushList();
			continue;
		}

		if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
			flushParagraph();
			list.push(trimmed.slice(2));
			continue;
		}

		if (/^\*\*.+\*\*$/.test(trimmed)) {
			flushParagraph();
			flushList();
			blocks.push({ type: 'heading', text: trimmed.slice(2, -2) });
			continue;
		}

		flushList();
		paragraph.push(trimmed);
	}

	flushParagraph();
	flushList();

	if (code && code.length > 0) {
		blocks.push({ type: 'code', language, text: code.join('\n').trimEnd() });
	}

	return blocks;
}
