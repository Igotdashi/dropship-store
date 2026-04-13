export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'intermediate' | 'advanced';
  estimatedTime: string;
  concepts: string[];
  icon: string;
  color: string;
  isPremium: boolean;
  steps: ProjectStep[];
}

export interface ProjectStep {
  id: string;
  title: string;
  instructions: string;
  starterCode: string;
  testCases: { id: string; description: string; input: string; expected_output: string; is_hidden: boolean }[];
  hints: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'project-calculator',
    title: 'Smart Calculator',
    description: 'Build an interactive calculator that handles complex expressions, memory functions, and error handling.',
    difficulty: 'intermediate',
    estimatedTime: '30 min',
    concepts: ['Functions', 'Error Handling', 'Loops', 'Conditionals'],
    icon: '🧮',
    color: 'from-blue-500 to-cyan-500',
    isPremium: false,
    steps: [
      {
        id: 'calc-1',
        title: 'Basic Operations',
        instructions: `Build the foundation of your calculator.\n\nCreate a function \`calculate(a, b, op)\` that:\n- Supports +, -, *, /\n- Returns the result\n- Handles division by zero (return "Error: Division by zero")\n\nTest:\n\`\`\`\nprint(calculate(10, 5, "+"))\nprint(calculate(10, 5, "-"))\nprint(calculate(10, 5, "*"))\nprint(calculate(10, 0, "/"))\n\`\`\``,
        starterCode: 'def calculate(a, b, op):\n    # Your code here\n    pass\n\nprint(calculate(10, 5, "+"))\nprint(calculate(10, 5, "-"))\nprint(calculate(10, 5, "*"))\nprint(calculate(10, 0, "/"))\n',
        testCases: [
          { id: 'calc-1-1', description: 'Addition works', input: '', expected_output: '15', is_hidden: false },
          { id: 'calc-1-2', description: 'Subtraction works', input: '', expected_output: '5', is_hidden: false },
          { id: 'calc-1-3', description: 'Multiplication works', input: '', expected_output: '50', is_hidden: false },
          { id: 'calc-1-4', description: 'Division by zero handled', input: '', expected_output: 'Error: Division by zero', is_hidden: false },
        ],
        hints: ['Use if/elif/else to check the operator', 'Check for zero division before dividing'],
      },
      {
        id: 'calc-2',
        title: 'Expression Parser',
        instructions: `Add the ability to parse string expressions.\n\nCreate \`parse_expression(expr)\` that takes a string like "10 + 5" and returns the result.\n\nTest:\n\`\`\`\nprint(parse_expression("10 + 5"))\nprint(parse_expression("20 * 3"))\nprint(parse_expression("100 / 4"))\n\`\`\``,
        starterCode: 'def parse_expression(expr):\n    # Split the expression and calculate\n    pass\n\nprint(parse_expression("10 + 5"))\nprint(parse_expression("20 * 3"))\nprint(parse_expression("100 / 4"))\n',
        testCases: [
          { id: 'calc-2-1', description: 'Parse addition', input: '', expected_output: '15', is_hidden: false },
          { id: 'calc-2-2', description: 'Parse multiplication', input: '', expected_output: '60', is_hidden: false },
          { id: 'calc-2-3', description: 'Parse division', input: '', expected_output: '25.0', is_hidden: false },
        ],
        hints: ['Use .split(" ") to break the expression', 'Convert number strings with int() or float()'],
      },
      {
        id: 'calc-3',
        title: 'Memory Functions',
        instructions: `Add memory to your calculator.\n\nCreate a Calculator class with:\n- \`memory\` attribute starting at 0\n- \`add_to_memory(value)\` - adds value to memory\n- \`recall_memory()\` - returns memory value\n- \`clear_memory()\` - resets memory to 0\n\nTest:\n\`\`\`\ncalc = Calculator()\ncalc.add_to_memory(42)\ncalc.add_to_memory(8)\nprint(calc.recall_memory())\ncalc.clear_memory()\nprint(calc.recall_memory())\n\`\`\``,
        starterCode: 'class Calculator:\n    def __init__(self):\n        pass\n    \n    def add_to_memory(self, value):\n        pass\n    \n    def recall_memory(self):\n        pass\n    \n    def clear_memory(self):\n        pass\n\ncalc = Calculator()\ncalc.add_to_memory(42)\ncalc.add_to_memory(8)\nprint(calc.recall_memory())\ncalc.clear_memory()\nprint(calc.recall_memory())\n',
        testCases: [
          { id: 'calc-3-1', description: 'Memory stores and adds values', input: '', expected_output: '50', is_hidden: false },
          { id: 'calc-3-2', description: 'Memory clears properly', input: '', expected_output: '0', is_hidden: false },
        ],
        hints: ['Store memory as self.memory in __init__', 'add_to_memory adds to existing value'],
      },
    ],
  },
  {
    id: 'project-todo',
    title: 'Task Manager',
    description: 'Create a fully functional task manager with priorities, categories, and filtering.',
    difficulty: 'intermediate',
    estimatedTime: '45 min',
    concepts: ['Classes', 'Lists', 'Dictionaries', 'String Methods'],
    icon: '✅',
    color: 'from-green-500 to-emerald-500',
    isPremium: false,
    steps: [
      {
        id: 'todo-1',
        title: 'Task Class',
        instructions: `Create a Task class to represent a single task.\n\nAttributes:\n- title (string)\n- priority ("high", "medium", "low") \n- done (boolean, default False)\n\nMethods:\n- \`complete()\` - marks task as done\n- \`__str__()\` - returns "[X] title (priority)" if done, "[ ] title (priority)" if not\n\nTest:\n\`\`\`\nt = Task("Buy groceries", "high")\nprint(t)\nt.complete()\nprint(t)\n\`\`\``,
        starterCode: 'class Task:\n    def __init__(self, title, priority="medium"):\n        pass\n    \n    def complete(self):\n        pass\n    \n    def __str__(self):\n        pass\n\nt = Task("Buy groceries", "high")\nprint(t)\nt.complete()\nprint(t)\n',
        testCases: [
          { id: 'todo-1-1', description: 'Incomplete task displays correctly', input: '', expected_output: '[ ] Buy groceries (high)', is_hidden: false },
          { id: 'todo-1-2', description: 'Completed task displays correctly', input: '', expected_output: '[X] Buy groceries (high)', is_hidden: false },
        ],
        hints: ['Use self.done = False in __init__', 'Use "X" if self.done else " " in __str__'],
      },
      {
        id: 'todo-2',
        title: 'Task Manager',
        instructions: `Create a TaskManager class.\n\nMethods:\n- \`add(title, priority)\` - adds a task\n- \`complete(index)\` - completes task at index\n- \`list_pending()\` - prints only incomplete tasks\n- \`count()\` - returns dict with total, done, pending counts\n\nTest:\n\`\`\`\ntm = TaskManager()\ntm.add("Learn Python", "high")\ntm.add("Do laundry", "low")\ntm.add("Read book", "medium")\ntm.complete(0)\nprint(tm.count())\n\`\`\``,
        starterCode: 'class Task:\n    def __init__(self, title, priority="medium"):\n        self.title = title\n        self.priority = priority\n        self.done = False\n    def complete(self):\n        self.done = True\n    def __str__(self):\n        mark = "X" if self.done else " "\n        return f"[{mark}] {self.title} ({self.priority})"\n\nclass TaskManager:\n    def __init__(self):\n        pass\n    def add(self, title, priority="medium"):\n        pass\n    def complete(self, index):\n        pass\n    def list_pending(self):\n        pass\n    def count(self):\n        pass\n\ntm = TaskManager()\ntm.add("Learn Python", "high")\ntm.add("Do laundry", "low")\ntm.add("Read book", "medium")\ntm.complete(0)\nprint(tm.count())\n',
        testCases: [
          { id: 'todo-2-1', description: 'Count returns correct stats', input: '', expected_output: "{'total': 3, 'done': 1, 'pending': 2}", is_hidden: false },
        ],
        hints: ['Use a list to store tasks', 'count() uses len() and list filtering'],
      },
    ],
  },
  {
    id: 'project-analyzer',
    title: 'Data Analyzer',
    description: 'Build a text analysis tool that extracts statistics, finds patterns, and generates reports.',
    difficulty: 'intermediate',
    estimatedTime: '40 min',
    concepts: ['String Methods', 'Dictionaries', 'Sorting', 'Functions'],
    icon: '📊',
    color: 'from-purple-500 to-violet-500',
    isPremium: true,
    steps: [
      {
        id: 'analyzer-1',
        title: 'Word Counter',
        instructions: `Create a function \`word_count(text)\` that returns a dictionary of word frequencies (case-insensitive).\n\nTest:\n\`\`\`\nresult = word_count("the cat sat on the mat the cat")\nprint(sorted(result.items()))\n\`\`\``,
        starterCode: 'def word_count(text):\n    # Count each word (case-insensitive)\n    pass\n\nresult = word_count("the cat sat on the mat the cat")\nprint(sorted(result.items()))\n',
        testCases: [
          { id: 'an-1-1', description: 'Word frequencies are correct', input: '', expected_output: "[('cat', 2), ('mat', 1), ('on', 1), ('sat', 1), ('the', 3)]", is_hidden: false },
        ],
        hints: ['Use .lower().split() to get words', 'Use a dictionary to count occurrences'],
      },
      {
        id: 'analyzer-2',
        title: 'Statistics Generator',
        instructions: `Create \`text_stats(text)\` that returns a dict with:\n- "chars": total characters\n- "words": total words\n- "sentences": total sentences (count periods, !, ?)\n- "avg_word_length": average word length (rounded to 1 decimal)\n\nTest:\n\`\`\`\nstats = text_stats("Hello world. How are you? I am fine!")\nprint(stats)\n\`\`\``,
        starterCode: 'def text_stats(text):\n    pass\n\nstats = text_stats("Hello world. How are you? I am fine!")\nprint(stats)\n',
        testCases: [
          { id: 'an-2-1', description: 'Stats are calculated correctly', input: '', expected_output: "{'chars': 36, 'words': 8, 'sentences': 3, 'avg_word_length': 3.1}", is_hidden: false },
        ],
        hints: ['Count sentences by counting .!?', 'Average word length = sum of lengths / word count'],
      },
    ],
  },
  {
    id: 'project-game',
    title: 'Number Guessing Game',
    description: 'Create an intelligent number guessing game with difficulty levels, scoring, and AI opponent.',
    difficulty: 'advanced',
    estimatedTime: '50 min',
    concepts: ['Classes', 'Random', 'Loops', 'Logic'],
    icon: '🎮',
    color: 'from-orange-500 to-red-500',
    isPremium: true,
    steps: [
      {
        id: 'game-1',
        title: 'Game Logic',
        instructions: `Create a \`NumberGame\` class.\n\n- \`__init__(self, max_num)\` - stores max number and generates random target (use \`max_num // 2\` for testing)\n- \`guess(self, n)\` - returns "too low", "too high", or "correct!"\n- \`get_attempts(self)\` - returns number of guesses made\n\nTest:\n\`\`\`\ngame = NumberGame(100)\nprint(game.guess(25))\nprint(game.guess(75))\nprint(game.guess(50))\nprint(game.get_attempts())\n\`\`\``,
        starterCode: 'class NumberGame:\n    def __init__(self, max_num):\n        self.target = max_num // 2  # Fixed for testing\n        self.attempts = 0\n    \n    def guess(self, n):\n        pass\n    \n    def get_attempts(self):\n        pass\n\ngame = NumberGame(100)\nprint(game.guess(25))\nprint(game.guess(75))\nprint(game.guess(50))\nprint(game.get_attempts())\n',
        testCases: [
          { id: 'game-1-1', description: '25 is too low', input: '', expected_output: 'too low', is_hidden: false },
          { id: 'game-1-2', description: '75 is too high', input: '', expected_output: 'too high', is_hidden: false },
          { id: 'game-1-3', description: '50 is correct', input: '', expected_output: 'correct!', is_hidden: false },
          { id: 'game-1-4', description: '3 attempts made', input: '', expected_output: '3', is_hidden: false },
        ],
        hints: ['Compare n to self.target', 'Increment self.attempts in guess()'],
      },
    ],
  },
  {
    id: 'project-api',
    title: 'Contact Book API',
    description: 'Design a contact management system with CRUD operations, search, and data validation.',
    difficulty: 'advanced',
    estimatedTime: '60 min',
    concepts: ['Classes', 'Dictionaries', 'Validation', 'Search'],
    icon: '📇',
    color: 'from-teal-500 to-cyan-500',
    isPremium: true,
    steps: [
      {
        id: 'api-1',
        title: 'Contact Model',
        instructions: `Create a \`Contact\` class and a \`ContactBook\` class.\n\nContact:\n- name, email, phone attributes\n- \`__str__\` returns "name (email)"\n\nContactBook:\n- \`add(name, email, phone)\` - adds contact, returns "Added: name"\n- \`find(name)\` - returns contact string or "Not found"\n- \`count()\` - returns number of contacts\n\nTest:\n\`\`\`\nbook = ContactBook()\nprint(book.add("Alice", "alice@mail.com", "555-0001"))\nprint(book.add("Bob", "bob@mail.com", "555-0002"))\nprint(book.find("Alice"))\nprint(book.count())\n\`\`\``,
        starterCode: 'class Contact:\n    def __init__(self, name, email, phone):\n        pass\n    def __str__(self):\n        pass\n\nclass ContactBook:\n    def __init__(self):\n        pass\n    def add(self, name, email, phone):\n        pass\n    def find(self, name):\n        pass\n    def count(self):\n        pass\n\nbook = ContactBook()\nprint(book.add("Alice", "alice@mail.com", "555-0001"))\nprint(book.add("Bob", "bob@mail.com", "555-0002"))\nprint(book.find("Alice"))\nprint(book.count())\n',
        testCases: [
          { id: 'api-1-1', description: 'Add returns confirmation', input: '', expected_output: 'Added: Alice', is_hidden: false },
          { id: 'api-1-3', description: 'Find returns contact', input: '', expected_output: 'Alice (alice@mail.com)', is_hidden: false },
          { id: 'api-1-4', description: 'Count is correct', input: '', expected_output: '2', is_hidden: false },
        ],
        hints: ['Store contacts in a list', 'Use list comprehension to search by name'],
      },
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
