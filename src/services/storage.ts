import { StudentUser, SavedMaterial, RecentActivityItem, Answer16Mark, Question2Mark, ImportantPointsData, SmartRevisionData, QuizData, QuestionBankAnalysisData, SyllabusData } from '../types';

const USER_KEY = 'studymate_user';
const MATERIALS_KEY = 'studymate_saved_materials';
const ACTIVITIES_KEY = 'studymate_activities';
const THEME_KEY = 'studymate_theme';

export const initialSampleUser: StudentUser = {
  id: 'student_101',
  name: 'Abilesh Kumar',
  email: 'abilesh8267@gmail.com',
  college: 'College of Engineering, Anna University',
  department: 'Computer Science and Engineering',
  year: '3rd Year',
  semester: 'Semester 5',
  targetGpa: '8.8 / 10',
  savedMaterialsCount: 6,
  studiedTopicsCount: 14,
  revisionCompletedCount: 9,
  quizTotalScore: 42,
  quizzesTaken: 8,
  bookmarkedQuestionIds: ['q_os_2m_1', 'q_dbms_2m_2']
};

export const sampleOS16MarkAnswer: Answer16Mark = {
  id: 'mat_os_16m_1',
  topic: 'Deadlock Characterization, Prevention, and Banker\'s Algorithm',
  question: 'What is Deadlock? Explain the four Coffman conditions for deadlock, prevention strategies, and describe the Banker\'s Algorithm for deadlock avoidance with state safety.',
  introduction: 'In modern multiprogramming operating systems, several processes compete for a finite set of non-preemptible system resources. When two or more processes are permanently blocked because each is holding resources while waiting for resources held by another process, a deadlock condition arises. Deadlocks severely degrade system throughput, responsiveness, and CPU utilization.',
  definition: 'A deadlock is a static situation where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process in the same set, with neither process able to proceed.',
  mainHeadings: [
    {
      heading: 'The 4 Necessary Coffman Conditions for Deadlock',
      explanation: 'All four conditions must hold simultaneously for a deadlock to happen. Eliminating even one condition prevents deadlocks.',
      keyPoints: [
        'Mutual Exclusion: At least one resource must be held in a non-shareable mode.',
        'Hold and Wait: A process holding at least one resource is actively waiting to acquire additional resources held by other processes.',
        'No Preemption: Resources cannot be forcibly taken; they can only be released voluntarily by the holding process upon completion.',
        'Circular Wait: A closed chain of processes exists {P0, P1, ..., Pn} such that P0 waits for resource held by P1, and Pn waits for resource held by P0.'
      ]
    },
    {
      heading: 'Deadlock Prevention Strategies',
      explanation: 'Prevention protocols constrain resource requests so that at least one of the four necessary Coffman conditions is structurally invalidated.',
      keyPoints: [
        'Invalidating Hold and Wait: Require process to request and be allocated all its resources before starting, or release current resources before requesting new ones.',
        'Invalidating No Preemption: If a process requests an unavailable resource, preempt its currently held resources.',
        'Invalidating Circular Wait: Impose a strict global numerical ordering on all resource types and require ascending acquisition.'
      ]
    },
    {
      heading: 'Deadlock Avoidance & Banker\'s Algorithm',
      explanation: 'Avoidance algorithms dynamically examine resource allocation state to ensure a circular-wait condition can never exist. The state is safe if there exists a Safe Sequence <P1, P2, ..., Pn> of process execution.',
      keyPoints: [
        'Data Matrices: Available[m], Max[n x m], Allocation[n x m], Need[n x m] = Max - Allocation.',
        'Safety Algorithm: Finds whether system is in safe state before granting resource requests.',
        'Resource-Request Algorithm: Determines whether a specific request can be safely granted immediately.'
      ]
    }
  ],
  detailedExplanation: 'The Banker\'s algorithm is an avoidance algorithm designed by Edsger Dijkstra. When a process requests resources, the OS evaluates whether granting the request keeps the system in a safe state. A system state is considered "safe" if the system can allocate resources to each process in some order without deadlocking. If not safe, the requesting process must wait, even if the resources are currently unallocated.',
  diagramDescription: 'Draw the standard Resource Allocation Graph (RAG) with cycle showing Circular Wait, followed by the Banker\'s Algorithm Matrix Architecture (Available, Max, Allocation, Need vectors).',
  diagramFlowchart: `+---------------+      Hold & Wait       +---------------+
|   Process 1   | =====================> |  Resource R1  |
+---------------+                        +---------------+
       ^                                         |
       | Held by                                 | Requesting
       |                                         v
+---------------+      Hold & Wait       +---------------+
|  Resource R2  | <===================== |   Process 2   |
+---------------+                        +---------------+
       ^                                         |
       +-----------------------------------------+
             [ CIRCULAR DEPENDENCY CYCLE DETECTED ]`,
  examples: [
    'Example 1: Single lane bridge where cars traveling in opposite directions meet in the middle; neither can proceed without reversing.',
    'Example 2: In a DBMS, Transaction T1 locks Row A and requests Row B, while Transaction T2 locks Row B and requests Row A simultaneously.'
  ],
  advantages: [
    'Guarantees that the operating system will never enter a deadlocked state.',
    'Provides higher resource utilization compared to conservative static prevention schemes.',
    'Maintains comprehensive tracking of resource commitments across concurrent threads.'
  ],
  disadvantages: [
    'Requires every process to declare its maximum resource requirement in advance, which is rarely realistic in dynamic systems.',
    'High algorithmic overhead: O(m x n^2) operations every time a resource request is processed.',
    'Fixed number of available processes and resources are assumed, whereas real systems allow hot-plugging.'
  ],
  conclusion: 'Deadlock management is fundamental to operating system design. While static prevention is conservative and detection-recovery carries high rollback costs, avoidance via Banker\'s Algorithm provides a rigorous mathematical safeguard for mission-critical systems with known resource bounds.',
  tanglishSummary: 'Deadlock na enna na: 2 processes onnukkonnu hold panni wait pannikitte irukkum, yaarum release panna maattanga. Coffman conditions 4 irukku (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait). Ithula edhavathu oru condition-a break pannita deadlock varaathu! Banker\'s Algorithm moolama safe sequence calculate panni deadlock avoid panrom.'
};

export const sampleOS2MarkQuestions: Question2Mark[] = [
  {
    id: 'q_os_2m_1',
    question: 'Define Deadlock in Operating Systems.',
    answer: 'A deadlock is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process in the same set, leading to a permanent stalemate.',
    keywords: ['set of processes', 'holding a resource', 'waiting indefinitely', 'stalemate'],
    example: 'Process P1 holds Printer and waits for Tape drive, while P2 holds Tape drive and waits for Printer.',
    tanglishExplanation: 'Deadlock na rendu processes oru resource-a pudichikittu mathavanga resource-kaga wait pannite irukkum, system freeze aagidum.'
  },
  {
    id: 'q_os_2m_2',
    question: 'List the four necessary Coffman conditions for a deadlock to occur.',
    answer: 'The four necessary conditions are: 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, and 4. Circular Wait. Deadlock can occur only if all four conditions hold simultaneously.',
    keywords: ['Mutual Exclusion', 'Hold and Wait', 'No Preemption', 'Circular Wait'],
    example: 'Mnemonic: ME-HD (Mutual Exclusion, Hold and wait, no preemption, Direct circular wait)',
    tanglishExplanation: 'Indha 4 conditions onna nadantha thaan deadlock varum: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.'
  },
  {
    id: 'q_os_2m_3',
    question: 'Differentiate between Deadlock Prevention and Deadlock Avoidance.',
    answer: 'Deadlock Prevention ensures at least one of the four Coffman conditions cannot hold by imposing static constraints. Deadlock Avoidance dynamically analyzes state transitions using advance resource information (like Banker\'s Algorithm) to never enter an unsafe state.',
    keywords: ['Prevention (static constraints)', 'Avoidance (dynamic state check)', 'Safe state'],
    example: 'Prevention: Preempt resources forcibly. Avoidance: Run Banker\'s safe sequence test.',
    tanglishExplanation: 'Prevention na munnaadiye rules pottu condition-a thadukkaradhu. Avoidance na run aagum bothu safe state pathu handle panrathu.'
  },
  {
    id: 'q_os_2m_4',
    question: 'What is a Safe State in Banker\'s Algorithm?',
    answer: 'A state is safe if the system can allocate resources to each process (up to its declared maximum) in some order and still avoid deadlock. Mathematically, there exists at least one Safe Sequence <P1, P2, ..., Pn>.',
    keywords: ['Safe Sequence', 'no deadlock', 'maximum resource allocation order'],
    example: 'If Available >= Need of P2, P2 runs to completion, releasing all its allocated resources to satisfy P1.',
    tanglishExplanation: 'Safe state na system la ella processes-um safe sequence la dead-lock illama complete aaga mudiyum-na state.'
  },
  {
    id: 'q_os_2m_5',
    question: 'What is the formula for the Need Matrix in Banker\'s Algorithm?',
    answer: 'The Need Matrix is calculated as: Need[i, j] = Max[i, j] - Allocation[i, j], where Max is the maximum demand of process i for resource j, and Allocation is what is currently assigned.',
    keywords: ['Need = Max - Allocation', 'remaining resources required'],
    example: 'If Max is [7, 5, 3] and Allocation is [0, 1, 0], Need is [7, 4, 3].',
    tanglishExplanation: 'Need Matrix = Max Demand minus Ippo irukkira Allocation. Process mudikka innum evvalavu theva nu kaattum.'
  }
];

export const sampleOSImportantPoints: ImportantPointsData = {
  topic: 'Operating Systems: Process Synchronization & Deadlocks',
  shortSummary: 'Process synchronization ensures orderly execution of cooperating processes to preserve data consistency. Deadlocks occur when resources are competed for under four strict conditions. Banker\'s algorithm guarantees safety by validating state transitions against maximum claimed demands.',
  keyConcepts: [
    'Race Condition: Situation where several processes access and manipulate shared data concurrently and the outcome depends on execution order.',
    'Critical Section: A segment of code in which the process accesses shared variables, files, or tables.',
    'Mutex & Semaphores: Synchronization tools (Counting & Binary) providing wait() / P() and signal() / V() atomic primitives.',
    'Resource Allocation Graph (RAG): Directed graph with Process nodes and Resource nodes used to detect cycles and deadlock.',
    'Banker\'s Algorithm: Avoidance algorithm checking available resources against process remaining needs to establish safe sequences.'
  ],
  definitions: [
    { term: 'Critical Section Problem', definition: 'To design a protocol satisfying Mutual Exclusion, Progress, and Bounded Waiting for concurrent processes.' },
    { term: 'Safe Sequence', definition: 'An ordering of processes <P1, P2, ... Pn> such that for each Pi, the resources that Pi can still request can be satisfied by currently available resources plus resources held by all Pj (j < i).' },
    { term: 'Starvation', definition: 'Indefinite delay where a process never gets CPU or resource access despite being ready.' }
  ],
  importantKeywords: [
    { keyword: 'Atomic Operation', significance: 'An operation that runs completely without interruption or context switch.' },
    { keyword: 'Coffman Conditions', significance: 'The 4 simultaneous rules governing deadlock creation.' },
    { keyword: 'Safe State vs Unsafe State', significance: 'An unsafe state is NOT deadlocked yet, but may transition into one under worst-case requests.' }
  ],
  formulas: [
    { name: 'Need Matrix Formula', formula: 'Need[i, j] = Max[i, j] - Allocation[i, j]', explanation: 'Determines pending resource requirements of process i for resource type j.' },
    { name: 'Safety Condition Test', formula: 'Finish[i] == false && Need_i <= Work', explanation: 'Condition to find if process i can finish with currently available work vector.' }
  ]
};

export const sampleOSSmartRevision: SmartRevisionData = {
  topic: 'Deadlocks & Process Synchronization',
  flashcards: [
    { id: 'fc_1', front: 'What are the 4 Coffman conditions for deadlock?', back: '1. Mutual Exclusion\n2. Hold & Wait\n3. No Preemption\n4. Circular Wait', mastered: true },
    { id: 'fc_2', front: 'What is the formula to calculate Need Matrix?', back: 'Need[i, j] = Max[i, j] - Allocation[i, j]', mastered: false },
    { id: 'fc_3', front: 'Is every Unsafe State a Deadlock?', back: 'NO. An unsafe state is not necessarily a deadlock, but every deadlocked state is an unsafe state. Unsafe means deadlock CAN happen under worst-case requests.', mastered: true },
    { id: 'fc_4', front: 'What three requirements solve the Critical Section Problem?', back: '1. Mutual Exclusion\n2. Progress\n3. Bounded Waiting', mastered: false },
    { id: 'fc_5', front: 'What is the time complexity of the Banker\'s Safety Algorithm?', back: 'O(m × n²), where m is resource types and n is number of processes.', mastered: false }
  ],
  mnemonics: [
    {
      concept: '4 Deadlock Conditions',
      acronym: 'ME-HD',
      phrase: 'Mutual Exclusion, Hold and wait, no preemption, Direct circular wait',
      explanation: 'Remember "MY HARD DISK" (M-H-D): Mutual exclusion, Hold & wait, Deadlock circular chain.'
    },
    {
      concept: 'Critical Section 3 Requirements',
      acronym: 'MPB',
      phrase: 'Mutual Exclusion, Progress, Bounded Waiting',
      explanation: 'Remember "Master Passing Book": M (Mutual exclusion), P (Progress), B (Bounded waiting).'
    },
    {
      concept: 'OSI 7 Layers (Bonus Network Mnemonic)',
      acronym: 'APSTNDP',
      phrase: 'All People Seem To Need Data Processing',
      explanation: 'Application, Presentation, Session, Transport, Network, Data Link, Physical layer.'
    }
  ],
  oneMinuteRevision: [
    'Critical section requires: Mutual Exclusion, Progress, Bounded Waiting.',
    'Deadlock requires ALL 4 Coffman conditions simultaneously.',
    'Cycle in RAG with single-instance resources = GUARANTEED DEADLOCK.',
    'Cycle in RAG with multi-instance resources = MAY OR MAY NOT BE DEADLOCK.',
    'Need Matrix = Max - Allocation.',
    'Banker\'s Safety check loops through Work = Work + Allocation.',
    'Prevention breaks 1 condition statically; Avoidance checks safe states dynamically.'
  ],
  glossary: [
    { term: 'Semaphore', meaning: 'Integer synchronization variable accessed only via atomic wait() / P() and signal() / V() operations.' },
    { term: 'Starvation', meaning: 'Livelock or indefinite postponement where a thread never receives requested resources.' },
    { term: 'Preemption', meaning: 'Temporarily interrupting an executing task to reclaim its allocated CPU or resource without its cooperation.' }
  ],
  formulaSheet: [
    { formula: 'Need = Max - Allocation', where: 'Max = Maximum demand, Allocation = current', unit: 'Matrix dimension n x m' },
    { formula: 'Work = Work + Allocation_i', where: 'Executed upon safe completion of process Pi', unit: 'Vector dimension 1 x m' },
    { formula: 'N ≤ K × (M - 1) + 1', where: 'Max processes N to guarantee no deadlock with M resources and peak demand K', unit: 'Integer threshold' }
  ]
};

export const sampleOSQuiz: QuizData = {
  quizTitle: 'Operating Systems: Deadlocks & Synchronization Master Quiz',
  questions: [
    {
      id: 1,
      question: 'Which of the following is NOT one of the four necessary conditions for deadlock?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Aging', 'Circular Wait'],
      correctIndex: 2,
      explanation: 'Aging is a technique to prevent starvation, not one of the four Coffman conditions (Mutual exclusion, hold & wait, no preemption, circular wait).'
    },
    {
      id: 2,
      question: 'If a Resource Allocation Graph (RAG) contains a cycle and all resources have only a single instance each, what does this imply?',
      options: ['System is in safe state', 'A deadlock definitely exists', 'Deadlock may or may not exist', 'Starvation is impossible'],
      correctIndex: 1,
      explanation: 'For single-instance resource systems, a cycle in the RAG is both a necessary and sufficient condition for deadlock.'
    },
    {
      id: 3,
      question: 'In the Banker\'s Algorithm, how is the Need matrix computed?',
      options: ['Need = Allocation - Max', 'Need = Max - Allocation', 'Need = Available + Allocation', 'Need = Max - Available'],
      correctIndex: 1,
      explanation: 'Need[i, j] = Max[i, j] - Allocation[i, j]. It computes how many more resources process i may request.'
    },
    {
      id: 4,
      question: 'Which algorithm dynamically avoids deadlock by keeping the system in a safe state?',
      options: ['Round Robin Algorithm', 'Dijkstra\'s Banker\'s Algorithm', 'Peterson\'s Algorithm', 'Lamport\'s Bakery Algorithm'],
      correctIndex: 1,
      explanation: 'Banker\'s Algorithm was created by Edsger Dijkstra to test for safety by simulating the allocation of predetermined maximum possible amounts.'
    },
    {
      id: 5,
      question: 'What are the three criteria that any solution to the Critical Section problem must satisfy?',
      options: ['Mutual Exclusion, Progress, Bounded Waiting', 'Deadlock, Preemption, Aging', 'Throughput, Latency, Turnaround', 'Safety, Liveness, Fairness'],
      correctIndex: 0,
      explanation: 'The three indispensable criteria are Mutual Exclusion (only one process inside), Progress (selection cannot be postponed), and Bounded Waiting (no starvation).'
    },
    {
      id: 6,
      question: 'What is the main drawback of Deadlock Prevention compared to Avoidance?',
      options: ['Prevention is mathematically NP-hard', 'Prevention severely restricts resource utilization and throughput', 'Prevention requires knowing future runtime traces', 'Prevention causes memory leaks'],
      correctIndex: 1,
      explanation: 'Deadlock prevention imposes severe static constraints (e.g., allocating all resources at start), which leads to very low device utilization and poor throughput.'
    }
  ]
};

export const sampleQuestionBankAnalysis: QuestionBankAnalysisData = {
  subject: 'CS8492 - Database Management Systems',
  analyzedQuestionsCount: 24,
  frequentlyRepeated: [
    {
      question: 'Explain 1NF, 2NF, 3NF and BCNF Normal Forms with suitable relational schema examples.',
      type: '16-mark',
      frequency: 5,
      yearsAppeared: ['Nov/Dec 2023', 'Apr/May 2023', 'Nov/Dec 2022', 'Apr/May 2021', 'Nov/Dec 2019'],
      importance: 'High Probability',
      tips: 'Compulsory question in Unit 3. Must write Lossless-Join Decomposition and Dependency Preservation properties to secure full 16 marks.'
    },
    {
      question: 'Define ACID Properties of a Database Transaction.',
      type: '2-mark',
      frequency: 6,
      yearsAppeared: ['Nov/Dec 2023', 'Apr/May 2023', 'Nov/Dec 2022', 'Nov/Dec 2021', 'Apr/May 2020', 'Nov/Dec 2018'],
      importance: 'High Probability',
      tips: 'Define Atomicity, Consistency, Isolation, and Durability with 1-line real bank transfer example.'
    },
    {
      question: 'Explain Two-Phase Locking (2PL) protocol and strict 2PL for serializability.',
      type: '16-mark',
      frequency: 4,
      yearsAppeared: ['Apr/May 2023', 'Nov/Dec 2022', 'Apr/May 2021', 'Nov/Dec 2020'],
      importance: 'High Probability',
      tips: 'Draw the growing phase and shrinking phase curve diagram.'
    },
    {
      question: 'Differentiate between Primary Key, Candidate Key, and Super Key.',
      type: '2-mark',
      frequency: 4,
      yearsAppeared: ['Apr/May 2023', 'Nov/Dec 2022', 'Nov/Dec 2021', 'Apr/May 2019'],
      importance: 'Frequent',
      tips: 'Use tabular comparison with Student(RollNo, RegNo, Email, Name) schema.'
    }
  ],
  unitWiseTrends: [
    { unit: 'Unit 1: Introduction to DBMS & ER Model', keyTopics: ['ER Diagram notation', '3-Schema Architecture', 'Data Independence'], weightage: '18% (~20 marks)' },
    { unit: 'Unit 2: Relational Model & SQL', keyTopics: ['Relational Algebra operators', 'Nested SQL Queries', 'Integrity Constraints'], weightage: '22% (~24 marks)' },
    { unit: 'Unit 3: Normalization', keyTopics: ['1NF, 2NF, 3NF, BCNF', 'Functional Dependencies', 'Multivalued Dependencies (4NF)'], weightage: '25% (~28 marks)' },
    { unit: 'Unit 4: Transaction & Concurrency Control', keyTopics: ['ACID Properties', 'Two-Phase Locking (2PL)', 'Timestamp ordering'], weightage: '20% (~22 marks)' },
    { unit: 'Unit 5: Indexing & Storage', keyTopics: ['B-Tree & B+ Tree indexing', 'RAID architectures', 'Query Optimization steps'], weightage: '15% (~16 marks)' }
  ],
  recommendations: [
    'Always start Unit 3 preparation with 3NF vs BCNF differences — asked in 80% of university papers.',
    'Draw clean block diagrams for 3-Schema Architecture and 2PL phases for immediate examiner impressions.',
    'Practice writing SQL queries with GROUP BY and HAVING clauses for part-B subquestions.'
  ]
};

export const sampleSyllabus: SyllabusData = {
  courseName: 'CS8491 - Computer Architecture',
  courseCode: 'CS8491',
  units: [
    {
      unitNumber: 1,
      title: 'Basic Structure of a Computer System',
      topics: ['Functional Units', 'Basic Operational Concepts', 'Bus Structures', 'Software Performance Measures', 'Memory Locations & Addresses', 'Addressing Modes'],
      key2MarkTopics: ['Define Clock Rate & CPI', 'What is Word Alignment?', 'List Addressing Modes with examples'],
      key16MarkTopics: ['Explain the 8 Addressing Modes with instructions and diagrams', 'Derive the Basic Performance Equation and discuss MIPS/MFLOPS']
    },
    {
      unitNumber: 2,
      title: 'Arithmetic Operations',
      topics: ['Addition and Subtraction of Signed Numbers', 'Design of Fast Adders (Carry Lookahead Adder)', 'Multiplication of Positive Numbers', 'Booth\'s Multiplication Algorithm', 'Restoring & Non-Restoring Division', 'Floating Point Representation (IEEE 754)'],
      key2MarkTopics: ['Booth\'s Recoding Rules', 'IEEE 754 Single Precision Format', 'What is Guard Bit?'],
      key16MarkTopics: ['Multiply (-7) x (+3) using Booth\'s Algorithm with step-by-step register tables', 'Design 4-bit Carry Lookahead Adder with logic gate schematics']
    },
    {
      unitNumber: 3,
      title: 'Processor and Control Unit',
      topics: ['Fundamental Concepts of Processing Unit', 'Execution of a Complete Instruction', 'Hardwired Control Design', 'Microprogrammed Control Design', 'Pipelining Basics', 'Pipeline Hazards (Structural, Data, Control)'],
      key2MarkTopics: ['Define Pipelining Hazard', 'Hardwired vs Microprogrammed Control', 'What is Branch Penalty?'],
      key16MarkTopics: ['Explain 5-Stage Instruction Pipeline and detailed resolution of Data Hazards with forwarding', 'Design Hardwired Control Unit with decoder and sequencing logic']
    },
    {
      unitNumber: 4,
      title: 'Memory System',
      topics: ['Memory Hierarchy', 'Semiconductor RAM & ROM memories', 'Cache Memory Mapping (Direct, Associative, Set-Associative)', 'Cache Misses (3 Cs)', 'Virtual Memory & Address Translation (TLB)', 'Secondary Storage & RAID levels'],
      key2MarkTopics: ['Define Hit Ratio', 'Spatial vs Temporal Locality', 'What is Dirty Bit?'],
      key16MarkTopics: ['Explain Cache Mapping Techniques with address format calculations', 'Virtual Memory Page Translation mechanism using TLB and Page Table']
    },
    {
      unitNumber: 5,
      title: 'I/O Organization & Parallel Processing',
      topics: ['Accessing I/O Devices', 'Interrupts and Interrupt Handling', 'Direct Memory Access (DMA)', 'Buses (PCI, SCSI, USB)', 'Flynn\'s Classification of Computers', 'Multicore Processors & Shared Memory Multiprocessors'],
      key2MarkTopics: ['Define Bus Arbitration', 'DMA Controller Functions', 'SIMD vs MIMD'],
      key16MarkTopics: ['Explain DMA Data Transfer with Controller block diagram and bus arbitration', 'Interrupt priority schemes: Daisy Chaining and Vectored Interrupts']
    }
  ]
};

export const sampleInitialMaterials: SavedMaterial[] = [
  {
    id: 'mat_os_16m_1',
    title: 'Deadlock Characterization, Prevention & Banker\'s Algorithm',
    subject: 'Operating Systems',
    unit: 'Unit 3: Deadlocks',
    type: '16-mark',
    data: sampleOS16MarkAnswer,
    createdAt: '2026-11-04T10:15:00.000Z',
    isBookmarked: true
  },
  {
    id: 'mat_os_2m_set',
    title: 'Top 5 2-Mark High Yield Questions on Deadlocks',
    subject: 'Operating Systems',
    unit: 'Unit 3: Deadlocks',
    type: '2-mark',
    data: sampleOS2MarkQuestions,
    createdAt: '2026-11-04T11:00:00.000Z',
    isBookmarked: true
  },
  {
    id: 'mat_os_pts',
    title: 'Important Exam Points: Synchronization & Deadlocks',
    subject: 'Operating Systems',
    unit: 'Unit 3: Deadlocks',
    type: 'important-points',
    data: sampleOSImportantPoints,
    createdAt: '2026-11-04T11:30:00.000Z',
    isBookmarked: false
  },
  {
    id: 'mat_os_rev',
    title: 'Flashcards & Mnemonics: Deadlock Essentials',
    subject: 'Operating Systems',
    unit: 'Unit 3: Deadlocks',
    type: 'revision',
    data: sampleOSSmartRevision,
    createdAt: '2026-11-04T12:00:00.000Z',
    isBookmarked: false
  },
  {
    id: 'mat_dbms_qb',
    title: 'Question Bank Frequency Analysis: DBMS 5-Year Papers',
    subject: 'Database Management Systems',
    unit: 'Full Syllabus',
    type: 'analysis',
    data: sampleQuestionBankAnalysis,
    createdAt: '2026-11-03T14:20:00.000Z',
    isBookmarked: true
  },
  {
    id: 'mat_ca_syll',
    title: 'CS8491 Computer Architecture Exam Roadmap',
    subject: 'Computer Architecture',
    unit: 'Units 1-5',
    type: 'syllabus',
    data: sampleSyllabus,
    createdAt: '2026-11-02T09:15:00.000Z',
    isBookmarked: false
  }
];

export const sampleRecentActivities: RecentActivityItem[] = [
  { id: 'act_1', action: 'Generated 16-Mark Answer', target: 'Deadlock Prevention & Banker\'s Algorithm', timestamp: '15 mins ago', type: 'generate' },
  { id: 'act_2', action: 'Completed Flashcard Deck', target: 'Operating Systems Mnemonics', timestamp: '1 hour ago', type: 'revise' },
  { id: 'act_3', action: 'Scored 6/6 in Quiz', target: 'Deadlocks & Process Synchronization', timestamp: '2 hours ago', type: 'quiz' },
  { id: 'act_4', action: 'Analyzed Question Bank', target: 'DBMS 5-Year University Papers', timestamp: 'Yesterday', type: 'upload' }
];

export const StorageService = {
  getUser: (): StudentUser => {
    try {
      const data = localStorage.getItem(USER_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Storage read failed:', e);
    }
    return initialSampleUser;
  },

  saveUser: (user: StudentUser): void => {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (e) {
      console.warn('Storage write failed:', e);
    }
  },

  getSavedMaterials: (): SavedMaterial[] => {
    try {
      const data = localStorage.getItem(MATERIALS_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Storage read failed:', e);
    }
    // Pre-populate with realistic study materials
    localStorage.setItem(MATERIALS_KEY, JSON.stringify(sampleInitialMaterials));
    return sampleInitialMaterials;
  },

  saveMaterial: (material: Omit<SavedMaterial, 'id' | 'createdAt'>): SavedMaterial => {
    const materials = StorageService.getSavedMaterials();
    const newMaterial: SavedMaterial = {
      ...material,
      id: 'mat_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    const updated = [newMaterial, ...materials];
    localStorage.setItem(MATERIALS_KEY, JSON.stringify(updated));

    // Update student stats
    const user = StorageService.getUser();
    user.savedMaterialsCount = updated.length;
    StorageService.saveUser(user);

    StorageService.addActivity({
      action: `Saved ${material.type.toUpperCase()}`,
      target: material.title,
      type: 'generate'
    });

    return newMaterial;
  },

  deleteMaterial: (id: string): void => {
    const materials = StorageService.getSavedMaterials();
    const updated = materials.filter(m => m.id !== id);
    localStorage.setItem(MATERIALS_KEY, JSON.stringify(updated));

    const user = StorageService.getUser();
    user.savedMaterialsCount = updated.length;
    StorageService.saveUser(user);
  },

  toggleBookmark: (id: string): boolean => {
    const materials = StorageService.getSavedMaterials();
    let newStatus = false;
    const updated = materials.map(m => {
      if (m.id === id) {
        newStatus = !m.isBookmarked;
        return { ...m, isBookmarked: newStatus };
      }
      return m;
    });
    localStorage.setItem(MATERIALS_KEY, JSON.stringify(updated));
    return newStatus;
  },

  getActivities: (): RecentActivityItem[] => {
    try {
      const data = localStorage.getItem(ACTIVITIES_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Storage read failed:', e);
    }
    return sampleRecentActivities;
  },

  addActivity: (act: { action: string; target: string; type: 'generate' | 'revise' | 'quiz' | 'upload' }): void => {
    const activities = StorageService.getActivities();
    const newAct: RecentActivityItem = {
      id: 'act_' + Date.now(),
      action: act.action,
      target: act.target,
      timestamp: 'Just now',
      type: act.type
    };
    const updated = [newAct, ...activities.slice(0, 15)];
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(updated));
  },

  getTheme: (): 'light' | 'dark' => {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch {}
    return 'light';
  },

  setTheme: (theme: 'light' | 'dark'): void => {
    try {
      localStorage.setItem(THEME_KEY, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {}
  }
};
