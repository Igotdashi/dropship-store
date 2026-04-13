import { GameLevel } from '@/types';

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 'level-1',
    number: 1,
    title: 'Hello, Python!',
    description: 'Write your first Python program. Learn to use the print function.',
    difficulty: 'beginner',
    xp_reward: 50,
    is_premium: false,
    category: 'Basics',
    instructions: `# Welcome to PyQuest! 🐍

Your first mission: make Python say hello to the world.

## Task
Write a program that prints **"Hello, World!"** to the console.

## What you'll learn
- The \`print()\` function
- String literals

## Example
\`\`\`python
print("Hello, World!")
\`\`\`
`,
    starter_code: '# Write your code below\n',
    solution: 'print("Hello, World!")',
    test_cases: [
      {
        id: 'tc-1-1',
        description: 'Should print "Hello, World!"',
        input: '',
        expected_output: 'Hello, World!',
        is_hidden: false,
      },
    ],
    hints: [
      'Use the print() function',
      'Make sure to include the exclamation mark!',
      'The answer is: print("Hello, World!")',
    ],
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Variables & Types',
    description: 'Learn to store data in variables and work with different types.',
    difficulty: 'beginner',
    xp_reward: 75,
    is_premium: false,
    category: 'Basics',
    instructions: `# Variables & Types

Variables are containers for storing data. Python is dynamically typed!

## Task
Create three variables:
1. \`name\` - set to your name (any string)
2. \`age\` - set to any integer
3. \`is_student\` - set to True or False

Then print each variable on a separate line.

## Example Output
\`\`\`
Alice
25
True
\`\`\`
`,
    starter_code: '# Create your variables below\nname = \nage = \nis_student = \n\n# Print them\n',
    solution: 'name = "Alice"\nage = 25\nis_student = True\n\nprint(name)\nprint(age)\nprint(is_student)',
    test_cases: [
      {
        id: 'tc-2-1',
        description: 'Should print exactly 3 lines',
        input: '',
        expected_output: '__3_LINES__',
        is_hidden: false,
      },
      {
        id: 'tc-2-2',
        description: 'Third line should be True or False',
        input: '',
        expected_output: '__BOOL_LINE_3__',
        is_hidden: false,
      },
    ],
    hints: [
      'Strings need quotes: name = "Alice"',
      'Integers don\'t need quotes: age = 25',
      'Booleans are True or False (capitalized)',
    ],
  },
  {
    id: 'level-3',
    number: 3,
    title: 'String Operations',
    description: 'Master string manipulation: concatenation, slicing, and methods.',
    difficulty: 'beginner',
    xp_reward: 100,
    is_premium: false,
    category: 'Strings',
    instructions: `# String Operations

Strings are one of the most common data types. Let's learn to manipulate them!

## Task
Given the variable \`text = "python programming"\`:
1. Print the text in UPPERCASE
2. Print the text with the first letter of each word capitalized (Title Case)
3. Print the length of the text
4. Print the first 6 characters

## Expected Output
\`\`\`
PYTHON PROGRAMMING
Python Programming
18
python
\`\`\`
`,
    starter_code: 'text = "python programming"\n\n# 1. Print uppercase\n\n# 2. Print title case\n\n# 3. Print length\n\n# 4. Print first 6 characters\n',
    solution: 'text = "python programming"\n\nprint(text.upper())\nprint(text.title())\nprint(len(text))\nprint(text[:6])',
    test_cases: [
      {
        id: 'tc-3-1',
        description: 'First line should be uppercase',
        input: '',
        expected_output: 'PYTHON PROGRAMMING',
        is_hidden: false,
      },
      {
        id: 'tc-3-2',
        description: 'Second line should be title case',
        input: '',
        expected_output: 'Python Programming',
        is_hidden: false,
      },
      {
        id: 'tc-3-3',
        description: 'Third line should be the length',
        input: '',
        expected_output: '18',
        is_hidden: false,
      },
      {
        id: 'tc-3-4',
        description: 'Fourth line should be first 6 chars',
        input: '',
        expected_output: 'python',
        is_hidden: false,
      },
    ],
    hints: [
      'Use .upper() for uppercase',
      'Use .title() for title case',
      'Use len() for length',
      'Use slicing text[:6] for first 6 characters',
    ],
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Lists & Loops',
    description: 'Work with lists and iterate through them using for loops.',
    difficulty: 'beginner',
    xp_reward: 125,
    is_premium: false,
    category: 'Data Structures',
    instructions: `# Lists & Loops

Lists store multiple items. Loops let you process each item.

## Task
1. Create a list called \`numbers\` containing: 1, 2, 3, 4, 5
2. Use a for loop to print each number doubled (multiplied by 2)
3. After the loop, print the sum of the original list

## Expected Output
\`\`\`
2
4
6
8
10
15
\`\`\`
`,
    starter_code: '# Create the list\nnumbers = []\n\n# Loop and print doubled values\n\n# Print the sum\n',
    solution: 'numbers = [1, 2, 3, 4, 5]\n\nfor n in numbers:\n    print(n * 2)\n\nprint(sum(numbers))',
    test_cases: [
      {
        id: 'tc-4-1',
        description: 'Should print 6 lines total',
        input: '',
        expected_output: '2\n4\n6\n8\n10\n15',
        is_hidden: false,
      },
    ],
    hints: [
      'Use [1, 2, 3, 4, 5] to create the list',
      'for n in numbers: will loop through each item',
      'print(n * 2) doubles and prints',
      'sum() calculates the total of a list',
    ],
  },
  {
    id: 'level-5',
    number: 5,
    title: 'Conditionals',
    description: 'Make decisions in your code with if, elif, and else.',
    difficulty: 'beginner',
    xp_reward: 125,
    is_premium: false,
    category: 'Control Flow',
    instructions: `# Conditionals

Control the flow of your program with conditions!

## Task
Write a function called \`classify_number(n)\` that:
- Prints "positive" if n > 0
- Prints "negative" if n < 0
- Prints "zero" if n == 0

Then call it with these values: 5, -3, 0

## Expected Output
\`\`\`
positive
negative
zero
\`\`\`
`,
    starter_code: 'def classify_number(n):\n    # Your code here\n    pass\n\n# Test your function\nclassify_number(5)\nclassify_number(-3)\nclassify_number(0)\n',
    solution: 'def classify_number(n):\n    if n > 0:\n        print("positive")\n    elif n < 0:\n        print("negative")\n    else:\n        print("zero")\n\nclassify_number(5)\nclassify_number(-3)\nclassify_number(0)',
    test_cases: [
      {
        id: 'tc-5-1',
        description: 'Should correctly classify all three numbers',
        input: '',
        expected_output: 'positive\nnegative\nzero',
        is_hidden: false,
      },
    ],
    hints: [
      'Use if, elif, else structure',
      'Compare n with > 0, < 0, and == 0',
      'Remember to use print() inside the function',
    ],
  },
  {
    id: 'level-6',
    number: 6,
    title: 'Dictionaries',
    description: 'Store key-value pairs and access data efficiently.',
    difficulty: 'intermediate',
    xp_reward: 150,
    is_premium: false,
    category: 'Data Structures',
    instructions: `# Dictionaries

Dictionaries store data as key-value pairs - like a real dictionary!

## Task
Create a dictionary called \`student\` with these keys:
- "name": "Alex"
- "grade": 95
- "courses": ["Math", "Science", "English"]

Then:
1. Print the student's name
2. Print the grade
3. Print how many courses they're taking
4. Add a new key "graduated" with value True
5. Print the whole dictionary

## Expected Output
\`\`\`
Alex
95
3
{'name': 'Alex', 'grade': 95, 'courses': ['Math', 'Science', 'English'], 'graduated': True}
\`\`\`
`,
    starter_code: '# Create the dictionary\nstudent = {}\n\n# Print name, grade, number of courses\n\n# Add graduated key\n\n# Print whole dictionary\n',
    solution: 'student = {\n    "name": "Alex",\n    "grade": 95,\n    "courses": ["Math", "Science", "English"]\n}\n\nprint(student["name"])\nprint(student["grade"])\nprint(len(student["courses"]))\nstudent["graduated"] = True\nprint(student)',
    test_cases: [
      {
        id: 'tc-6-1',
        description: 'First line should be Alex',
        input: '',
        expected_output: 'Alex',
        is_hidden: false,
      },
      {
        id: 'tc-6-2',
        description: 'Second line should be 95',
        input: '',
        expected_output: '95',
        is_hidden: false,
      },
      {
        id: 'tc-6-3',
        description: 'Third line should be 3',
        input: '',
        expected_output: '3',
        is_hidden: false,
      },
    ],
    hints: [
      'Use curly braces {} for dictionaries',
      'Access values with student["key"]',
      'len() works on lists inside dictionaries too',
    ],
  },
  {
    id: 'level-7',
    number: 7,
    title: 'List Comprehensions',
    description: 'Write elegant one-line loops to transform data.',
    difficulty: 'intermediate',
    xp_reward: 175,
    is_premium: true,
    category: 'Pythonic',
    instructions: `# List Comprehensions

Python's secret weapon for clean, readable code!

## Task
Using list comprehensions:
1. Create \`squares\` - a list of squares from 1 to 10
2. Create \`evens\` - only the even numbers from 1 to 20
3. Create \`words_upper\` - uppercase versions of ["hello", "world", "python"]

Print each list on a separate line.

## Expected Output
\`\`\`
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
['HELLO', 'WORLD', 'PYTHON']
\`\`\`
`,
    starter_code: '# Create list comprehensions\nsquares = \nevens = \nwords_upper = \n\nprint(squares)\nprint(evens)\nprint(words_upper)\n',
    solution: 'squares = [x**2 for x in range(1, 11)]\nevens = [x for x in range(1, 21) if x % 2 == 0]\nwords_upper = [w.upper() for w in ["hello", "world", "python"]]\n\nprint(squares)\nprint(evens)\nprint(words_upper)',
    test_cases: [
      {
        id: 'tc-7-1',
        description: 'Squares list should be correct',
        input: '',
        expected_output: '[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]',
        is_hidden: false,
      },
      {
        id: 'tc-7-2',
        description: 'Evens list should be correct',
        input: '',
        expected_output: '[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]',
        is_hidden: false,
      },
      {
        id: 'tc-7-3',
        description: 'Uppercase words should be correct',
        input: '',
        expected_output: "['HELLO', 'WORLD', 'PYTHON']",
        is_hidden: false,
      },
    ],
    hints: [
      'Syntax: [expression for item in iterable]',
      'For filtering: [x for x in range(1,21) if x % 2 == 0]',
      'x**2 gives x squared',
    ],
  },
  {
    id: 'level-8',
    number: 8,
    title: 'Functions & Scope',
    description: 'Define reusable functions with parameters and return values.',
    difficulty: 'intermediate',
    xp_reward: 175,
    is_premium: true,
    category: 'Functions',
    instructions: `# Functions & Scope

Functions are reusable blocks of code. Master them!

## Task
Write these functions:

1. \`fibonacci(n)\` - returns a list of the first n Fibonacci numbers
2. \`is_palindrome(text)\` - returns True if text reads the same forwards and backwards (case-insensitive)

Then test them:
\`\`\`
print(fibonacci(8))
print(is_palindrome("Racecar"))
print(is_palindrome("Hello"))
\`\`\`

## Expected Output
\`\`\`
[0, 1, 1, 2, 3, 5, 8, 13]
True
False
\`\`\`
`,
    starter_code: 'def fibonacci(n):\n    # Return first n fibonacci numbers\n    pass\n\ndef is_palindrome(text):\n    # Check if text is a palindrome\n    pass\n\nprint(fibonacci(8))\nprint(is_palindrome("Racecar"))\nprint(is_palindrome("Hello"))\n',
    solution: 'def fibonacci(n):\n    if n <= 0:\n        return []\n    if n == 1:\n        return [0]\n    fib = [0, 1]\n    for i in range(2, n):\n        fib.append(fib[-1] + fib[-2])\n    return fib\n\ndef is_palindrome(text):\n    text = text.lower()\n    return text == text[::-1]\n\nprint(fibonacci(8))\nprint(is_palindrome("Racecar"))\nprint(is_palindrome("Hello"))',
    test_cases: [
      {
        id: 'tc-8-1',
        description: 'Fibonacci should return correct sequence',
        input: '',
        expected_output: '[0, 1, 1, 2, 3, 5, 8, 13]',
        is_hidden: false,
      },
      {
        id: 'tc-8-2',
        description: 'Racecar should be a palindrome',
        input: '',
        expected_output: 'True',
        is_hidden: false,
      },
      {
        id: 'tc-8-3',
        description: 'Hello should not be a palindrome',
        input: '',
        expected_output: 'False',
        is_hidden: false,
      },
    ],
    hints: [
      'Fibonacci: start with [0, 1] and keep adding the sum of last two',
      'Use text[::-1] to reverse a string',
      'Convert to lowercase before comparing for palindrome',
    ],
  },
  {
    id: 'level-9',
    number: 9,
    title: 'Error Handling',
    description: 'Handle exceptions gracefully with try/except blocks.',
    difficulty: 'intermediate',
    xp_reward: 200,
    is_premium: true,
    category: 'Error Handling',
    instructions: `# Error Handling

Gracefully handle errors so your programs don't crash!

## Task
Write a function \`safe_divide(a, b)\` that:
- Returns the result of a / b
- If b is 0, prints "Error: Division by zero" and returns None
- If a or b aren't numbers, prints "Error: Invalid input" and returns None

Test with:
\`\`\`
print(safe_divide(10, 3))
print(safe_divide(10, 0))
print(safe_divide("ten", 2))
\`\`\`

## Expected Output
\`\`\`
3.3333333333333335
Error: Division by zero
None
Error: Invalid input
None
\`\`\`
`,
    starter_code: 'def safe_divide(a, b):\n    # Your code here with try/except\n    pass\n\nprint(safe_divide(10, 3))\nprint(safe_divide(10, 0))\nprint(safe_divide("ten", 2))\n',
    solution: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        print("Error: Division by zero")\n        return None\n    except TypeError:\n        print("Error: Invalid input")\n        return None\n\nprint(safe_divide(10, 3))\nprint(safe_divide(10, 0))\nprint(safe_divide("ten", 2))',
    test_cases: [
      {
        id: 'tc-9-1',
        description: 'Normal division should work',
        input: '',
        expected_output: '3.3333333333333335',
        is_hidden: false,
      },
      {
        id: 'tc-9-2',
        description: 'Division by zero should be handled',
        input: '',
        expected_output: 'Error: Division by zero\nNone',
        is_hidden: false,
      },
    ],
    hints: [
      'Use try/except blocks',
      'ZeroDivisionError for dividing by 0',
      'TypeError for wrong input types',
    ],
  },
  {
    id: 'level-10',
    number: 10,
    title: 'Classes & Objects',
    description: 'Build your first Python class with methods and attributes.',
    difficulty: 'advanced',
    xp_reward: 250,
    is_premium: true,
    category: 'OOP',
    instructions: `# Classes & Objects

Object-Oriented Programming (OOP) lets you model real-world things!

## Task
Create a \`BankAccount\` class with:
- \`__init__(self, owner, balance=0)\` - initialize with owner name and optional balance
- \`deposit(self, amount)\` - add to balance, print new balance
- \`withdraw(self, amount)\` - subtract from balance (if enough funds), print new balance
- \`__str__(self)\` - return "Account of {owner}: $\\{balance}"

Test:
\`\`\`python
account = BankAccount("Alice", 100)
print(account)
account.deposit(50)
account.withdraw(30)
account.withdraw(200)
\`\`\`

## Expected Output
\`\`\`
Account of Alice: $100
Balance: $150
Balance: $120
Insufficient funds!
\`\`\`
`,
    starter_code: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        pass\n    \n    def deposit(self, amount):\n        pass\n    \n    def withdraw(self, amount):\n        pass\n    \n    def __str__(self):\n        pass\n\naccount = BankAccount("Alice", 100)\nprint(account)\naccount.deposit(50)\naccount.withdraw(30)\naccount.withdraw(200)\n',
    solution: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    \n    def deposit(self, amount):\n        self.balance += amount\n        print(f"Balance: ${self.balance}")\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            print("Insufficient funds!")\n        else:\n            self.balance -= amount\n            print(f"Balance: ${self.balance}")\n    \n    def __str__(self):\n        return f"Account of {self.owner}: ${self.balance}"\n\naccount = BankAccount("Alice", 100)\nprint(account)\naccount.deposit(50)\naccount.withdraw(30)\naccount.withdraw(200)',
    test_cases: [
      {
        id: 'tc-10-1',
        description: 'Should display correct initial state and operations',
        input: '',
        expected_output: 'Account of Alice: $100\nBalance: $150\nBalance: $120\nInsufficient funds!',
        is_hidden: false,
      },
    ],
    hints: [
      'Use self. to store instance variables',
      'f-strings: f"Balance: ${self.balance}"',
      'Check if amount > self.balance before withdrawing',
    ],
  },
  {
    id: 'level-11',
    number: 11,
    title: 'File Simulation',
    description: 'Process and transform structured data like a pro.',
    difficulty: 'advanced',
    xp_reward: 250,
    is_premium: true,
    category: 'Data Processing',
    instructions: `# Data Processing

Process structured data using Python's built-in tools!

## Task
Given this list of student scores:
\`\`\`python
students = [
    {"name": "Alice", "scores": [85, 92, 78]},
    {"name": "Bob", "scores": [90, 88, 95]},
    {"name": "Charlie", "scores": [70, 75, 80]},
    {"name": "Diana", "scores": [95, 98, 92]},
]
\`\`\`

1. Calculate each student's average score
2. Print each student's name and average (rounded to 1 decimal)
3. Print who has the highest average

## Expected Output
\`\`\`
Alice: 85.0
Bob: 91.0
Charlie: 75.0
Diana: 95.0
Top student: Diana
\`\`\`
`,
    starter_code: 'students = [\n    {"name": "Alice", "scores": [85, 92, 78]},\n    {"name": "Bob", "scores": [90, 88, 95]},\n    {"name": "Charlie", "scores": [70, 75, 80]},\n    {"name": "Diana", "scores": [95, 98, 92]},\n]\n\n# Calculate and print averages\n\n# Find and print top student\n',
    solution: 'students = [\n    {"name": "Alice", "scores": [85, 92, 78]},\n    {"name": "Bob", "scores": [90, 88, 95]},\n    {"name": "Charlie", "scores": [70, 75, 80]},\n    {"name": "Diana", "scores": [95, 98, 92]},\n]\n\ntop_name = ""\ntop_avg = 0\n\nfor s in students:\n    avg = round(sum(s["scores"]) / len(s["scores"]), 1)\n    print(f\'{s["name"]}: {avg}\')\n    if avg > top_avg:\n        top_avg = avg\n        top_name = s["name"]\n\nprint(f"Top student: {top_name}")',
    test_cases: [
      {
        id: 'tc-11-1',
        description: 'Should print correct averages and top student',
        input: '',
        expected_output: 'Alice: 85.0\nBob: 91.0\nCharlie: 75.0\nDiana: 95.0\nTop student: Diana',
        is_hidden: false,
      },
    ],
    hints: [
      'Use sum(scores) / len(scores) for average',
      'Use round(value, 1) for 1 decimal place',
      'Track the top student while iterating',
    ],
  },
  {
    id: 'level-12',
    number: 12,
    title: 'Decorators',
    description: 'Enhance functions with Python decorators.',
    difficulty: 'advanced',
    xp_reward: 300,
    is_premium: true,
    category: 'Advanced',
    instructions: `# Decorators

Decorators wrap functions to extend their behavior!

## Task
Create a decorator called \`timer\` that:
1. Prints "Starting {function_name}..."
2. Calls the function
3. Prints "Finished {function_name}!"

Apply it to a function called \`greet(name)\` that prints "Hello, {name}!"

Test: \`greet("World")\`

## Expected Output
\`\`\`
Starting greet...
Hello, World!
Finished greet!
\`\`\`
`,
    starter_code: 'def timer(func):\n    # Create the decorator\n    pass\n\n@timer\ndef greet(name):\n    print(f"Hello, {name}!")\n\ngreet("World")\n',
    solution: 'def timer(func):\n    def wrapper(*args, **kwargs):\n        print(f"Starting {func.__name__}...")\n        result = func(*args, **kwargs)\n        print(f"Finished {func.__name__}!")\n        return result\n    return wrapper\n\n@timer\ndef greet(name):\n    print(f"Hello, {name}!")\n\ngreet("World")',
    test_cases: [
      {
        id: 'tc-12-1',
        description: 'Decorator should wrap the function output',
        input: '',
        expected_output: 'Starting greet...\nHello, World!\nFinished greet!',
        is_hidden: false,
      },
    ],
    hints: [
      'A decorator returns a wrapper function',
      'Use *args and **kwargs for flexibility',
      'func.__name__ gets the function name',
    ],
  },
];

export function getLevelById(id: string): GameLevel | undefined {
  return GAME_LEVELS.find((l) => l.id === id);
}

export function getFreeLevels(): GameLevel[] {
  return GAME_LEVELS.filter((l) => !l.is_premium);
}

export function getCategoryGroups(): Record<string, GameLevel[]> {
  return GAME_LEVELS.reduce(
    (acc, level) => {
      if (!acc[level.category]) acc[level.category] = [];
      acc[level.category].push(level);
      return acc;
    },
    {} as Record<string, GameLevel[]>
  );
}
