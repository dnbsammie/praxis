export type NodeStatus = 'locked' | 'available' | 'in-progress' | 'completed' | 'mastered';
export type NodeType = 'language' | 'tool' | 'concept' | 'project';

export interface LessonConcept {
	title: string;
	content: string;
	code?: string;
}

export interface RustLesson {
	theory: {
		overview: string;
		concepts: LessonConcept[];
		keyPoints: string[];
	};
	exercise: {
		title: string;
		description: string;
		requirements: string[];
		hints: string[];
		setup: string;
	};
	solution: {
		code: string;
		explanation: string;
	};
}

export interface SkillNode {
	id: string;
	title: string;
	type: NodeType;
	description: string;
	dependencies: string[];
	phase: number;
	position: { x: number; y: number };
	estimatedTime: string;
	rustLesson?: RustLesson;
	challenge?: {
		title: string;
		instructions: string;
		starterCode: string;
		solution: string;
	};
}

export interface Phase {
	id: number;
	title: string;
	description: string;
	color: string;
	requiredForNext: number;
}

export const phases: Phase[] = [
	{
		id: 1,
		title: 'Foundations',
		description: 'Logic, CLI, Git, Basic Programming',
		color: 'var(--phase-1)',
		requiredForNext: 3
	},
	{
		id: 2,
		title: 'Core Development',
		description: 'Frontend, Backend basics',
		color: 'var(--phase-2)',
		requiredForNext: 4
	},
	{
		id: 3,
		title: 'Specialization',
		description: 'React, Node.js, Python',
		color: 'var(--phase-3)',
		requiredForNext: 3
	},
	{
		id: 4,
		title: 'Advanced Systems',
		description: 'Databases, APIs, DevOps',
		color: 'var(--phase-4)',
		requiredForNext: 3
	},
	{
		id: 5,
		title: 'Real-World Engineering',
		description: 'Scaling, Architecture, Production',
		color: 'var(--phase-5)',
		requiredForNext: 0
	}
];

export const skillNodes: SkillNode[] = [
	// Phase 1: Foundations
	{
		id: 'logic-basics',
		title: 'Logic & Algorithms',
		type: 'concept',
		description: 'Learn fundamental programming logic',
		dependencies: [],
		phase: 1,
		position: { x: 100, y: 50 },
		estimatedTime: '2 weeks',
		challenge: {
			title: 'FizzBuzz Challenge',
			instructions:
				'Write a program that prints numbers 1-100. For multiples of 3, print "Fizz". For multiples of 5, print "Buzz". For multiples of both, print "FizzBuzz".',
			starterCode: 'function fizzBuzz() {\n  // Your code here\n}',
			solution:
				'function fizzBuzz() {\n  for (let i = 1; i <= 100; i++) {\n    if (i % 15 === 0) console.log("FizzBuzz");\n    else if (i % 3 === 0) console.log("Fizz");\n    else if (i % 5 === 0) console.log("Buzz");\n    else console.log(i);\n  }\n}'
		}
	},
	{
		id: 'cli-basics',
		title: 'Command Line Interface',
		type: 'tool',
		description: 'Master terminal commands',
		dependencies: [],
		phase: 1,
		position: { x: 300, y: 50 },
		estimatedTime: '1 week',
		challenge: {
			title: 'CLI Navigation',
			instructions:
				'Use terminal commands to navigate directories, create files, and manage your filesystem.',
			starterCode:
				'# Try these commands:\n# pwd - print working directory\n# ls - list files\n# cd - change directory\n# mkdir - create directory',
			solution: '# Example workflow:\npwd\nls -la\nmkdir my-project\ncd my-project\ntouch README.md'
		}
	},
	{
		id: 'git-basics',
		title: 'Git Version Control',
		type: 'tool',
		description: 'Learn version control with Git',
		dependencies: ['cli-basics'],
		phase: 1,
		position: { x: 500, y: 50 },
		estimatedTime: '1 week',
		challenge: {
			title: 'Git Workflow',
			instructions: 'Initialize a repository, make commits, and push to remote.',
			starterCode: '# Initialize repository\ngit init',
			solution:
				'git init\ngit add .\ngit commit -m "Initial commit"\ngit branch -M main\ngit remote add origin <url>\ngit push -u origin main'
		}
	},
	{
		id: 'javascript-basics',
		title: 'JavaScript Fundamentals',
		type: 'language',
		description: 'Learn JavaScript basics',
		dependencies: ['logic-basics'],
		phase: 1,
		position: { x: 100, y: 200 },
		estimatedTime: '3 weeks',
		challenge: {
			title: 'Array Manipulation',
			instructions: 'Create functions to filter, map, and reduce arrays.',
			starterCode: 'const numbers = [1, 2, 3, 4, 5];\n// Double each number',
			solution:
				'const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\nconst sum = numbers.reduce((acc, n) => acc + n, 0);'
		}
	},
	{
		id: 'python-basics',
		title: 'Python Fundamentals',
		type: 'language',
		description: 'Learn Python programming',
		dependencies: ['logic-basics'],
		phase: 1,
		position: { x: 300, y: 200 },
		estimatedTime: '3 weeks'
	},

	// Phase 2: Core Development
	{
		id: 'html-css',
		title: 'HTML & CSS',
		type: 'language',
		description: 'Build web interfaces',
		dependencies: ['javascript-basics'],
		phase: 2,
		position: { x: 100, y: 350 },
		estimatedTime: '2 weeks',
		challenge: {
			title: 'Responsive Card',
			instructions: 'Create a responsive card component using HTML and CSS.',
			starterCode: '<div class="card">\n  <!-- Your content -->\n</div>',
			solution:
				'<div class="card">\n  <img src="image.jpg" alt="Card">\n  <h2>Title</h2>\n  <p>Description</p>\n</div>\n\n.card { padding: 1rem; border-radius: 8px; }'
		}
	},
	{
		id: 'rest-apis',
		title: 'REST API Basics',
		type: 'concept',
		description: 'Understand HTTP and APIs',
		dependencies: ['javascript-basics'],
		phase: 2,
		position: { x: 300, y: 350 },
		estimatedTime: '2 weeks'
	},
	{
		id: 'backend-basics',
		title: 'Backend Fundamentals',
		type: 'concept',
		description: 'Server-side programming',
		dependencies: ['rest-apis'],
		phase: 2,
		position: { x: 500, y: 350 },
		estimatedTime: '2 weeks'
	},
	{
		id: 'first-fullstack-app',
		title: 'Build Full-Stack App',
		type: 'project',
		description: 'Create your first full-stack application',
		dependencies: ['html-css', 'backend-basics'],
		phase: 2,
		position: { x: 300, y: 500 },
		estimatedTime: '3 weeks',
		challenge: {
			title: 'Todo App',
			instructions: 'Build a full-stack todo application with CRUD operations.',
			starterCode:
				'// Frontend\nfunction TodoApp() {\n  // Your code\n}\n\n// Backend\napp.get("/todos", (req, res) => {\n  // Your code\n});',
			solution: '// Complete implementation with frontend and backend'
		}
	},

	// Phase 3: Specialization
	{
		id: 'react',
		title: 'React',
		type: 'language',
		description: 'Modern frontend framework',
		dependencies: ['html-css', 'first-fullstack-app'],
		phase: 3,
		position: { x: 100, y: 650 },
		estimatedTime: '4 weeks'
	},
	{
		id: 'nodejs',
		title: 'Node.js',
		type: 'language',
		description: 'JavaScript runtime for backend',
		dependencies: ['backend-basics'],
		phase: 3,
		position: { x: 300, y: 650 },
		estimatedTime: '3 weeks'
	},
	{
		id: 'typescript',
		title: 'TypeScript',
		type: 'language',
		description: 'Type-safe JavaScript',
		dependencies: ['javascript-basics'],
		phase: 3,
		position: { x: 500, y: 650 },
		estimatedTime: '2 weeks'
	},
	{
		id: 'state-management',
		title: 'State Management',
		type: 'concept',
		description: 'Advanced state patterns',
		dependencies: ['react'],
		phase: 3,
		position: { x: 100, y: 800 },
		estimatedTime: '2 weeks'
	},

	// Phase 4: Advanced Systems
	{
		id: 'databases',
		title: 'SQL & NoSQL Databases',
		type: 'tool',
		description: 'Database design and queries',
		dependencies: ['nodejs', 'backend-basics'],
		phase: 4,
		position: { x: 100, y: 950 },
		estimatedTime: '3 weeks'
	},
	{
		id: 'docker',
		title: 'Docker & Containers',
		type: 'tool',
		description: 'Containerization basics',
		dependencies: ['nodejs'],
		phase: 4,
		position: { x: 300, y: 950 },
		estimatedTime: '2 weeks'
	},
	{
		id: 'ci-cd',
		title: 'CI/CD Pipelines',
		type: 'tool',
		description: 'Automated deployment',
		dependencies: ['git-basics', 'docker'],
		phase: 4,
		position: { x: 500, y: 950 },
		estimatedTime: '2 weeks'
	},
	{
		id: 'cloud-deploy',
		title: 'Cloud Deployment',
		type: 'project',
		description: 'Deploy to production',
		dependencies: ['docker', 'ci-cd'],
		phase: 4,
		position: { x: 300, y: 1100 },
		estimatedTime: '2 weeks'
	},

	// Phase 5: Real-World Engineering
	{
		id: 'system-design',
		title: 'System Design',
		type: 'concept',
		description: 'Architecture patterns',
		dependencies: ['databases', 'cloud-deploy'],
		phase: 5,
		position: { x: 100, y: 1250 },
		estimatedTime: '4 weeks'
	},
	{
		id: 'scaling',
		title: 'Scaling & Performance',
		type: 'concept',
		description: 'Optimize for scale',
		dependencies: ['system-design'],
		phase: 5,
		position: { x: 300, y: 1250 },
		estimatedTime: '3 weeks'
	},
	{
		id: 'security',
		title: 'Security Best Practices',
		type: 'concept',
		description: 'Secure applications',
		dependencies: ['cloud-deploy'],
		phase: 5,
		position: { x: 500, y: 1250 },
		estimatedTime: '3 weeks'
	},
	{
		id: 'production-app',
		title: 'Production Application',
		type: 'project',
		description: 'Build and deploy a production-grade app',
		dependencies: ['system-design', 'scaling', 'security'],
		phase: 5,
		position: { x: 300, y: 1400 },
		estimatedTime: '8 weeks'
	},

	// Rust Specialization Path
	{
		id: 'rust-basics',
		title: 'Rust Basics',
		type: 'language',
		description: 'Variables, types, control flow, and functions in Rust',
		dependencies: ['logic-basics', 'cli-basics'],
		phase: 3,
		position: { x: 720, y: 50 },
		estimatedTime: '3 weeks',
		rustLesson: {
			theory: {
				overview:
					'Rust is a systems programming language focused on three goals: safety, speed, and concurrency. Unlike C/C++, Rust guarantees memory safety without a garbage collector, using its unique ownership system. Rust is used for web backends (via Axum/Actix), WebAssembly, embedded systems, and command-line tools.',
				concepts: [
					{
						title: 'Variables and Mutability',
						content:
							'In Rust, variables are immutable by default. Use `let` to declare them. To make a variable mutable, use `let mut`. Rust also supports shadowing — you can declare a new variable with the same name, transforming the value.',
						code: `let x = 5;          // immutable
let mut y = 10;     // mutable
y += 1;

// Shadowing
let x = x + 1;     // x is now 6 (new binding)
let x = x * 2;     // x is now 12`
					},
					{
						title: 'Scalar and Compound Types',
						content:
							'Rust is statically typed. Scalar types are integers (i8–i128, u8–u128, isize, usize), floats (f32, f64), booleans, and chars. Compound types are tuples and arrays. Tuples group heterogeneous types; arrays hold a fixed number of same-type elements.',
						code: `// Integers and floats
let age: u32 = 30;
let temperature: f64 = 36.6;

// Boolean
let is_active: bool = true;

// Char (Unicode scalar value)
let letter: char = 'Z';

// Tuple
let point: (i32, i32, i32) = (10, 20, 30);
let (x, y, z) = point;   // destructuring
println!("{}", point.0);  // access by index

// Array (fixed size)
let scores: [u32; 3] = [95, 87, 73];
println!("{}", scores[1]); // 87`
					},
					{
						title: 'Functions',
						content:
							'Functions are declared with `fn`. Rust uses snake_case for function names. The last expression in a function body is its return value — no `return` keyword needed (though it works). Type annotations on parameters and return type are mandatory.',
						code: `fn add(a: i32, b: i32) -> i32 {
    a + b  // no semicolon = expression = return value
}

fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn main() {
    let result = add(3, 4);  // 7
    greet("Rustacean");
}`
					},
					{
						title: 'Control Flow',
						content:
							'`if` in Rust is an expression, so it can return a value. Loops come in three forms: `loop` (infinite, break to exit), `while` (condition-based), and `for` (range or iterator-based). The `for` loop is the idiomatic way to iterate.',
						code: `// if as expression
let number = 7;
let description = if number % 2 == 0 { "even" } else { "odd" };

// loop with return value
let mut counter = 0;
let result = loop {
    counter += 1;
    if counter == 10 { break counter * 2; }
};

// for with range
for i in 1..=5 {
    print!("{} ", i); // 1 2 3 4 5
}

// for over a collection
let names = vec!["Alice", "Bob", "Carol"];
for name in &names {
    println!("{}", name);
}`
					}
				],
				keyPoints: [
					'Variables are immutable by default; use `mut` to allow mutation',
					'Rust is statically typed — the compiler infers types where possible',
					'Functions return the last expression (no semicolon) without needing `return`',
					'`if` is an expression and can be used on the right side of `let`',
					'Prefer `for` loops with iterators over index-based loops',
					'Install Rust via rustup: https://rustup.rs — it manages toolchains and gives you `cargo`'
				]
			},
			exercise: {
				title: 'Temperature Converter CLI',
				description:
					'Write a command-line Rust program that converts temperatures between Celsius, Fahrenheit, and Kelvin. The program should accept two arguments: a numeric temperature and the source scale (C, F, or K), then print all three conversions.',
				requirements: [
					'Create a new project with `cargo new temp-converter`',
					'Read `std::env::args()` to get the temperature value and scale from command line',
					'Implement three pure conversion functions: `celsius_to_fahrenheit`, `fahrenheit_to_celsius`, and helper functions for Kelvin',
					'Use a `match` expression to branch on the source scale (C, F, K)',
					'Print all three representations formatted to 2 decimal places using `{:.2}`',
					'Print a helpful usage message if arguments are invalid or missing'
				],
				hints: [
					'Use `let args: Vec<String> = std::env::args().collect();` to capture CLI arguments',
					'Parse the string to a float with `.parse::<f64>().expect("...")`',
					'Kelvin = Celsius + 273.15',
					'Fahrenheit = Celsius × 9/5 + 32',
					'Match on `args[2].as_str()` to compare against "C", "F", "K"'
				],
				setup:
					'Install Rust via https://rustup.rs — run `rustup update stable`. Create the project with `cargo new temp-converter && cd temp-converter`. Edit `src/main.rs`, then run with `cargo run -- 100 C`.'
			},
			solution: {
				code: `use std::env;

fn celsius_to_fahrenheit(c: f64) -> f64 {
    c * 9.0 / 5.0 + 32.0
}

fn fahrenheit_to_celsius(f: f64) -> f64 {
    (f - 32.0) * 5.0 / 9.0
}

fn celsius_to_kelvin(c: f64) -> f64 {
    c + 273.15
}

fn main() {
    let args: Vec<String> = env::args().collect();

    if args.len() != 3 {
        eprintln!("Usage: {} <temperature> <C|F|K>", args[0]);
        std::process::exit(1);
    }

    let value: f64 = args[1].parse().expect("Temperature must be a number");
    let scale = args[2].to_uppercase();

    let (celsius, fahrenheit, kelvin) = match scale.as_str() {
        "C" => {
            let f = celsius_to_fahrenheit(value);
            let k = celsius_to_kelvin(value);
            (value, f, k)
        }
        "F" => {
            let c = fahrenheit_to_celsius(value);
            let k = celsius_to_kelvin(c);
            (c, value, k)
        }
        "K" => {
            let c = value - 273.15;
            let f = celsius_to_fahrenheit(c);
            (c, f, value)
        }
        _ => {
            eprintln!("Unknown scale '{}'. Use C, F, or K.", scale);
            std::process::exit(1);
        }
    };

    println!("Celsius:    {:.2} °C", celsius);
    println!("Fahrenheit: {:.2} °F", fahrenheit);
    println!("Kelvin:     {:.2} K", kelvin);
}`,
				explanation:
					'We read CLI args with `std::env::args()` and collect into a `Vec<String>`. The value is parsed to `f64` with `.parse()`. A `match` on the scale string selects the conversion path and computes all three values. Formatting with `{:.2}` gives two decimal places. `eprintln!` and `std::process::exit(1)` handle error cases gracefully.'
			}
		}
	},

	{
		id: 'rust-ownership',
		title: 'Ownership & Borrowing',
		type: 'concept',
		description: "Rust's unique memory model: ownership, moves, references, and lifetimes",
		dependencies: ['rust-basics'],
		phase: 3,
		position: { x: 720, y: 200 },
		estimatedTime: '2 weeks',
		rustLesson: {
			theory: {
				overview:
					"Ownership is Rust's most distinctive feature and the foundation of its memory safety guarantees. Instead of a garbage collector, Rust uses a compile-time ownership system with three rules: each value has one owner, ownership can be transferred (moved), and values are dropped when their owner goes out of scope. Borrowing allows temporary access through references without transferring ownership.",
				concepts: [
					{
						title: 'Ownership Rules',
						content:
							'Every value in Rust has a single owner. When the owner goes out of scope, the value is dropped (memory freed). Assignment of heap-allocated types (like `String`) moves ownership — the original binding becomes invalid. Types that implement the `Copy` trait (integers, booleans, floats, chars, tuples of Copy types) are copied instead.',
						code: `let s1 = String::from("hello");
let s2 = s1;  // s1 is MOVED into s2
// println!("{}", s1);  // ERROR: s1 no longer valid

// Clone to keep s1
let s3 = String::from("world");
let s4 = s3.clone();  // deep copy — both valid

// Copy types are duplicated automatically
let x = 5;
let y = x;  // x is copied, both valid
println!("{} {}", x, y);`
					},
					{
						title: 'References and Borrowing',
						content:
							'A reference (`&T`) lets you borrow a value without taking ownership. References are immutable by default. You can have any number of immutable references simultaneously, OR exactly one mutable reference (`&mut T`) — never both at the same time. This prevents data races at compile time.',
						code: `fn length(s: &String) -> usize {
    s.len()  // borrowed, not moved
}

let s = String::from("hello");
let len = length(&s);       // pass reference
println!("{} has {} chars", s, len);  // s still valid

// Mutable reference
fn append(s: &mut String) {
    s.push_str(", world");
}

let mut t = String::from("hello");
append(&mut t);
println!("{}", t);  // "hello, world"`
					},
					{
						title: 'The Borrow Checker',
						content:
							"The borrow checker enforces ownership rules at compile time. A reference must never outlive its owner (no dangling pointers). Rust's lifetime annotations (`'a`) make these constraints explicit when the compiler cannot infer them.",
						code: `// This fails to compile:
// fn dangle() -> &String {
//     let s = String::from("hello");
//     &s  // ERROR: s dropped here, reference dangles
// }

// Return the String itself instead
fn no_dangle() -> String {
    let s = String::from("hello");
    s  // ownership moved to caller — valid
}

// Lifetime annotation (advanced)
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`
					},
					{
						title: 'String Slices',
						content:
							'A string slice (`&str`) is a reference to part of a `String`. It is a fat pointer (pointer + length). String literals are `&str` — they live in the binary. Using `&str` in function signatures makes functions more flexible, accepting both `&String` and `&str`.',
						code: `let s = String::from("hello world");

// Slices reference a range
let hello = &s[0..5];   // "hello"
let world = &s[6..11];  // "world"

// Prefer &str in function signatures
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &byte) in bytes.iter().enumerate() {
        if byte == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}

println!("{}", first_word("hello world")); // "hello"`
					}
				],
				keyPoints: [
					'Each value has exactly one owner at any time',
					'Assignment of heap types moves ownership; the old binding becomes invalid',
					'Use `.clone()` for an explicit deep copy when you need both values',
					'References (`&T`) borrow without owning; `&mut T` borrows mutably',
					'Multiple `&T` references are fine; only one `&mut T` can exist at a time',
					'The borrow checker enforces these rules at compile time — no runtime overhead'
				]
			},
			exercise: {
				title: 'String Processing Library',
				description:
					'Create a Rust library crate (no `main`) with functions that work with string slices to avoid unnecessary allocations. The functions must all use references correctly.',
				requirements: [
					'Create a new library project with `cargo new --lib string-utils`',
					'Write `word_count(text: &str) -> usize` that returns the number of words',
					'Write `most_frequent_char(text: &str) -> Option<char>` using a `HashMap` to count occurrences',
					'Write `truncate(text: &str, max_len: usize) -> &str` that returns a slice of at most `max_len` chars',
					'Write a `#[cfg(test)]` module with `#[test]` functions covering edge cases (empty string, single word, Unicode characters)',
					'Run tests with `cargo test` — all must pass'
				],
				hints: [
					'Use `text.split_whitespace().count()` for word counting',
					'Import HashMap with `use std::collections::HashMap;`',
					'For `most_frequent_char`, iterate with `text.chars()` and update a `HashMap<char, usize>` counter',
					'For `truncate`, use `text.char_indices()` to find byte boundaries safely',
					'Return `None` from `most_frequent_char` when input is empty'
				],
				setup:
					'Run `cargo new --lib string-utils && cd string-utils`. Edit `src/lib.rs`. Run `cargo test` to execute tests. No external dependencies required.'
			},
			solution: {
				code: `use std::collections::HashMap;

pub fn word_count(text: &str) -> usize {
    text.split_whitespace().count()
}

pub fn most_frequent_char(text: &str) -> Option<char> {
    if text.is_empty() {
        return None;
    }
    let mut counts: HashMap<char, usize> = HashMap::new();
    for ch in text.chars() {
        if !ch.is_whitespace() {
            *counts.entry(ch).or_insert(0) += 1;
        }
    }
    counts.into_iter().max_by_key(|(_, count)| *count).map(|(ch, _)| ch)
}

pub fn truncate(text: &str, max_len: usize) -> &str {
    if max_len == 0 {
        return &text[..0];
    }
    match text.char_indices().nth(max_len) {
        Some((byte_idx, _)) => &text[..byte_idx],
        None => text,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_word_count() {
        assert_eq!(word_count("hello world"), 2);
        assert_eq!(word_count(""), 0);
        assert_eq!(word_count("  spaces  everywhere  "), 2);
    }

    #[test]
    fn test_most_frequent_char() {
        assert_eq!(most_frequent_char(""), None);
        assert_eq!(most_frequent_char("aaab"), Some('a'));
    }

    #[test]
    fn test_truncate() {
        assert_eq!(truncate("hello", 3), "hel");
        assert_eq!(truncate("hello", 10), "hello");
        assert_eq!(truncate("", 5), "");
    }
}`,
				explanation:
					'`word_count` delegates to `split_whitespace` — cleaner than manual iteration. `most_frequent_char` uses `entry().or_insert(0)` to build the frequency map without checking for key existence manually. `truncate` uses `char_indices()` to find byte boundaries because UTF-8 chars vary in byte width — slicing at a char boundary is crucial for correctness. The `map()` at the end of `most_frequent_char` transforms the `Option<(char, usize)>` into `Option<char>`.'
			}
		}
	},

	{
		id: 'rust-structs-enums',
		title: 'Structs & Enums',
		type: 'concept',
		description: 'Custom data types, methods, enums, and pattern matching',
		dependencies: ['rust-ownership'],
		phase: 4,
		position: { x: 720, y: 350 },
		estimatedTime: '2 weeks',
		rustLesson: {
			theory: {
				overview:
					"Structs and enums are Rust's primary tools for creating custom types. Structs group related data; enums represent a value that can be one of several variants. Together with `match`, they form the backbone of idiomatic Rust data modelling — replacing class hierarchies with composable, algebraic data types.",
				concepts: [
					{
						title: 'Defining and Using Structs',
						content:
							'Structs define named fields. Use struct update syntax (`..other`) to create a new instance from an existing one. Tuple structs have positional fields. Unit structs (no fields) are useful for implementing traits with no data.',
						code: `#[derive(Debug, Clone)]
struct Point {
    x: f64,
    y: f64,
}

// Struct update syntax
let origin = Point { x: 0.0, y: 0.0 };
let p = Point { x: 3.0, ..origin };  // y from origin

// Tuple struct
struct Meters(f64);
let dist = Meters(42.0);
println!("{}", dist.0);`
					},
					{
						title: 'Methods with impl',
						content:
							'Methods are defined in `impl` blocks. `&self` for read-only methods, `&mut self` for mutation, `self` to consume. Associated functions (no `self`) act like static methods — `new()` is the conventional constructor.',
						code: `impl Point {
    // associated function (constructor)
    fn new(x: f64, y: f64) -> Self {
        Self { x, y }
    }

    // method
    fn distance(&self, other: &Point) -> f64 {
        ((self.x - other.x).powi(2) + (self.y - other.y).powi(2)).sqrt()
    }

    // mutable method
    fn translate(&mut self, dx: f64, dy: f64) {
        self.x += dx;
        self.y += dy;
    }
}

let p = Point::new(3.0, 4.0);
println!("{:.2}", p.distance(&Point::new(0.0, 0.0))); // 5.00`
					},
					{
						title: 'Enums',
						content:
							"Rust enums are algebraic data types — each variant can carry different data. The standard library's `Option<T>` and `Result<T, E>` are enums. Use `#[derive(Debug)]` to print them.",
						code: `#[derive(Debug)]
enum Shape {
    Circle(f64),           // radius
    Rectangle(f64, f64),   // width, height
    Triangle { base: f64, height: f64 },
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(r) => std::f64::consts::PI * r * r,
            Shape::Rectangle(w, h) => w * h,
            Shape::Triangle { base, height } => 0.5 * base * height,
        }
    }
}

let s = Shape::Circle(5.0);
println!("Area: {:.2}", s.area()); // 78.54`
					},
					{
						title: 'Pattern Matching',
						content:
							'`match` exhaustively checks all variants — the compiler errors if any case is missed. Use `_` as a catch-all. `if let` is syntactic sugar for matching a single variant. Patterns can also destructure, bind, and use guards.',
						code: `let coin = "dime";
let cents = match coin {
    "penny"   => 1,
    "nickel"  => 5,
    "dime"    => 10,
    "quarter" => 25,
    other     => {
        println!("Unknown coin: {}", other);
        0
    }
};

// if let — when you only care about one variant
let some_value: Option<i32> = Some(42);
if let Some(v) = some_value {
    println!("Got: {}", v);
}

// while let
let mut stack = vec![1, 2, 3];
while let Some(top) = stack.pop() {
    println!("{}", top);
}`
					}
				],
				keyPoints: [
					'Structs group named data; implement methods in `impl` blocks',
					'`Self` in an `impl` block refers to the implementing type',
					'Enums can carry data per variant — making illegal states unrepresentable',
					'`match` is exhaustive: all variants must be handled',
					'`Option<T>` and `Result<T, E>` are enums — learn their methods (`.unwrap()`, `.is_some()`, `.map()`, etc.)',
					'`#[derive(Debug, Clone, PartialEq)]` automatically implements common traits'
				]
			},
			exercise: {
				title: 'Bank Account System',
				description:
					'Model a simple bank account using a struct and an enum for transaction types. The program should maintain a transaction history and produce a formatted account statement.',
				requirements: [
					'Create a `Transaction` enum with `Deposit(f64)`, `Withdrawal(f64)`, and `Transfer { to: String, amount: f64 }` variants',
					'Create an `Account` struct with `owner: String`, `balance: f64`, and `history: Vec<Transaction>`',
					'Implement `Account::new(owner: &str, initial_balance: f64) -> Account`',
					'Implement `deposit`, `withdraw` (returns `Result<(), String>` — error if insufficient funds), and `transfer`',
					'Implement `print_statement(&self)` that prints each transaction using `match`',
					'Write a `main` that creates an account, makes several transactions, and prints the statement'
				],
				hints: [
					'Store `Transaction` in `history` with `self.history.push(...)` before updating balance',
					'Derive `Debug` on your enum and struct for easy printing during development',
					'Use `format!("Insufficient funds: balance is {:.2}", self.balance)` for the error string',
					'In `print_statement`, iterate with `for tx in &self.history` to borrow the vec'
				],
				setup:
					'Create with `cargo new bank-account && cd bank-account`. All code lives in `src/main.rs`. Run with `cargo run`.'
			},
			solution: {
				code: `#[derive(Debug)]
enum Transaction {
    Deposit(f64),
    Withdrawal(f64),
    Transfer { to: String, amount: f64 },
}

#[derive(Debug)]
struct Account {
    owner: String,
    balance: f64,
    history: Vec<Transaction>,
}

impl Account {
    fn new(owner: &str, initial_balance: f64) -> Self {
        Self {
            owner: owner.to_string(),
            balance: initial_balance,
            history: Vec::new(),
        }
    }

    fn deposit(&mut self, amount: f64) {
        self.history.push(Transaction::Deposit(amount));
        self.balance += amount;
    }

    fn withdraw(&mut self, amount: f64) -> Result<(), String> {
        if amount > self.balance {
            return Err(format!(
                "Insufficient funds: balance is {:.2}, requested {:.2}",
                self.balance, amount
            ));
        }
        self.history.push(Transaction::Withdrawal(amount));
        self.balance -= amount;
        Ok(())
    }

    fn transfer(&mut self, to: &str, amount: f64) -> Result<(), String> {
        if amount > self.balance {
            return Err(format!("Insufficient funds for transfer"));
        }
        self.history.push(Transaction::Transfer {
            to: to.to_string(),
            amount,
        });
        self.balance -= amount;
        Ok(())
    }

    fn print_statement(&self) {
        println!("=== Statement for {} ===", self.owner);
        for tx in &self.history {
            match tx {
                Transaction::Deposit(amt) => println!("  + Deposit:     {:.2}", amt),
                Transaction::Withdrawal(amt) => println!("  - Withdrawal:  {:.2}", amt),
                Transaction::Transfer { to, amount } => {
                    println!("  → Transfer to {}: {:.2}", to, amount)
                }
            }
        }
        println!("  Current balance: {:.2}", self.balance);
    }
}

fn main() {
    let mut account = Account::new("Alice", 1000.0);
    account.deposit(250.0);
    account.withdraw(100.0).expect("Withdrawal failed");
    account.transfer("Bob", 300.0).expect("Transfer failed");

    if let Err(e) = account.withdraw(2000.0) {
        println!("Error: {}", e);
    }

    account.print_statement();
}`,
				explanation:
					'The `Transaction` enum with mixed variant types (tuple vs. struct syntax) demonstrates Rust ADTs. Returning `Result<(), String>` from `withdraw` forces callers to handle the error case — no silent failures. The `print_statement` method borrows the history with `&self.history` to avoid consuming the vec. Using `.expect()` in `main` for "should never fail" calls and `if let Err(e)` for intentionally testing error cases shows idiomatic error handling.'
			}
		}
	},

	{
		id: 'rust-error-handling',
		title: 'Error Handling',
		type: 'concept',
		description: 'Result, Option, custom errors, and the ? operator',
		dependencies: ['rust-structs-enums'],
		phase: 4,
		position: { x: 720, y: 500 },
		estimatedTime: '1 week',
		rustLesson: {
			theory: {
				overview:
					'Rust has no exceptions. Errors are values — either `Result<T, E>` for recoverable errors or `panic!` for unrecoverable ones. This forces explicit error handling at the type level, making error paths visible and impossible to accidentally ignore. The `?` operator is syntactic sugar that propagates errors up the call stack ergonomically.',
				concepts: [
					{
						title: 'Result<T, E> and Option<T>',
						content:
							'`Result<T, E>` is the standard return type for operations that can fail. `Ok(value)` holds the success value; `Err(error)` holds the error. `Option<T>` represents an optional value — `Some(value)` or `None`. Both are enums in `std::prelude` so they are always in scope.',
						code: `use std::num::ParseIntError;

fn parse_age(s: &str) -> Result<u8, ParseIntError> {
    let n: i32 = s.parse()?;
    if n < 0 || n > 150 {
        // ? works with compatible error types
        return Err("0".parse::<u8>().unwrap_err()); // illustrative
    }
    Ok(n as u8)
}

// Option<T>
fn find_first_even(numbers: &[i32]) -> Option<i32> {
    numbers.iter().find(|&&n| n % 2 == 0).copied()
}

println!("{:?}", find_first_even(&[1, 3, 4, 7])); // Some(4)
println!("{:?}", find_first_even(&[1, 3, 5]));     // None`
					},
					{
						title: 'The ? Operator',
						content:
							'The `?` operator placed after a `Result` or `Option` expression either unwraps the `Ok`/`Some` value, or returns early with `Err`/`None`. It also calls `.into()` to convert error types. It can only be used in functions that return `Result` or `Option`.',
						code: `use std::fs;
use std::io;

fn read_username() -> Result<String, io::Error> {
    // Without ?
    // let mut f = match fs::read_to_string("username.txt") {
    //     Ok(s) => s,
    //     Err(e) => return Err(e),
    // };

    // With ? — equivalent but concise
    let username = fs::read_to_string("username.txt")?;
    Ok(username.trim().to_string())
}

// Chain multiple ?
fn process() -> Result<(), io::Error> {
    let data = fs::read_to_string("input.txt")?;
    fs::write("output.txt", data.to_uppercase())?;
    Ok(())
}`
					},
					{
						title: 'Custom Error Types',
						content:
							'Define your own error enum to represent all failure modes of a module. Implement `std::fmt::Display` for human-readable messages and `std::error::Error` to integrate with the ecosystem. The `thiserror` crate automates this boilerplate.',
						code: `use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum AppError {
    Io(std::io::Error),
    Parse(ParseIntError),
    InvalidInput(String),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::Io(e) => write!(f, "I/O error: {}", e),
            AppError::Parse(e) => write!(f, "Parse error: {}", e),
            AppError::InvalidInput(msg) => write!(f, "Invalid input: {}", msg),
        }
    }
}

impl From<std::io::Error> for AppError {
    fn from(e: std::io::Error) -> Self { AppError::Io(e) }
}

impl From<ParseIntError> for AppError {
    fn from(e: ParseIntError) -> Self { AppError::Parse(e) }
}

fn run() -> Result<(), AppError> {
    let content = std::fs::read_to_string("data.txt")?;  // auto-converts io::Error
    let n: i32 = content.trim().parse()?;                 // auto-converts ParseIntError
    if n < 0 { return Err(AppError::InvalidInput("negative number".into())); }
    Ok(())
}`
					},
					{
						title: 'Combinators on Result and Option',
						content:
							'Both `Result` and `Option` have rich combinator methods that enable functional-style chaining without explicit `match`. Key methods: `.map()`, `.map_err()`, `.and_then()`, `.or_else()`, `.unwrap_or()`, `.unwrap_or_else()`.',
						code: `let s = "42";

// map: transform Ok value
let doubled: Result<i32, _> = s.parse::<i32>().map(|n| n * 2);

// and_then: chain fallible operations
let result = s.parse::<i32>()
    .and_then(|n| if n > 0 { Ok(n) } else { Err("0".parse::<i32>().unwrap_err()) });

// unwrap_or: provide fallback
let n: i32 = "not a number".parse().unwrap_or(0);

// Option combinators
let names = vec!["Alice", "Bob"];
let upper = names.first().map(|s| s.to_uppercase()); // Some("ALICE")`
					}
				],
				keyPoints: [
					'Never use `.unwrap()` in production code — use `?` or handle the error explicitly',
					'`?` can only be used inside functions returning `Result<_, E>` or `Option<T>`',
					'Implement `From<OtherError>` to enable automatic conversion with `?`',
					'Prefer custom error enums over `Box<dyn Error>` for clarity in libraries',
					'`panic!` and `.expect()` are for programmer errors (bugs), not user errors',
					'The `thiserror` crate eliminates boilerplate for custom error types'
				]
			},
			exercise: {
				title: 'INI Config File Parser',
				description:
					'Write a Rust program that reads a simple `.ini` configuration file and provides typed access to its values, with meaningful error handling at every stage.',
				requirements: [
					'Define a `ConfigError` enum with variants: `Io(std::io::Error)`, `MissingSection(String)`, `MissingKey(String)`, `ParseError(String)`',
					'Implement `Display` for `ConfigError` and `From<io::Error>` for it',
					'Use a `HashMap<String, HashMap<String, String>>` to represent sections and key-value pairs',
					'Write `parse_config(path: &str) -> Result<Config, ConfigError>` that reads the file and parses `[Section]` headers and `key = value` lines',
					'Write `get_int(section, key) -> Result<i64, ConfigError>` and `get_str(section, key) -> Result<&str, ConfigError>`',
					'Create a sample `config.ini` and parse it in `main`, printing each value with proper error handling via `?`'
				],
				hints: [
					'Use `BufReader` and `lines()` to iterate over file lines without loading everything into memory',
					'Check if a line starts with `[` to detect section headers; strip brackets with `trim_matches`',
					"Split on the first `=` with `line.splitn(2, '=')`",
					'Implement `From<io::Error> for ConfigError` so `?` converts I/O errors automatically'
				],
				setup:
					'Create `cargo new config-parser`. Add a `config.ini` file in the project root. All logic in `src/main.rs`. Run with `cargo run`.'
			},
			solution: {
				code: `use std::collections::HashMap;
use std::fmt;
use std::fs::File;
use std::io::{self, BufRead, BufReader};

#[derive(Debug)]
enum ConfigError {
    Io(io::Error),
    MissingSection(String),
    MissingKey(String),
    ParseError(String),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ConfigError::Io(e) => write!(f, "I/O error: {}", e),
            ConfigError::MissingSection(s) => write!(f, "Missing section: [{}]", s),
            ConfigError::MissingKey(k) => write!(f, "Missing key: {}", k),
            ConfigError::ParseError(s) => write!(f, "Parse error: {}", s),
        }
    }
}

impl From<io::Error> for ConfigError {
    fn from(e: io::Error) -> Self {
        ConfigError::Io(e)
    }
}

struct Config {
    sections: HashMap<String, HashMap<String, String>>,
}

impl Config {
    fn get_str(&self, section: &str, key: &str) -> Result<&str, ConfigError> {
        self.sections
            .get(section)
            .ok_or_else(|| ConfigError::MissingSection(section.to_string()))?
            .get(key)
            .map(String::as_str)
            .ok_or_else(|| ConfigError::MissingKey(format!("{}.{}", section, key)))
    }

    fn get_int(&self, section: &str, key: &str) -> Result<i64, ConfigError> {
        let val = self.get_str(section, key)?;
        val.parse::<i64>().map_err(|_| {
            ConfigError::ParseError(format!("'{}' is not an integer", val))
        })
    }
}

fn parse_config(path: &str) -> Result<Config, ConfigError> {
    let file = File::open(path)?;
    let reader = BufReader::new(file);

    let mut sections: HashMap<String, HashMap<String, String>> = HashMap::new();
    let mut current_section = String::new();

    for line in reader.lines() {
        let line = line?;
        let line = line.trim();

        if line.is_empty() || line.starts_with(';') {
            continue;
        }

        if line.starts_with('[') {
            current_section = line.trim_matches(|c| c == '[' || c == ']').to_string();
            sections.entry(current_section.clone()).or_default();
        } else if let Some((key, value)) = line.splitn(2, '=').collect::<Vec<_>>().split_first().and_then(|(k, rest)| {
            rest.first().map(|v| (k.trim(), v.trim()))
        }) {
            sections
                .entry(current_section.clone())
                .or_default()
                .insert(key.to_string(), value.to_string());
        }
    }

    Ok(Config { sections })
}

fn main() -> Result<(), ConfigError> {
    // Create sample config
    std::fs::write("config.ini",
        "[database]\nhost = localhost\nport = 5432\nname = mydb\n\n[server]\nport = 8080\ndebug = true\n"
    )?;

    let config = parse_config("config.ini")?;

    let host = config.get_str("database", "host")?;
    let db_port = config.get_int("database", "port")?;
    let server_port = config.get_int("server", "port")?;

    println!("DB host: {}", host);
    println!("DB port: {}", db_port);
    println!("Server port: {}", server_port);

    Ok(())
}`,
				explanation:
					"The `ConfigError` enum captures every failure mode. Implementing `From<io::Error>` means `?` auto-converts file I/O errors. `main` returns `Result<(), ConfigError>` — when you do this, Rust's runtime prints the error and exits with code 1 on failure, making it a clean entry point. The `get_str` chain uses `.ok_or_else()` (lazy — only allocates the error string if needed) to convert `Option` to `Result`. BufReader reads line-by-line, avoiding loading the entire file into memory."
			}
		}
	},

	{
		id: 'rust-traits-generics',
		title: 'Traits & Generics',
		type: 'concept',
		description: 'Polymorphism via traits, generic code, and trait objects',
		dependencies: ['rust-error-handling'],
		phase: 5,
		position: { x: 720, y: 650 },
		estimatedTime: '2 weeks',
		rustLesson: {
			theory: {
				overview:
					"Traits define shared behavior — similar to interfaces in other languages, but more powerful. Generics allow code to work with multiple types while preserving type safety. Together they are Rust's answer to polymorphism, without the runtime cost of virtual dispatch (unless you explicitly opt in with trait objects).",
				concepts: [
					{
						title: 'Defining and Implementing Traits',
						content:
							'A trait defines method signatures (and optionally default implementations). Types implement traits with `impl TraitName for Type`. Rust requires you to bring a trait into scope with `use` to call its methods.',
						code: `trait Summarize {
    fn summary(&self) -> String;

    // default implementation
    fn preview(&self) -> String {
        format!("{}...", &self.summary()[..50.min(self.summary().len())])
    }
}

struct Article {
    title: String,
    content: String,
}

impl Summarize for Article {
    fn summary(&self) -> String {
        format!("{}: {}", self.title, self.content)
    }
}

let a = Article { title: "Rust".into(), content: "is great".into() };
println!("{}", a.summary());`
					},
					{
						title: 'Trait Bounds on Generic Functions',
						content:
							'Generics use `<T: TraitName>` or `where T: TraitName` to constrain what types can be passed. Multiple bounds use `+`. At compile time, Rust generates specialized code for each concrete type — zero-cost abstraction (monomorphization).',
						code: `use std::fmt::Display;

// Trait bound syntax
fn print_largest<T: PartialOrd + Display>(list: &[T]) {
    let mut largest = &list[0];
    for item in list {
        if item > largest { largest = item; }
    }
    println!("Largest: {}", largest);
}

// where clause (cleaner for complex bounds)
fn compare_and_display<T, U>(t: &T, u: &U)
where
    T: Display + PartialOrd,
    U: Display,
{
    println!("t={}, u={}", t, u);
}

print_largest(&[10, 30, 5, 90, 25]);   // Largest: 90
print_largest(&["apple", "mango"]);    // Largest: mango`
					},
					{
						title: 'Generic Structs and impl Blocks',
						content:
							'Structs and enums can be generic. `impl<T>` blocks implement methods for all type parameters; you can also add bounds to specialize methods.',
						code: `#[derive(Debug)]
struct Pair<T> {
    first: T,
    second: T,
}

impl<T> Pair<T> {
    fn new(first: T, second: T) -> Self {
        Self { first, second }
    }
}

// Specialize: only available when T: Display + PartialOrd
impl<T: Display + PartialOrd> Pair<T> {
    fn larger(&self) -> &T {
        if self.first > self.second { &self.first } else { &self.second }
    }
}

let p = Pair::new(5, 10);
println!("{}", p.larger()); // 10`
					},
					{
						title: 'Trait Objects (Dynamic Dispatch)',
						content:
							'When the concrete type is not known at compile time, use a trait object `&dyn Trait` or `Box<dyn Trait>`. This enables heterogeneous collections. Unlike generics (monomorphization), trait objects use a vtable — there is a small runtime cost.',
						code: `trait Draw {
    fn draw(&self);
}

struct Circle { radius: f64 }
struct Square { side: f64 }

impl Draw for Circle {
    fn draw(&self) { println!("Circle(r={})", self.radius); }
}
impl Draw for Square {
    fn draw(&self) { println!("Square(s={})", self.side); }
}

// Heterogeneous collection via trait objects
let shapes: Vec<Box<dyn Draw>> = vec![
    Box::new(Circle { radius: 5.0 }),
    Box::new(Square { side: 3.0 }),
];

for shape in &shapes {
    shape.draw();
}`
					}
				],
				keyPoints: [
					'Traits decouple behavior from data — a type can implement many traits',
					'Generic functions are monomorphized: zero runtime cost, larger binary',
					'Trait objects (`dyn Trait`) enable dynamic dispatch and heterogeneous collections',
					'Standard library traits to know: `Display`, `Debug`, `Clone`, `Iterator`, `From`, `Into`',
					'`impl Trait` in function signatures is shorthand for trait bounds: `fn f(x: impl Display)`',
					'Blanket implementations (`impl<T: Display> Foo for T`) implement a trait for any type satisfying a bound'
				]
			},
			exercise: {
				title: 'Generic Sorted Collection',
				description:
					'Build a generic `SortedVec<T>` that always keeps its elements in sorted order and provides efficient binary search. Use trait bounds to enforce ordering.',
				requirements: [
					'Define `struct SortedVec<T>` wrapping a `Vec<T>`',
					'Implement `SortedVec::new() -> Self` and `insert(&mut self, item: T)` — insertion must maintain sort order (use binary search to find the insertion index)',
					'Implement `contains(&self, item: &T) -> bool` using binary search',
					'Implement `min(&self) -> Option<&T>` and `max(&self) -> Option<&T>`',
					'Use appropriate trait bounds (`Ord` for integer/string types) on `impl<T: Ord>`',
					'Implement the `Display` trait for `SortedVec<T>` where `T: Display`',
					'Write tests demonstrating insert order is preserved regardless of insertion order'
				],
				hints: [
					'Use `Vec::binary_search()` — it returns `Ok(index)` if found, `Err(index)` for insertion point',
					'Use `Vec::insert(index, item)` to insert at a specific position',
					'The `Ord` trait implies `PartialOrd` and `Eq` — you only need to bound with `Ord`',
					'For `Display`, iterate and join with a separator using `itertools` or manual formatting'
				],
				setup:
					'`cargo new sorted-vec --lib`. All code in `src/lib.rs` plus a `src/main.rs` (or use `#[cfg(test)]`). Run `cargo test`.'
			},
			solution: {
				code: `use std::fmt;

pub struct SortedVec<T> {
    inner: Vec<T>,
}

impl<T: Ord> SortedVec<T> {
    pub fn new() -> Self {
        Self { inner: Vec::new() }
    }

    pub fn insert(&mut self, item: T) {
        let idx = self.inner.binary_search(&item).unwrap_or_else(|i| i);
        self.inner.insert(idx, item);
    }

    pub fn contains(&self, item: &T) -> bool {
        self.inner.binary_search(item).is_ok()
    }

    pub fn min(&self) -> Option<&T> {
        self.inner.first()
    }

    pub fn max(&self) -> Option<&T> {
        self.inner.last()
    }

    pub fn len(&self) -> usize {
        self.inner.len()
    }

    pub fn is_empty(&self) -> bool {
        self.inner.is_empty()
    }
}

impl<T: Ord + fmt::Display> fmt::Display for SortedVec<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "[")?;
        for (i, item) in self.inner.iter().enumerate() {
            if i > 0 { write!(f, ", ")?; }
            write!(f, "{}", item)?;
        }
        write!(f, "]")
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn inserts_in_order() {
        let mut sv: SortedVec<i32> = SortedVec::new();
        sv.insert(5);
        sv.insert(2);
        sv.insert(8);
        sv.insert(1);
        assert_eq!(sv.inner, vec![1, 2, 5, 8]);
    }

    #[test]
    fn contains_works() {
        let mut sv: SortedVec<&str> = SortedVec::new();
        sv.insert("banana");
        sv.insert("apple");
        assert!(sv.contains(&"apple"));
        assert!(!sv.contains(&"cherry"));
    }

    #[test]
    fn min_max() {
        let mut sv: SortedVec<i32> = SortedVec::new();
        sv.insert(10);
        sv.insert(3);
        sv.insert(7);
        assert_eq!(sv.min(), Some(&3));
        assert_eq!(sv.max(), Some(&10));
    }
}`,
				explanation:
					'`binary_search` returns `Err(insertion_idx)` when the element is not found, giving us the correct position to insert while maintaining sort order — O(log n) search + O(n) insertion for a net O(n) insert. The separate `impl<T: Ord + Display>` block for `Display` applies only when `T` also implements `Display`, avoiding an overly broad bound on the main impl. This is a "conditional implementation" pattern common in Rust.'
			}
		}
	},

	{
		id: 'rust-concurrency',
		title: 'Concurrency in Rust',
		type: 'concept',
		description: 'Fearless concurrency: threads, Arc/Mutex, channels, and async/await',
		dependencies: ['rust-traits-generics'],
		phase: 5,
		position: { x: 720, y: 800 },
		estimatedTime: '3 weeks',
		rustLesson: {
			theory: {
				overview:
					"Rust's ownership system makes concurrency bugs (data races, use-after-free) compile-time errors rather than runtime crashes. The `Send` and `Sync` marker traits, enforced automatically, guarantee thread safety. Rust supports both OS threads (std::thread) and async/await via runtimes like Tokio.",
				concepts: [
					{
						title: 'OS Threads with std::thread',
						content:
							'`thread::spawn` takes a closure and runs it on a new OS thread. The returned `JoinHandle` can be used to wait for the thread to finish. Closures capture variables — the `move` keyword forces ownership transfer into the thread.',
						code: `use std::thread;
use std::time::Duration;

let handle = thread::spawn(|| {
    for i in 1..=5 {
        println!("Thread: {}", i);
        thread::sleep(Duration::from_millis(100));
    }
});

for i in 1..=3 {
    println!("Main: {}", i);
    thread::sleep(Duration::from_millis(150));
}

handle.join().unwrap(); // wait for thread to finish

// move closure captures ownership
let data = vec![1, 2, 3];
let handle = thread::spawn(move || {
    println!("{:?}", data); // data moved into thread
});
handle.join().unwrap();`
					},
					{
						title: 'Shared State: Arc<T> and Mutex<T>',
						content:
							'`Arc<T>` (Atomic Reference Counting) enables shared ownership across threads — unlike `Rc<T>` which is single-threaded. `Mutex<T>` provides mutual exclusion: `.lock()` returns a `MutexGuard` that auto-releases when dropped. Combining them gives you thread-safe shared mutable state.',
						code: `use std::sync::{Arc, Mutex};
use std::thread;

let counter = Arc::new(Mutex::new(0));
let mut handles = vec![];

for _ in 0..10 {
    let counter = Arc::clone(&counter);
    let handle = thread::spawn(move || {
        let mut num = counter.lock().unwrap();
        *num += 1;
    }); // MutexGuard dropped here, lock released
    handles.push(handle);
}

for handle in handles {
    handle.join().unwrap();
}

println!("Result: {}", *counter.lock().unwrap()); // 10`
					},
					{
						title: 'Message Passing with Channels',
						content:
							'Rust encourages "do not communicate by sharing memory; instead, share memory by communicating". `std::sync::mpsc` (multi-producer, single-consumer) channels let threads send values to a receiver. The sender can be cloned for multiple producers; the receiver is unique.',
						code: `use std::sync::mpsc;
use std::thread;

let (tx, rx) = mpsc::channel();
let tx2 = tx.clone(); // second producer

thread::spawn(move || {
    tx.send("hello from thread 1").unwrap();
});

thread::spawn(move || {
    tx2.send("hello from thread 2").unwrap();
});

// recv() blocks until a message is available
for _ in 0..2 {
    let msg = rx.recv().unwrap();
    println!("Received: {}", msg);
}`
					},
					{
						title: 'Async/Await with Tokio',
						content:
							'Async Rust enables non-blocking I/O without OS threads. `async fn` returns a `Future`. Calling `.await` suspends the current task until the future completes. You need an async runtime — Tokio is the standard choice for production. Add `tokio = { version = "1", features = ["full"] }` to `Cargo.toml`.',
						code: `// Cargo.toml: tokio = { version = "1", features = ["full"] }
use tokio::time::{sleep, Duration};

async fn fetch_data(id: u32) -> String {
    sleep(Duration::from_millis(100)).await; // non-blocking wait
    format!("Data for id={}", id)
}

#[tokio::main]
async fn main() {
    // Run concurrently with tokio::join!
    let (a, b) = tokio::join!(
        fetch_data(1),
        fetch_data(2),
    );
    println!("{}", a);
    println!("{}", b);

    // Or spawn tasks
    let handle = tokio::spawn(async {
        fetch_data(3).await
    });
    println!("{}", handle.await.unwrap());
}`
					}
				],
				keyPoints: [
					'The `Send` trait marks types safe to move between threads; `Sync` marks types safe to share via reference',
					'`Arc<Mutex<T>>` is the standard pattern for shared mutable state across threads',
					'Always prefer channels over shared state — they are easier to reason about',
					'Call `.join()` on all `JoinHandle`s to avoid orphan threads and propagate panics',
					'`async/await` is cooperative, not preemptive — do not block inside async code (use `tokio::task::spawn_blocking` for CPU work)',
					'Avoid deadlocks: never hold a `MutexGuard` across an `.await` point'
				]
			},
			exercise: {
				title: 'Concurrent Word Frequency Counter',
				description:
					'Write a Rust program that reads multiple text files concurrently using OS threads, counts word frequencies across all files in parallel, then merges the results and prints the top 10 most frequent words.',
				requirements: [
					'Accept a list of file paths from command line arguments',
					'Spawn one thread per file to count words (split by whitespace, lowercase)',
					'Each thread produces a `HashMap<String, usize>` of word counts',
					"Use channels to send each thread's results to the main thread",
					'Merge all maps in the main thread, summing counts for the same word',
					'Sort by frequency (descending) and print the top 10',
					'Handle file-not-found gracefully (skip with a warning, do not panic)'
				],
				hints: [
					'Use `mpsc::channel::<HashMap<String, usize>>()` for the channel type',
					'Clone `tx` for each thread: `let tx = tx.clone();`',
					'Drop the original `tx` before the receiving loop so the channel closes when all threads finish',
					'Use `.to_lowercase()` and `.split_whitespace()` for normalization',
					'Sort with `counts.sort_by(|a, b| b.1.cmp(&a.1))` after collecting into a vec of tuples'
				],
				setup:
					'Create `cargo new word-counter`. Create several `.txt` files in the project directory. Run with `cargo run -- file1.txt file2.txt file3.txt`.'
			},
			solution: {
				code: `use std::collections::HashMap;
use std::env;
use std::fs;
use std::sync::mpsc;
use std::thread;

fn count_words(text: &str) -> HashMap<String, usize> {
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        let clean: String = word
            .to_lowercase()
            .chars()
            .filter(|c| c.is_alphabetic())
            .collect();
        if !clean.is_empty() {
            *counts.entry(clean).or_insert(0) += 1;
        }
    }
    counts
}

fn main() {
    let paths: Vec<String> = env::args().skip(1).collect();

    if paths.is_empty() {
        eprintln!("Usage: word-counter <file1> [file2] ...");
        std::process::exit(1);
    }

    let (tx, rx) = mpsc::channel::<HashMap<String, usize>>();
    let mut handles = vec![];

    for path in paths {
        let tx = tx.clone();
        let handle = thread::spawn(move || {
            match fs::read_to_string(&path) {
                Ok(content) => {
                    let counts = count_words(&content);
                    tx.send(counts).unwrap();
                }
                Err(e) => {
                    eprintln!("Warning: could not read '{}': {}", path, e);
                    // Send empty map so the receiver doesn't hang
                    tx.send(HashMap::new()).unwrap();
                }
            }
        });
        handles.push(handle);
    }

    // Drop original sender so channel closes when all threads finish
    drop(tx);

    // Merge all results
    let mut total: HashMap<String, usize> = HashMap::new();
    for partial in rx {
        for (word, count) in partial {
            *total.entry(word).or_insert(0) += count;
        }
    }

    for handle in handles {
        handle.join().unwrap();
    }

    // Sort and display top 10
    let mut sorted: Vec<(String, usize)> = total.into_iter().collect();
    sorted.sort_by(|a, b| b.1.cmp(&a.1));

    println!("{:<20} {}", "Word", "Count");
    println!("{}", "-".repeat(30));
    for (word, count) in sorted.iter().take(10) {
        println!("{:<20} {}", word, count);
    }
}`,
				explanation:
					'Dropping the original `tx` after cloning it into threads is crucial — the receiving loop `for partial in rx` only terminates when all senders are dropped, signalling the channel is closed. Each thread independently reads and counts its file, then sends the result map through the channel. The main thread merges by iterating over received maps. Filtering non-alphabetic characters with `.filter(|c| c.is_alphabetic())` handles punctuation without regex. The sort uses `b.1.cmp(&a.1)` (reversed) to get descending order.'
			}
		}
	}
];

export interface UserProgress {
	nodeId: string;
	status: NodeStatus;
	completedAt?: Date | string;
	progress: number;
}

export const initialProgress: UserProgress[] = skillNodes.map((node) => ({
	nodeId: node.id,
	status: node.dependencies.length === 0 ? 'available' : 'locked',
	progress: 0
}));
