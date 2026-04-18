// ============================================
// HACKATHON CORE DATABASE: GAMES MODULE
// Fully Stocked for ALL 9 SUBJECTS across ALL games
// ============================================

export const gateSubjects = [
  { id: "Aptitude", name: "General Aptitude", icon: "https://img.icons8.com/fluency/256/brain.png", desc: "Quantitative, Reasoning, Verbal" },
  { id: "DSA", name: "Data Structures", icon: "https://img.icons8.com/fluency/256/tree-structure.png", desc: "Trees, Graphs, Arrays, Heaps" },
  { id: "Algorithms", name: "Algorithms", icon: "https://img.icons8.com/fluency/256/process.png", desc: "Sorting, Greedy, DP, Div-Conquer" },
  { id: "DBMS", name: "Database Systems", icon: "https://img.icons8.com/fluency/256/database.png", desc: "SQL, Normalization, ACID" },
  { id: "OS", name: "Operating Systems", icon: "https://img.icons8.com/fluency/256/workstation.png", desc: "Scheduling, Memory, Deadlocks" },
  { id: "CN", name: "Computer Networks", icon: "https://img.icons8.com/fluency/256/network.png", desc: "OSI, TCP/IP, Routing, Subnets" },
  { id: "TOC", name: "Theory of Computing", icon: "https://img.icons8.com/fluency/256/infinity.png", desc: "Automata, RegEx, Grammars" },
  { id: "Compiler", name: "Compiler Design", icon: "https://img.icons8.com/fluency/256/code.png", desc: "Parsing, Syntax, Optimization" },
  { id: "COA", name: "Comp Architecture", icon: "https://img.icons8.com/fluency/256/microchip.png", desc: "Cache, Pipelines, Addressing" }
];

export const gateBank = [
  // --- Aptitude ---
  { q: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?", options: ["3.6", "7.2", "8.4", "10"], ans: "7.2", sub: "Aptitude" },
  { q: "Find the odd man out: 3, 5, 11, 14, 17, 21", options: ["21", "17", "14", "3"], ans: "14", sub: "Aptitude" },
  { q: "What is the probability of getting a sum 9 from two throws of a dice?", options: ["1/6", "1/8", "1/9", "1/12"], ans: "1/9", sub: "Aptitude" },
  { q: "If A is brother of B, and B is brother of C, C is husband of D. How is A related to D?", options: ["Brother", "Brother-in-law", "Uncle", "Father-in-law"], ans: "Brother-in-law", sub: "Aptitude" },
  { q: "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:", options: ["15", "16", "18", "25"], ans: "16", sub: "Aptitude" },

  // --- DSA ---
  { q: "Which data structure is used for Breadth First Traversal of a graph?", options: ["Stack", "Queue", "Tree", "Array"], ans: "Queue", sub: "DSA" },
  { q: "Which of the following is NOT a property of a B-Tree?", options: ["All leaves are at same level", "Nodes are universally completely full", "It is perfectly balanced", "Keys in each node are sorted"], ans: "Nodes are universally completely full", sub: "DSA" },
  { q: "What is the worst-case time complexity of inserting a node in a Binary Search Tree (BST)?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", sub: "DSA" },
  { q: "A queue is implemented using two stacks. What is the worst-case time complexity of dequeue operation?", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], ans: "O(n)", sub: "DSA" },
  { q: "Which traversal of a BST outputs the elements in sorted order?", options: ["Pre-order", "In-order", "Post-order", "Level-order"], ans: "In-order", sub: "DSA" },

  // --- Algorithms ---
  { q: "What is the worst-case time complexity of QuickSort?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], ans: "O(n^2)", sub: "Algorithms" },
  { q: "Which algorithm finds the shortest path in a graph with negative weights?", options: ["Dijkstra", "Bellman-Ford", "Kruskal", "Prim"], ans: "Bellman-Ford", sub: "Algorithms" },
  { q: "Merge Sort follows which algorithmic paradigm?", options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"], ans: "Divide and Conquer", sub: "Algorithms" },
  { q: "Which of the following sorting algorithms is inherently stable?", options: ["Merge Sort", "Quick Sort", "Heap Sort", "Selection Sort"], ans: "Merge Sort", sub: "Algorithms" },
  { q: "In Dynamic Programming, what technique is used to store previously calculated results?", options: ["Hashing", "Memoization", "Greedy Choice", "Partitioning"], ans: "Memoization", sub: "Algorithms" },

  // --- DBMS ---
  { q: "Which of the following is not an ACID property?", options: ["Atomicity", "Consistency", "Isolation", "Data-Control"], ans: "Data-Control", sub: "DBMS" },
  { q: "A relational database schema is said to be in 3NF if it is in 2NF and:", options: ["Has no partial dependencies", "Has no transitive dependencies", "Has multi-valued dependencies", "Is in BCNF"], ans: "Has no transitive dependencies", sub: "DBMS" },
  { q: "Which SQL command is used to remove a table's data but keep its structure?", options: ["DROP", "DELETE", "TRUNCATE", "REMOVE"], ans: "TRUNCATE", sub: "DBMS" },
  { q: "What is a primary key?", options: ["A key that uniquely identifies each record", "A key that references another table", "A key that can be null", "A duplicate key"], ans: "A key that uniquely identifies each record", sub: "DBMS" },
  { q: "B+ trees are preferred to binary trees in databases because:", options: ["Disk capacities are larger", "Disk access is slower and block-based", "Disk access is random", "They require less memory"], ans: "Disk access is slower and block-based", sub: "DBMS" },

  // --- OS ---
  { q: "Which algorithm suffers from Belady's Anomaly?", options: ["LRU", "Optimal", "FIFO", "LFU"], ans: "FIFO", sub: "OS" },
  { q: "What is thrashing?", options: ["High CPU utilization", "High I/O waiting time due to excessive page faults", "Deadlock condition", "Disk failure"], ans: "High I/O waiting time due to excessive page faults", sub: "OS" },
  { q: "A binary semaphore is also known as:", options: ["Mutex", "Counting semaphore", "Monitor", "Condition variable"], ans: "Mutex", sub: "OS" },
  { q: "Which of these is a necessary condition for Deadlock?", options: ["Mutual Exclusion", "Hold and Wait", "Circular Wait", "All of the above"], ans: "All of the above", sub: "OS" },
  { q: "In which state does a process reside while waiting for I/O?", options: ["Ready", "Running", "Blocked/Waiting", "Terminated"], ans: "Blocked/Waiting", sub: "OS" },

  // --- CN ---
  { q: "Which layer of the OSI model is responsible for reliable delivery?", options: ["Network", "Transport", "Data Link", "Session"], ans: "Transport", sub: "CN" },
  { q: "What is the typical port number for HTTPS?", options: ["80", "21", "443", "25"], ans: "443", sub: "CN" },
  { q: "Which protocol maps IP addresses to MAC addresses?", options: ["DNS", "ARP", "DHCP", "ICMP"], ans: "ARP", sub: "CN" },
  { q: "What is the length of an IPv6 address?", options: ["32 bits", "64 bits", "128 bits", "256 bits"], ans: "128 bits", sub: "CN" },
  { q: "In CSMA/CD, what does CD stand for?", options: ["Carrier Detect", "Collision Detection", "Code Division", "Collision Domain"], ans: "Collision Detection", sub: "CN" },

  // --- TOC ---
  { q: "Which of the following machines recognizes Context-Free Languages?", options: ["Finite Automata", "Pushdown Automata", "Linear Bounded Automata", "Turing Machine"], ans: "Pushdown Automata", sub: "TOC" },
  { q: "The pumping lemma is used to prove that a language is:", options: ["Regular", "Not Regular", "Context-Free", "Decidable"], ans: "Not Regular", sub: "TOC" },
  { q: "Which grammar type is strictly the most expressive?", options: ["Type 0", "Type 1", "Type 2", "Type 3"], ans: "Type 0", sub: "TOC" },
  { q: "A regular expression (a|b)* represents:", options: ["All strings over {a,b}", "Only strings starting with a", "Only empty string", "Strings of alternating a and b"], ans: "All strings over {a,b}", sub: "TOC" },
  { q: "Halting problem of a Turing machine is:", options: ["Decidable", "Undecidable", "NP-Complete", "P-Space Complete"], ans: "Undecidable", sub: "TOC" },

  // --- Compiler ---
  { q: "Which phase of a compiler produces tokens?", options: ["Syntax Analysis", "Semantic Analysis", "Lexical Analysis", "Code Generation"], ans: "Lexical Analysis", sub: "Compiler" },
  { q: "Left recursion is a problem for which type of parsers?", options: ["Top-down parsers", "Bottom-up parsers", "LR parsers", "LALR parsers"], ans: "Top-down parsers", sub: "Compiler" },
  { q: "Which data structure is fundamentally used for Symbol Tables?", options: ["Stack", "Queue", "Hash Table", "Graph"], ans: "Hash Table", sub: "Compiler" },
  { q: "YACC is a tool used for generating:", options: ["Lexical analyzers", "Parsers", "Code generators", "Optimizers"], ans: "Parsers", sub: "Compiler" },
  { q: "Three-address code is an example of:", options: ["Source code", "Intermediate Representation", "Machine code", "Assembly code"], ans: "Intermediate Representation", sub: "Compiler" },

  // --- COA ---
  { q: "Which memory is strictly the fastest but smallest in a CPU hierarchy?", options: ["L1 Cache", "L2 Cache", "Registers", "Main Memory"], ans: "Registers", sub: "COA" },
  { q: "A pipeline hazard caused by branches is called:", options: ["Data Hazard", "Structural Hazard", "Control Hazard", "Timing Hazard"], ans: "Control Hazard", sub: "COA" },
  { q: "What does RISC stand for?", options: ["Reduced Instruction Set Computer", "Rapid Instruction Set Computer", "Runtime Instruction Setup", "Random Integer Sequence Computer"], ans: "Reduced Instruction Set Computer", sub: "COA" },
  { q: "In IEEE 754 single precision, how many bits are for the exponent?", options: ["8", "11", "23", "24"], ans: "8", sub: "COA" },
  { q: "Which addressing mode uses the value directly defined in the instruction?", options: ["Direct", "Indirect", "Immediate", "Indexed"], ans: "Immediate", sub: "COA" },

  // --- More Aptitude ---
  { q: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "150 metres", "100 metres"], ans: "150 metres", sub: "Aptitude" },
  { q: "The angle of elevation of a ladder leaning against a wall is 60° and the foot of the ladder is 4.6 m away from the wall. The length of the ladder is:", options: ["2.3 m", "4.6 m", "9.2 m", "10 m"], ans: "9.2 m", sub: "Aptitude" },
  // --- More DSA ---
  { q: "Which data structure is optimal for implementing a priority queue?", options: ["Array", "Linked List", "Heap", "Stack"], ans: "Heap", sub: "DSA" },
  { q: "What is the time complexity of searching an element in a balanced Binary Search Tree?", options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"], ans: "O(log n)", sub: "DSA" },
  // --- More Algorithms ---
  { q: "Which algorithmic paradigm does Floyd Warshall use?", options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"], ans: "Dynamic Programming", sub: "Algorithms" },
  { q: "In a graph representing tasks, which sorting algorithm is used to find a valid execution order?", options: ["Quick Sort", "Topological Sort", "Merge Sort", "Insertion Sort"], ans: "Topological Sort", sub: "Algorithms" },
  // --- More DBMS ---
  { q: "Which command is used to quickly rollback a transaction to a specific point?", options: ["COMMIT", "SAVEPOINT", "ROLLBACK", "REVOKE"], ans: "SAVEPOINT", sub: "DBMS" },
  { q: "In the E-R model, a weak entity is represented by:", options: ["Ellipse", "Rectangle", "Double Rectangle", "Diamond"], ans: "Double Rectangle", sub: "DBMS" },
  // --- More OS ---
  { q: "To protect a critical section in a multi-threaded application, you would use:", options: ["Semaphore", "Monitor", "Mutex lock", "All of the above"], ans: "All of the above", sub: "OS" },
  { q: "Which term refers to the delay when a magnetic disk positions the read-write head?", options: ["Rotational Latency", "Seek Time", "Transfer Time", "Access Time"], ans: "Seek Time", sub: "OS" },
  // --- More CN ---
  { q: "What is the primary function of the Network Layer in OSI?", options: ["Encryption", "Routing", "Framing", "Error Detection"], ans: "Routing", sub: "CN" },
  { q: "Which IP class does 192.168.1.1 belong to?", options: ["Class A", "Class B", "Class C", "Class D"], ans: "Class C", sub: "CN" },
  // --- More TOC ---
  { q: "Which class of languages is recognized by a Linear Bounded Automaton?", options: ["Type 0", "Type 1", "Type 2", "Type 3"], ans: "Type 1", sub: "TOC" },
  { q: "The intersection of a context-free language and a regular language is:", options: ["Regular", "Context-Free", "Context-Sensitive", "Recursively Enumerable"], ans: "Context-Free", sub: "TOC" },
  // --- More Compiler ---
  { q: "Which phase of parsing fixes the order of execution for operators?", options: ["Lexical analysis", "Syntax analysis", "Semantic analysis", "Code optimization"], ans: "Syntax analysis", sub: "Compiler" },
  { q: "An abstract syntax tree is primarily built during:", options: ["Lexical analysis", "Code generation", "Semantic analysis", "Syntax analysis"], ans: "Syntax analysis", sub: "Compiler" },
  // --- More COA ---
  { q: "The DMA controller transfers data between:", options: ["Cache and main memory", "Main memory and I/O device", "CPU and Register", "ALU and Control Unit"], ans: "Main memory and I/O device", sub: "COA" },
  { q: "Which addressing mode is most suitable for arrays?", options: ["Immediate", "Direct", "Indirect", "Indexed"], ans: "Indexed", sub: "COA" }
];

export const memoryPairs = [
  // --- Aptitude ---
  { term: "Speed", match: 1, sub: "Aptitude" }, { term: "Distance / Time", match: 1, sub: "Aptitude" },
  { term: "Probability", match: 2, sub: "Aptitude" }, { term: "Favorable / Total Events", match: 2, sub: "Aptitude" },
  { term: "Profit", match: 3, sub: "Aptitude" }, { term: "SP - CP", match: 3, sub: "Aptitude" },
  { term: "Simple Interest", match: 4, sub: "Aptitude" }, { term: "(P * R * T) / 100", match: 4, sub: "Aptitude" },
  // --- DSA ---
  { term: "Queue", match: 11, sub: "DSA" }, { term: "FIFO Structure", match: 11, sub: "DSA" },
  { term: "Stack", match: 12, sub: "DSA" }, { term: "LIFO Structure", match: 12, sub: "DSA" },
  { term: "O(1) Avg Time", match: 13, sub: "DSA" }, { term: "Hash Table Lookup", match: 13, sub: "DSA" },
  { term: "O(log n)", match: 14, sub: "DSA" }, { term: "Balanced BST Search", match: 14, sub: "DSA" },
  // --- ALGORITHMS ---
  { term: "O(n log n)", match: 21, sub: "Algorithms" }, { term: "Merge Sort Avg Time", match: 21, sub: "Algorithms" },
  { term: "O(V + E)", match: 22, sub: "Algorithms" }, { term: "BFS / DFS Complexity", match: 22, sub: "Algorithms" },
  { term: "Dijkstra", match: 23, sub: "Algorithms" }, { term: "Shortest Path", match: 23, sub: "Algorithms" },
  { term: "Kruskal's Algorithm", match: 24, sub: "Algorithms" }, { term: "Minimum Spanning Tree", match: 24, sub: "Algorithms" },
  // --- DBMS ---
  { term: "Atomicity", match: 31, sub: "DBMS" }, { term: "All or Nothing", match: 31, sub: "DBMS" },
  { term: "1NF", match: 32, sub: "DBMS" }, { term: "Atomic Values Only", match: 32, sub: "DBMS" },
  { term: "Foreign Key", match: 33, sub: "DBMS" }, { term: "Referential Integrity", match: 33, sub: "DBMS" },
  { term: "ACID", match: 34, sub: "DBMS" }, { term: "Transaction Properties", match: 34, sub: "DBMS" },
  // --- OS ---
  { term: "Mutex", match: 41, sub: "OS" }, { term: "Binary Semaphore", match: 41, sub: "OS" },
  { term: "Thrashing", match: 42, sub: "OS" }, { term: "Excessive Page Faults", match: 42, sub: "OS" },
  { term: "Deadlock", match: 43, sub: "OS" }, { term: "Circular Wait", match: 43, sub: "OS" },
  { term: "Virtual Memory", match: 44, sub: "OS" }, { term: "Illusion of large memory", match: 44, sub: "OS" },
  // --- CN ---
  { term: "OSI Model", match: 51, sub: "CN" }, { term: "7 Layers", match: 51, sub: "CN" },
  { term: "TCP", match: 52, sub: "CN" }, { term: "Connection-Oriented", match: 52, sub: "CN" },
  { term: "UDP", match: 53, sub: "CN" }, { term: "Connectionless", match: 53, sub: "CN" },
  { term: "MAC Address", match: 54, sub: "CN" }, { term: "Physical Address", match: 54, sub: "CN" },
  // --- TOC ---
  { term: "DFA", match: 61, sub: "TOC" }, { term: "Regular Languages", match: 61, sub: "TOC" },
  { term: "PDA", match: 62, sub: "TOC" }, { term: "Context-Free Languages", match: 62, sub: "TOC" },
  { term: "Turing Machine", match: 63, sub: "TOC" }, { term: "Recursively Enumerable", match: 63, sub: "TOC" },
  { term: "Pumping Lemma", match: 64, sub: "TOC" }, { term: "Proves non-regularity", match: 64, sub: "TOC" },
  // --- Compiler ---
  { term: "Lexical Analysis", match: 71, sub: "Compiler" }, { term: "Tokens", match: 71, sub: "Compiler" },
  { term: "Syntax Analysis", match: 72, sub: "Compiler" }, { term: "Parse Tree", match: 72, sub: "Compiler" },
  { term: "Semantic Analysis", match: 73, sub: "Compiler" }, { term: "Type Checking", match: 73, sub: "Compiler" },
  { term: "Symbol Table", match: 74, sub: "Compiler" }, { term: "Tracks Identifiers", match: 74, sub: "Compiler" },
  // --- COA ---
  { term: "Registers", match: 81, sub: "COA" }, { term: "Fastest Memory", match: 81, sub: "COA" },
  { term: "Control Hazard", match: 82, sub: "COA" }, { term: "Branching", match: 82, sub: "COA" },
  { term: "RISC", match: 83, sub: "COA" }, { term: "Simple Instructions", match: 83, sub: "COA" },
  { term: "Cache Miss", match: 84, sub: "COA" }, { term: "Fetch from RAM", match: 84, sub: "COA" },

  // --- More Pairs ---
  { term: "Volume of Cylinder", match: 101, sub: "Aptitude" }, { term: "π * r^2 * h", match: 101, sub: "Aptitude" },
  { term: "Adjacency List", match: 102, sub: "DSA" }, { term: "Sparse Graph Rep", match: 102, sub: "DSA" },
  { term: "Topological Sort", match: 103, sub: "Algorithms" }, { term: "DAG ordering", match: 103, sub: "Algorithms" },
  { term: "BCNF", match: 104, sub: "DBMS" }, { term: "Strictly stronger than 3NF", match: 104, sub: "DBMS" },
  { term: "TLB", match: 105, sub: "OS" }, { term: "Translation Lookaside Buffer", match: 105, sub: "OS" },
  { term: "VLAN", match: 106, sub: "CN" }, { term: "Virtual Local Area Network", match: 106, sub: "CN" },
  { term: "Turing Machine tape", match: 107, sub: "TOC" }, { term: "Infinite Memory", match: 107, sub: "TOC" },
  { term: "DAG", match: 108, sub: "Compiler" }, { term: "Code Optimization", match: 108, sub: "Compiler" },
  { term: "DMA", match: 109, sub: "COA" }, { term: "Direct Memory Access", match: 109, sub: "COA" }
];

export const logicPuzzles = [
  {
    id: "apt-percent", sub: "Aptitude", title: "Percentage Flow", prompt: "Arrange the steps to calculate final value.", xp: 150,
    blocks: [{id:"A", text:"Read val and %"}, {id:"B", text:"Convert % to decimal"}, {id:"C", text:"Multiply val by decimal"}, {id:"D", text:"Final output"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "dsa-stack", sub: "DSA", title: "Balanced Parentheses", prompt: "Build stack logic to check balanced brackets.", xp: 160,
    blocks: [{id:"A", text:"Scan string"}, {id:"B", text:"Push opening bracket"}, {id:"C", text:"Pop on closing bracket if matched"}, {id:"D", text:"Fail if empty or mismatch"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "algo-search", sub: "Algorithms", title: "Binary Search", prompt: "Arrange blocks to search sorted array.", xp: 160,
    blocks: [{id:"A", text:"Set low and high bounds"}, {id:"B", text:"Loop while low <= high"}, {id:"C", text:"Calculate mid"}, {id:"D", text:"Compare target to arr[mid]"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "dbms-query", sub: "DBMS", title: "SQL Query Execution", prompt: "Assemble execution order of a standard query.", xp: 160,
    blocks: [{id:"A", text:"FROM and JOIN"}, {id:"B", text:"WHERE clause"}, {id:"C", text:"GROUP BY"}, {id:"D", text:"HAVING"}, {id:"E", text:"SELECT clause"}],
    answer: ["A", "B", "C", "D", "E"]
  },
  {
    id: "os-rr", sub: "OS", title: "Round Robin Scheduler", prompt: "Assemble execution steps for CPU schedule.", xp: 150,
    blocks: [{id:"A", text:"Pick process from Ready Queue"}, {id:"B", text:"Execute for Time Quantum"}, {id:"C", text:"Check if finished"}, {id:"D", text:"Re-add to queue if not done"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "cn-tcp", sub: "CN", title: "TCP 3-Way Handshake", prompt: "Establish TCP connection between Client/Server.", xp: 140,
    blocks: [{id:"A", text:"Client sends SYN"}, {id:"B", text:"Server allocates buffer, sends SYN-ACK"}, {id:"C", text:"Client allocates buffer"}, {id:"D", text:"Client sends ACK"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "toc-pda", sub: "TOC", title: "PDA String Processing", prompt: "Arrange PDA logic for a^n b^n.", xp: 160,
    blocks: [{id:"A", text:"Start with empty stack"}, {id:"B", text:"Read 'a', push symbol"}, {id:"C", text:"Read 'b', pop symbol"}, {id:"D", text:"Accept if stack empty at string end"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "comp-flow", sub: "Compiler", title: "Compilation Pipeline", prompt: "Arrange the main compiler phases.", xp: 170,
    blocks: [{id:"A", text:"Lexical Analyzer"}, {id:"B", text:"Syntax Analyzer (Parser)"}, {id:"C", text:"Semantic Analysis"}, {id:"D", text:"Code Optimization"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "coa-fetch", sub: "COA", title: "Instruction Fetch Cycle", prompt: "Assemble basic fetch cycle.", xp: 150,
    blocks: [{id:"A", text:"Provide address from PC"}, {id:"B", text:"Issue Memory Read command"}, {id:"C", text:"Load into Instruction Register"}, {id:"D", text:"Increment PC"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "apt-train", sub: "Aptitude", title: "Train Crossing Pole", prompt: "Arrange logic to find train speed.", xp: 140,
    blocks: [{id:"A", text:"Read train length (L) and time (T)"}, {id:"B", text:"Calculate speed = L / T in m/s"}, {id:"C", text:"Multiply by 18/5 for km/hr"}, {id:"D", text:"Print Speed"}],
    answer: ["A", "B", "C", "D"]
  },
  {
    id: "dbms-trans", sub: "DBMS", title: "Transaction Commit", prompt: "Build the transaction flow.", xp: 150,
    blocks: [{id:"A", text:"BEGIN TRANSACTION"}, {id:"B", text:"Execute DML statements"}, {id:"C", text:"Check for constraint errors"}, {id:"D", text:"If error ROLLBACK, else COMMIT"}],
    answer: ["A", "B", "C", "D"]
  }
];

export const syntaxPuzzles = [
  {
    id: "apt-profit", sub: "Aptitude", title: "Profit Percentage Bug", prompt: "Click the faulty line.", xp: 120,
    lines: ["profit = SP - CP", "profitPercent = profit / SP * 100", "print profitPercent"], bugLine: 1, fix: "Must calculate on Cost Price."
  },
  {
    id: "dsa-pop", sub: "DSA", title: "Stack Underflow Bug", prompt: "Find unsafe stack op.", xp: 130,
    lines: ["item = stack.top.value", "stack.top = stack.top.next", "return item"], bugLine: 0, fix: "Check if stack empty first."
  },
  {
    id: "algo-loop", sub: "Algorithms", title: "Loop Boundary Trap", prompt: "Find array out of bounds bug.", xp: 130,
    lines: ["i = 0", "while i <= n:", "  process(array[i])"], bugLine: 1, fix: "Condition must be i < n."
  },
  {
    id: "dbms-sql", sub: "DBMS", title: "SQL Join Syntax", prompt: "Shoot the bug in query.", xp: 120,
    lines: ["SELECT name", "FROM employees e", "JOIN depts d", "WHERE e.dept_id = d.id"], bugLine: 3, fix: "JOIN requires ON clause."
  },
  {
    id: "os-mutex", sub: "OS", title: "Mutex Lock Leak", prompt: "Find bug.", xp: 140,
    lines: ["mutex.lock()", "if ERROR: return False", "mutex.unlock()", "return True"], bugLine: 1, fix: "Return without unlocking leaks mutex."
  },
  {
    id: "cn-mask", sub: "CN", title: "Subnet Mask Logic", prompt: "Identify bitwise flaw.", xp: 130,
    lines: ["netAdd = IP & MASK", "broadcast = netAdd | MASK"], bugLine: 1, fix: "Broadcast needs OR with INVERSE MASK."
  },
  {
    id: "toc-regex", sub: "TOC", title: "Regex Escaping", prompt: "Spot unescaped literal.", xp: 110,
    lines: ["regex = /^[a-z]+@[a-z]+.[a-z]+$/", "return regex.test(str)"], bugLine: 0, fix: "Dot must be escaped."
  },
  {
    id: "comp-lex", sub: "Compiler", title: "Lexer Infinite Loop", prompt: "Find hang bug.", xp: 150,
    lines: ["while (pos < len) {", "  if (whitespace) continue;", "  pos += readToken()", "}"], bugLine: 1, fix: "Continue without incrementing pos loops forever."
  },
  {
    id: "coa-cache", sub: "COA", title: "EAT Logic", prompt: "Logical error in EAT.", xp: 140,
    lines: ["missRatio = 1 - hitRatio", "eat = hitRatio*cacheTime + missRatio*memTime"], bugLine: 1, fix: "Miss penalty is usually cache + mem time."
  },
  {
    id: "algo-memo", sub: "Algorithms", title: "Memoization Trap", prompt: "Find DP bug.", xp: 150,
    lines: ["function fib(n, memo):", "  if n <= 2 return 1", "  result = fib(n-1) + fib(n-2)", "  memo[n] = result", "  return result"], bugLine: 2, fix: "Must check if memo[n] exists BEFORE calculating result."
  },
  {
    id: "cn-ip", sub: "CN", title: "App Port Limit Check", prompt: "Find port bug.", xp: 120,
    lines: ["port = userInput", "if port < 0:", "  return error", "if port > 65536:", "  return error"], bugLine: 3, fix: "Max logical port is 65535, check should be port > 65535."
  }
];

export const archPuzzles = [
  {
    id: "apt-formulas", sub: "Aptitude", title: "Formula Circuit", prompt: "Match formula blocks.", xp: 150, leftTitle: "Calc", rightTitle: "Formula",
    left: [{id:"profit", text:"Profit %"}, {id:"si", text:"Simple Interest"}], right: [{id:"pform", text:"(SP-CP)/CP*100"}, {id:"sform", text:"P*R*T/100"}],
    answer: {"profit": "pform", "si": "sform"}
  },
  {
    id: "dsa-opmap", sub: "DSA", title: "Data Structure Operations", prompt: "Connect primary behavior.", xp: 160, leftTitle: "Struct", rightTitle: "Behavior",
    left: [{id:"stack", text:"Stack"}, {id:"queue", text:"Queue"}], right: [{id:"lifo", text:"LIFO"}, {id:"fifo", text:"FIFO"}],
    answer: {"stack": "lifo", "queue": "fifo"}
  },
  {
    id: "algo-complex", sub: "Algorithms", title: "Algorithm Complexity", prompt: "Connect Big-O.", xp: 160, leftTitle: "Algorithm", rightTitle: "Big-O",
    left: [{id:"bin", text:"Binary Search"}, {id:"merge", text:"Merge Sort"}], right: [{id:"logn", text:"O(log n)"}, {id:"nlogn", text:"O(n log n)"}],
    answer: {"bin": "logn", "merge": "nlogn"}
  },
  {
    id: "dbms-nf", sub: "DBMS", title: "Normal Forms Rules", prompt: "Match NF to rule.", xp: 150, leftTitle: "Form", rightTitle: "Rule",
    left: [{id:"1nf", text:"1NF"}, {id:"2nf", text:"2NF"}], right: [{id:"atomic", text:"Atomic Values"}, {id:"partial", text:"No Partial Dep"}],
    answer: {"1nf": "atomic", "2nf": "partial"}
  },
  {
    id: "os-mem", sub: "OS", title: "Memory Management", prompt: "Match concept to description.", xp: 150, leftTitle: "Concept", rightTitle: "Description",
    left: [{id:"paging", text:"Paging"}, {id:"vm", text:"Virtual Memory"}], right: [{id:"fix", text:"Fixed blocks"}, {id:"disk", text:"Disk as RAM"}],
    answer: {"paging": "fix", "vm": "disk"}
  },
  {
    id: "cn-osi", sub: "CN", title: "OSI Hardware Map", prompt: "Match Device to Layer.", xp: 150, leftTitle: "Device", rightTitle: "Layer",
    left: [{id:"switch", text:"Switch"}, {id:"router", text:"Router"}], right: [{id:"l2", text:"Layer 2"}, {id:"l3", text:"Layer 3"}],
    answer: {"switch": "l2", "router": "l3"}
  },
  {
    id: "toc-chom", sub: "TOC", title: "Chomsky Hierarchy", prompt: "Match Grammar to Automata.", xp: 150, leftTitle: "Grammar", rightTitle: "Automata",
    left: [{id:"reg", text:"Type 3 (Regular)"}, {id:"cf", text:"Type 2 (Context Free)"}], right: [{id:"fa", text:"Finite Automata"}, {id:"pda", text:"Pushdown Automata"}],
    answer: {"reg": "fa", "cf": "pda"}
  },
  {
    id: "comp-phase", sub: "Compiler", title: "Compiler Output Map", prompt: "Match Phase to Output.", xp: 150, leftTitle: "Phase", rightTitle: "Output",
    left: [{id:"lex", text:"Lexical Analysis"}, {id:"syn", text:"Syntax Analysis"}], right: [{id:"tok", text:"Token Stream"}, {id:"ast", text:"Parse Tree"}],
    answer: {"lex": "tok", "syn": "ast"}
  },
  {
    id: "coa-cache", sub: "COA", title: "Cache Mapping Techniques", prompt: "Match map to behavior.", xp: 150, leftTitle: "Mapping", rightTitle: "Behavior",
    left: [{id:"dir", text:"Direct Mapped"}, {id:"full", text:"Fully Associative"}], right: [{id:"one", text:"Exactly 1 specific block"}, {id:"any", text:"Any block"}],
    answer: {"dir": "one", "full": "any"}
  },
  {
    id: "ds-trees", sub: "DSA", title: "Tree Types", prompt: "Match Tree to property.", xp: 150, leftTitle: "Tree", rightTitle: "Property",
    left: [{id:"avl", text:"AVL Tree"}, {id:"bst", text:"Binary Search Tree"}], right: [{id:"bal", text:"Strict height balance"}, {id:"sort", text:"Left < Root < Right"}],
    answer: {"avl": "bal", "bst": "sort"}
  },
  {
    id: "os-sched", sub: "OS", title: "Scheduling Algos", prompt: "Match scheduler to behavior.", xp: 150, leftTitle: "Scheduler", rightTitle: "Behavior",
    left: [{id:"rr", text:"Round Robin"}, {id:"sjf", text:"SJF"}], right: [{id:"time", text:"Time Slices"}, {id:"short", text:"Minimum Wait Time"}],
    answer: {"rr": "time", "sjf": "short"}
  }
];
