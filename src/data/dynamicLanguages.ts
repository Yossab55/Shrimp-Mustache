import { Course } from '../types/course';

export const dynamicLanguagesCourse: Course = {
  slug: 'dynamic-languages',
  code: 'CS403',
  title: {
    en: 'Dynamic Languages',
    ar: 'لغات البرمجة الديناميكية (Dynamic Languages)',
  },
  shortDescription: {
    en: 'Runtime systems, bytecode/PVM/JIT execution, dynamic typing & duck typing, metaclasses, Python core syntax, OOP, NumPy/Pandas & Final 25/26.',
    ar: 'أنظمة وقت التشغيل والـ PVM و JIT، الأنواع الديناميكية و Duck Typing، الـ Metaclasses، أساسيات بايثون، الـ OOP، تحليل البيانات بـ NumPy و Pandas، وفاينال ٢٥/٢٦.',
  },
  lecturer: {
    en: 'Dr. Samah Zakaria',
    ar: 'د. سماح زكريا',
  },
  lectureCount: 7,
  examCoverage: {
    en: 'Chapters 1–3 + Midterms 21–23 + OOP/Func/ML Sheets + Final 21–26',
    ar: 'الفصول ١–٣ + ميدترم ٢١–٢٣ + شيتات OOP والدوال وتحليل البيانات + فاينال ٢١–٢٦',
  },
  pageEstimate: {
    en: '~18 pages',
    ar: '~١٨ صفحة',
  },
  accentEmoji: '🐍',
  badges: [
    { en: '3 Core Chapters + 9 Diagrams', ar: '٣ فصول + ٩ رسومات توضيحية' },
    { en: 'Exam Traps & Final 25/26', ar: 'فخاخ الامتحانات + فاينال ٢٥/٢٦' },
  ],
  sections: [
    // =========================================================================
    // SECTION 1: CHAPTER 1
    // =========================================================================
    {
      id: 'dl-ch-1',
      numberLabel: { en: 'Chapter 1', ar: 'الفصل ١' },
      title: {
        en: 'Foundations of Dynamic Programming Languages',
        ar: 'أساسيات لغات البرمجة الديناميكية',
      },
      subtitle: {
        en: 'Language abstraction, static vs. dynamic trade-offs, 6 core runtime features, and modern workflows.',
        ar: 'مستويات التجريد، المقارنة بين اللغات الثابتة والديناميكية، الخصائص الست الأساسية، وتطبيقات الذكاء الاصطناعي.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: '1.1 Language as a Bridge & Abstraction Ladder',
            ar: '١.١ اللغة كجسر ومستويات التجريد (Abstraction Ladder)',
          },
        },
        {
          type: 'bullets',
          isExamQuestion: true,
          items: [
            {
              text: {
                en: '**Language as a Bridge** (Online Banking Example): Connects **Human Thinking** (Customers, Accounts, Transactions, Security rules) $\\rightarrow$ **Programming Language** (Classes, Objects, Functions, shaped by Type System & Execution Model) $\\rightarrow$ **Computer Hardware** (CPU instructions & memory operations).',
                ar: '**اللغة كجسر تواصل** (مثال النظام البنكي): تربط **تفكير الإنسان** (العملاء، الحسابات، المعاملات، قواعد الأمان) $\\rightarrow$ **لغة البرمجة** (Classes, Objects, Functions عبر نظام الأنواع ونموذج التنفيذ) $\\rightarrow$ **عتاد الحاسب** (تعليمات المعالج والذاكرة).',
              },
            },
            {
              text: {
                en: '**Dynamic Language Definition**: High-level languages where behaviors usually handled at compile time are performed at **runtime** — adding new code, extending objects/methods/definitions, and modifying the type system.',
                ar: '**تعريف اللغة الديناميكية**: لغات عالية المستوى تؤجل القرارات التي تتم عادة أثناء الترجمة إلى **وقت التشغيل (Runtime)** — مثل إضافة كود جديد، وتوسيع الكائنات والدوال، وتعديل نظام الأنواع.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 1 & Midterms',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dl_language_abstraction.png',
          alt: {
            en: 'Programming language abstraction ladder from Machine Code to Dynamic Languages',
            ar: 'سلم التجريد في لغات البرمجة من لغة الآلة إلى اللغات الديناميكية',
          },
          caption: {
            en: 'Ch 1 (p.4): Machine Language -> Assembly -> High-Level Static (C, Java) -> Dynamic Languages (Python, JS, Ruby).',
            ar: 'الفصل ١ (ص ٤): لغة الآلة -> التجميع -> لغات عالية المستوى ثابتة (C, Java) -> لغات ديناميكية (Python, JS, Ruby).',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Static vs. Dynamic Languages — When Are Decisions Made?',
            ar: 'اللغات الثابتة (Static) مقابل الديناميكية (Dynamic) — متى تُتخذ القرارات؟',
          },
          examTag: 'repeated',
          examSource: 'Ch 1 & Sheet 1',
          headers: [
            { en: 'Feature', ar: 'الخاصية' },
            { en: 'Static (C, C++, Java, Rust, Go)', ar: 'ثابتة (C, C++, Java, Rust, Go)' },
            { en: 'Dynamic (Python, JS, Ruby, PHP, Perl, Lisp, Smalltalk)', ar: 'ديناميكية (Python, JS, Ruby, PHP, Perl, Lisp, Smalltalk)' },
          ],
          rows: [
            [
              { en: 'Type Checking', ar: 'فحص الأنواع' },
              { en: 'Before execution (Compile time)', ar: 'قبل التنفيذ (وقت الترجمة)' },
              { en: 'During execution (**Runtime**)', ar: 'أثناء التنفيذ (**وقت التشغيل**)' },
            ],
            [
              { en: 'Flexibility', ar: 'المرونة' },
              { en: 'More restrictions', ar: 'قيود أكثر' },
              { en: 'High runtime flexibility', ar: 'مرونة عالية وقت التشغيل' },
            ],
            [
              { en: 'Error Detection', ar: 'اكتشاف الأخطاء' },
              { en: 'Earlier (before running)', ar: 'مبكر (قبل التشغيل)' },
              { en: 'May appear during runtime', ar: 'قد يظهر أثناء التنفيذ فقط' },
            ],
            [
              { en: 'Development Speed', ar: 'سرعة التطوير' },
              { en: 'Requires more upfront planning', ar: 'تتطلب تخطيطاً مسبقاً أكبر' },
              { en: 'Supports rapid experimentation', ar: 'تدعم التجربة السريعة والنماذج الأولية' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '1.2 Six Core Architectural Features',
            ar: '١.٢ الخصائص المعمارية الست الأساسية',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**1. Dynamic Typing**: Types belong to **objects** in memory, NOT to variable names (`x = 10` then `x = "Computer Science"`). Variables need no prior type declaration.',
                ar: '**١. الأنواع الديناميكية (Dynamic Typing)**: النوع ينتمي إلى **الكائن (Object)** في الذاكرة وليس لاسم المتغير (`x = 10` ثم `x = "Computer Science"`). ولا يلزم التصريح المسبق عن المتغيرات.',
              },
              examTag: 'repeated',
              examSource: 'Ch 1 p.6 & Mid',
            },
            {
              text: {
                en: '**2. Runtime Evaluation**: Code and external data structures (e.g., API/JSON) are inspected and executed dynamically at runtime using `eval()` and `exec()`.',
                ar: '**٢. التقييم وقت التشغيل (Runtime Evaluation)**: فحص وتنفيذ الكود والبيانات الخارجية (مثل JSON/API) أثناء التشغيل عبر `eval()` و `exec()`.',
              },
            },
            {
              text: {
                en: '**3. Dynamic Binding (Late Binding)**: In `shape.draw()`, the runtime checks the actual object type (`Circle`, `Rectangle`, `Triangle`) to choose the method — enabling extensibility without editing existing code.',
                ar: '**٣. الربط الديناميكي (Dynamic Binding)**: في `shape.draw()` يحدد وقت التشغيل نوع الكائن الفعلي (`Circle` أو `Rectangle` أو `Triangle`) لاختيار الدالة المناسبة.',
              },
            },
            {
              text: {
                en: '**4. Garbage Collection (GC)**: Automatic 4-step memory lifecycle (**1. Object created -> 2. Used -> 3. No more references -> 4. Collector removes it**), yielding fewer bugs, better productivity, and memory safety.',
                ar: '**٤. جامع القمامة (Garbage Collection)**: إدارة تلقائية للذاكرة في ٤ خطوات (**١. إنشاء الكائن -> ٢. استخدامه -> ٣. انعدام المراجع -> ٤. حذفه تلقائياً**)، مما يقلل الأخطاء ويرفع الإنتاجية.',
              },
              examTag: 'on-exam',
              examSource: 'Ch 1 p.10',
            },
            {
              text: {
                en: '**5. Reflection & Introspection**: Program inspects/modifies its own structure at runtime via `type()`, `isinstance()`, `hasattr()`, `getattr()`, `setattr()`, `dir()`.',
                ar: '**٥. الانعكاس والاستبطان (Reflection)**: قدرة البرنامج على فحص وتعديل بنيته أثناء التشغيل باستخدام `type()` و `isinstance()` و `hasattr()` و `getattr()` و `setattr()` و `dir()`.',
              },
            },
            {
              text: {
                en: '**6. High-Level Abstraction & Multi-Paradigm**: Hides CPU/memory details and supports **Procedural** (scripts), **OOP** (large systems), and **Functional** (data transformation) paradigms in Python.',
                ar: '**٦. التجريد العالي وتعدد الأنماط (Multi-Paradigm)**: إخفاء تفاصيل المعالج ودعم **البرمجة الإجرائية (Procedural)** و **الكائنية (OOP)** و **الوظيفية (Functional)** في بايثون.',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dl_dynamic_typing.png',
          alt: {
            en: 'Dynamic typing diagram showing x rebinding from integer 10 to string Computer Science',
            ar: 'مخطط الأنواع الديناميكية وتغير ارتباط المتغير x من رقم 10 إلى نص Computer Science',
          },
          caption: {
            en: 'Ch 1 (p.6): Variable x has no fixed type; runtime rebinds the reference between typed objects.',
            ar: 'الفصل ١ (ص ٦): المتغير x بلا نوع ثابت؛ وقت التشغيل يربط الاسم بالكائنات التي تحمل أنواعها.',
          },
        },
        {
          type: 'image',
          src: '/assets/dl_dynamic_binding.png',
          alt: {
            en: 'Dynamic binding runtime dispatch for shape.draw()',
            ar: 'مخطط الربط الديناميكي لتحديد دالة shape.draw() وقت التشغيل',
          },
          caption: {
            en: 'Ch 1 (p.8): Dynamic binding dispatches shape.draw() based on the real runtime object.',
            ar: 'الفصل ١ (ص ٨): الربط الديناميكي يختار التنفيذ الصحيح لـ shape.draw() حسب الكائن الفعلي.',
          },
        },
        {
          type: 'image',
          src: '/assets/dl_garbage_collection.png',
          alt: {
            en: '4-step Garbage Collection lifecycle',
            ar: 'دورة حياة جامع القمامة من ٤ خطوات',
          },
          caption: {
            en: 'Ch 1 (p.10): 4-step Garbage Collection lifecycle eliminates manual malloc/free leaks.',
            ar: 'الفصل ١ (ص ١٠): دورة حياة Garbage Collection من ٤ خطوات تمنع تسرب الذاكرة اليدوي.',
          },
        },
        {
          type: 'callout',
          variant: 'tip',
          title: {
            en: 'Language Specifics, ML Workflow & Future Trends',
            ar: 'خصائص اللغات وسير عمل الذكاء الاصطناعي والاتجاهات الحديثة',
          },
          body: {
            en: '**Python** prioritizes readability & productivity; **Ruby** focuses on expressive OOP & developer convenience; **JavaScript** powers browsers/servers with **event-based programming**.',
            ar: '**Python** تركز على سهولة القراءة والإنتاجية؛ **Ruby** على البرمجة الكائنية التعبيرية؛ و **JavaScript** تعتمد على **البرمجة المبنية على الأحداث (Event-based)** في المتصفح والخادم.',
          },
          items: [
            {
              en: '**ML Workflow**: Data collection $\\rightarrow$ Data processing $\\rightarrow$ Model experimentation $\\rightarrow$ Evaluation $\\rightarrow$ Application development.',
              ar: '**مسار تعلم الآلة (ML)**: جمع البيانات $\\rightarrow$ المعالجة $\\rightarrow$ تجربة النماذج $\\rightarrow$ التقييم $\\rightarrow$ بناء التطبيق.',
            },
            {
              en: '**Startup Loop**: "Test ideas first, optimize later" — build fast, validate quickly, tune hot parts only if needed.',
              ar: '**منهج الشركات الناشئة**: "اختبر الفكرة أولاً وحسّن الأداء لاحقاً" — تطوير سريع ثم تحسين الأجزاء الحرجة بعد التحقق.',
            },
            {
              en: '**Trends**: Optional type systems, AI integration, performance optimization, improved dev tools, cloud/automation.',
              ar: '**التوجهات الحديثة**: أنظمة الأنواع الاختيارية، التكامل مع الذكاء الاصطناعي، تحسين الأداء، وتطوير أدوات السحابة والأتمتة.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 2: CHAPTER 2
    // =========================================================================
    {
      id: 'dl-ch-2',
      numberLabel: { en: 'Chapter 2', ar: 'الفصل ٢' },
      title: {
        en: 'Runtime Systems & Program Execution',
        ar: 'أنظمة وقت التشغيل وتنفيذ البرامج',
      },
      subtitle: {
        en: 'Compilation vs. interpretation, 5-stage interpreter, PVM bytecode, JS engines, JIT, Stack/Heap, and the 5-layer stack.',
        ar: 'المترجم مقابل المفسر، مراحل المفسر الخمس، الـ PVM، محركات JS و JIT، الذاكرة Stack/Heap، والمكدس ذو ٥ طبقات.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: '2.1 Program Execution & Compiler vs. Interpreter Exam Traps',
            ar: '٢.١ مسار تنفيذ البرنامج وفخاخ المقارنة بين Compiler و Interpreter',
          },
        },
        {
          type: 'paragraph',
          text: {
            en: 'Even a single line like `print("Hello World")` goes through: **Source code $\\rightarrow$ Language processing system $\\rightarrow$ Runtime environment $\\rightarrow$ Computer execution $\\rightarrow$ Program output**.',
            ar: 'حتى سطر بسيط مثل `print("Hello World")` يمر بمسار كامل: **الكود المصدري $\\rightarrow$ نظام معالجة اللغة $\\rightarrow$ بيئة التشغيل $\\rightarrow$ التنفيذ على المعالج $\\rightarrow$ المخرجات**.',
          },
        },
        {
          type: 'callout',
          variant: 'repeated-exam',
          title: {
            en: 'Compiler vs. Interpreter True/False Traps',
            ar: 'فخاخ الصواب والخطأ المتكررة: المترجم والمفسر',
          },
          body: {
            en: 'These exact statements appear repeatedly across Midterms and Finals:',
            ar: 'هذه العبارات تتكرر حرفياً في امتحانات الميدترم والفاينال:',
          },
          examSource: 'Midterms & Finals',
          isExamQuestion: true,
          items: [
            {
              en: '"A compiler translates a program one statement at a time." $\\rightarrow$ **FALSE!** (An **interpreter** does statement-by-statement; a **compiler** translates the entire program before execution).',
              ar: '"يقوم المترجم (Compiler) بترجمة البرنامج جملة بجملة." $\\rightarrow$ **خطأ (False)!** (هذا عمل **Interpreter**، بينما المترجم يحول البرنامج بالكامل قبل التنفيذ).',
            },
            {
              en: '"A compiler takes a large amount of time to analyze the source code." $\\rightarrow$ **TRUE!** (Upfront lexical, syntax, semantic analysis & optimization).',
              ar: '"يستغرق المترجم وقتاً طويلاً لتحليل الكود المصدري." $\\rightarrow$ **صواب (True)!** (بسبب التحليل الشامل والتحسين المسبق).',
            },
            {
              en: '"Python is an interpreted and scripting language." $\\rightarrow$ **TRUE!**',
              ar: '"تُعد بايثون لغة مفسَّرة ولغة سكريبت (Interpreted & Scripting)." $\\rightarrow$ **صواب (True)!**',
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '2.2 5-Stage Interpreter Pipeline & Runtime Environment',
            ar: '٢.٢ مراحل المفسر الخمس ومسؤوليات بيئة التشغيل',
          },
        },
        {
          type: 'image',
          src: '/assets/dl_interpreter_arch.png',
          alt: {
            en: '5-stage Interpreter architecture pipeline',
            ar: 'مخطط مراحل المفسر الخمس',
          },
          caption: {
            en: 'Ch 2 (p.5): Source processing -> Lexical analysis (tokens) -> Parsing (grammar + AST) -> Intermediate representation -> Execution engine.',
            ar: 'الفصل ٢ (ص ٥): معالجة المصدر -> التحليل المعجمي (Tokens) -> التحليل النحوي (AST) -> التمثيل الوسيط -> محرك التنفيذ.',
          },
        },
        {
          type: 'bullets',
          title: {
            en: '5 Responsibilities of the Runtime Environment + `student = "Ahmed"` Trace',
            ar: 'المسؤوليات الخمس لبيئة التشغيل + تتبع `student = "Ahmed"`',
          },
          items: [
            {
              text: {
                en: '**5 Responsibilities**: (1) **Memory management** (allocate/release), (2) **Object management** (create/track), (3) **Type checking** (determine types at runtime), (4) **Function execution** (calls/returns), (5) **Error handling** (exceptions).',
                ar: '**المسؤوليات الخمس**: (١) **إدارة الذاكرة**، (٢) **إدارة الكائنات**، (٣) **فحص الأنواع وقت التشغيل**، (٤) **تنفيذ الدوال وإرجاعها**، (٥) **معالجة الأخطاء والاستثناءات**.',
              },
            },
            {
              text: {
                en: '**Trace of** `student = "Ahmed"` **(4 Steps)**: (1) Create string object `"Ahmed"` $\\rightarrow$ (2) Allocate heap memory $\\rightarrow$ (3) Store value $\\rightarrow$ (4) Link variable `student` to the object.',
                ar: '**تتبع** `student = "Ahmed"` **في ٤ خطوات**: (١) إنشاء كائن نصي `"Ahmed"` $\\rightarrow$ (٢) حجز مساحة بالذاكرة $\\rightarrow$ (٣) تخزين القيمة $\\rightarrow$ (٤) ربط المتغير `student` بالكائن.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '2.3 Bytecode, Python Virtual Machine (PVM) & Execution Lifecycle',
            ar: '٢.٣ الـ Bytecode وآلة بايثون الافتراضية (PVM) ودورة التنفيذ',
          },
        },
        {
          type: 'image',
          src: '/assets/dl_python_vm.png',
          alt: {
            en: 'Python Bytecode and PVM execution pipeline',
            ar: 'مخطط تحويل كود بايثون إلى Bytecode وتنفيذه داخل PVM',
          },
          caption: {
            en: 'Ch 2 (p.8): Python Source -> Python Compiler -> Bytecode (.pyc) -> PVM -> Result. VM benefits: Portability, Optimization, Security.',
            ar: 'الفصل ٢ (ص ٨): مصدر بايثون -> مترجم بايثون -> Bytecode -> آلة PVM -> النتيجة. فوائد الـ VM: قابلية النقل، التحسين، والأمان.',
          },
          examTag: 'on-exam',
          examSource: 'Ch 2 p.7–8',
        },
        {
          type: 'table',
          caption: {
            en: 'Compile-Time vs. Runtime Operations & 5-Stage Lifecycle',
            ar: 'العمليات وقت الترجمة مقابل وقت التشغيل ودورة الحياة ذات ٥ مراحل',
          },
          headers: [
            { en: 'Compile-Time Operations', ar: 'عمليات وقت الترجمة (Compile-Time)' },
            { en: 'Runtime Operations', ar: 'عمليات وقت التشغيل (Runtime)' },
          ],
          rows: [
            [
              { en: 'Syntax analysis, Static type checking, Optimization, Bytecode/Code generation, Validation', ar: 'التحليل النحوي، فحص الأنواع الثابت، التحسين، توليد الـ Bytecode، التحقق المبدئي' },
              { en: 'Object creation, Dynamic type checking, Memory allocation, Exception handling, Dynamic binding', ar: 'إنشاء الكائنات، فحص الأنواع الديناميكي، حجز الذاكرة، معالجة الاستثناءات، الربط الديناميكي' },
            ],
            [
              { en: '**5-Stage Lifecycle**: 1. Writing $\\rightarrow$ 2. Analysis $\\rightarrow$ 3. Translation (Bytecode)', ar: '**دورة التنفيذ (٥ مراحل)**: ١. الكتابة $\\rightarrow$ ٢. التحليل $\\rightarrow$ ٣. الترجمة إلى Bytecode' },
              { en: '4. Execution (objects, memory, types, calls, exceptions) $\\rightarrow$ 5. Cleanup (GC)', ar: '٤. التنفيذ (كائنات، ذاكرة، أنواع، استثناءات) $\\rightarrow$ ٥. التنظيف عبر Garbage Collection' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '2.4 JS Engines, JIT, Memory Regions, Optimization & System Stack',
            ar: '٢.٤ محركات JavaScript و JIT ومناطق الذاكرة ومكدس النظام',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**JavaScript Engine (5 Tasks)**: (1) Parse source code, (2) Create internal representations, (3) Optimize execution, (4) Manage memory, (5) Run instructions (browsers & Node.js).',
                ar: '**محرك JavaScript (٥ مهام)**: (١) تحليل الكود، (٢) بناء تمثيل داخلي، (٣) تحسين التنفيذ، (٤) إدارة الذاكرة، (٥) تشغيل التعليمات.',
              },
            },
            {
              text: {
                en: '**JIT Compilation**: Hybrid model converting frequently executed **"hot code"** into optimized native machine code at runtime using profiling data.',
                ar: '**الترجمة الفورية JIT**: تمزج التفسير بالترجمة؛ تحول **الكود المتكرر (Hot Code)** إلى كود آلة محسّن أثناء التشغيل.',
              },
              examTag: 'on-exam',
              examSource: 'Ch 2 p.12',
            },
            {
              text: {
                en: '**3 Memory Regions**: **Code Area** (program instructions), **Stack** (active call frames: parameters, locals, return address in LIFO), **Heap** (dynamic objects like `student = {"name": "Ali"}`).',
                ar: '**مناطق الذاكرة الثلاث**: **منطقة الكود (Code Area)** للتعليمات، **المكدس (Stack)** لإطارات استدعاء الدوال والمتغيرات المحلية، و **الكومة (Heap)** للكائنات الديناميكية مثل `{"name": "Ali"}`.',
              },
              examTag: 'repeated',
              examSource: 'Ch 2 p.16',
            },
            {
              text: {
                en: '**4 Optimization Techniques**: **JIT compilation**, **Caching** (reusing earlier results), **Profiling** (analyzing runtime behavior), and **Memory optimization**.',
                ar: '**تقنيات التحسين الأربع**: **JIT**، **التخزين المؤقت (Caching)**، **التحليل السلوكي (Profiling)**، و **تحسين الذاكرة**.',
              },
            },
            {
              text: {
                en: '**Runtime Errors**: `number = 10; result = number / 0` starts fine and fails only when division runs; handled cleanly with `try: ... except: ...`.',
                ar: '**أخطاء وقت التشغيل**: القسمة على صفر `10 / 0` لا تفشل إلا لحظة تنفيذ القسمة، وتُعالج عبر `try / except`.',
              },
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dl_system_layers.png',
          alt: {
            en: '5-layer system stack from Program to Hardware',
            ar: 'مكدس الطبقات الخمس من البرنامج عالي المستوى إلى العتاد',
          },
          caption: {
            en: 'Ch 2 (p.18): High-level program -> Language processor -> Runtime system -> Operating system -> Hardware.',
            ar: 'الفصل ٢ (ص ١٨): البرنامج -> معالج اللغة -> نظام التشغيل Runtime -> نظام التشغيل OS -> العتاد (Hardware).',
          },
        },
        {
          type: 'table',
          caption: {
            en: 'Choosing an Execution Model (Requirement -> Approach Matrix)',
            ar: 'مصفوفة اختيار نموذج التنفيذ حسب متطلبات المشروع',
          },
          headers: [
            { en: 'Requirement', ar: 'المتطلب' },
            { en: 'Preferred Approach', ar: 'النموذج المفضل' },
          ],
          rows: [
            [
              { en: 'Maximum hardware performance', ar: 'أقصى أداء للعتاد' },
              { en: 'Compiled languages (`C`, `C++`, `Rust`)', ar: 'لغات مترجمة (`C`, `C++`, `Rust`)' },
            ],
            [
              { en: 'Rapid application development', ar: 'تطوير سريع للتطبيقات' },
              { en: 'Dynamic languages (`Python`, `JS`, `Ruby`)', ar: 'لغات ديناميكية (`Python`, `JS`, `Ruby`)' },
            ],
            [
              { en: 'Cross-platform execution', ar: 'تشغيل عبر منصات متعددة' },
              { en: 'Virtual machine models (`JVM`, `PVM`)', ar: 'نماذج الآلات الافتراضية (`JVM`, `PVM`)' },
            ],
            [
              { en: 'Large flexible systems', ar: 'أنظمة كبيرة ومرنة' },
              { en: 'Runtime-supported languages', ar: 'لغات مدعومة ببيئة وقت تشغيل' },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 3: CHAPTER 3
    // =========================================================================
    {
      id: 'dl-ch-3',
      numberLabel: { en: 'Chapter 3', ar: 'الفصل ٣' },
      title: {
        en: 'Dynamic Type Systems, Scope, Polymorphism & Metaclasses',
        ar: 'أنظمة الأنواع الديناميكية، النطاق، تعدد الأشكال، والـ Metaclasses',
      },
      subtitle: {
        en: 'Evaluator vs. type checker, lexical vs. dynamic scope, duck typing, nominal vs. structural, MRO, and metaclasses.',
        ar: 'المقيِّم مقابل فاحص الأنواع، النطاق المعجمي والديناميكي، Duck Typing، التصنيف الاسمي والبنيوي، والـ Metaclasses.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 10,
      blocks: [
        {
          type: 'heading',
          level: 3,
          text: {
            en: '3.1 Types as Abstractions & Evaluator vs. Type Checker',
            ar: '٣.١ الأنواع كتجريد والمقيِّم (Evaluator) مقابل فاحص الأنواع (Type Checker)',
          },
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Types as Abstractions**: A type keeps only the **category** (`Number`, `String`, `Boolean`, `List`) and deliberately forgets concrete details (exact numbers, text, run history, internals).',
                ar: '**الأنواع كتجريد**: يحتفظ النوع بـ **الفئة (Category)** فقط ويتجاهل التفاصيل الدقيقة (القيم الفعلية أو النصوص أو سجل التشغيل).',
              },
            },
            {
              text: {
                en: '**Evaluator vs. Type Checker**: Evaluator asks "What value does `5 + 6` produce?" ($\\rightarrow 11$); Type Checker asks "Is it valid?" (`Number + Number -> Number`). For `"hello" + 5`, a static checker rejects before running, whereas a dynamic runtime fails only when executed.',
                ar: '**Evaluator مقابل Type Checker**: المقيِّم يسأل "ما القيمة الناتجة؟" (`5 + 6 -> 11`)، بينما فاحص الأنواع يسأل "هل العملية صالحة؟". في `"hello" + 5` يرفض الفاحص الثابت العملية مسبقاً، أما الديناميكي فيفشل عند التنفيذ.',
              },
            },
            {
              text: {
                en: '**Dynamic Typing $\\neq$ Typelessness**: Every runtime object in Python has a strict type (`int`, `str`); the variable name is simply a flexible reference.',
                ar: '**الأنواع الديناميكية لا تعني غياب الأنواع**: كل كائن له نوع صارم وقت التشغيل، واسم المتغير مجرد مرجع قابل لإعادة الربط.',
              },
            },
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '3.2 Environments, Lexical vs. Dynamic Scope & Strong/Weak Matrix',
            ar: '٣.٢ بيئات الأسماء والنطاق المعجمي مقابل الديناميكي',
          },
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'Environments & Lexical Scope Lookup (Ch 3 p.9–10)',
            ar: 'بيئات البحث عن الأسماء والنطاق المعجمي (الفصل ٣ ص ٩–١٠)',
          },
          examTag: 'on-exam',
          examSource: 'Ch 3',
          code: `# 1. Global + Local lookup in demo()
x = 100
def demo():
    y = 20
    return x + y    # 120 (y is local, x from global)

# 2. Lexical (Static) Scope: inner() resolves x from nearest enclosing outer()
x = 10
def outer():
    x = 20
    def inner():
        return x
    return inner()
print(outer())      # Output: 20 (Python follows LEGB: Local -> Enclosing -> Global -> Built-in)`,
        },
        {
          type: 'table',
          caption: {
            en: 'Lexical (Static) Scope vs. Dynamic Scope',
            ar: 'مقارنة النطاق المعجمي (Lexical) بالنطاق الديناميكي (Dynamic)',
          },
          examTag: 'repeated',
          examSource: 'Ch 3 p.11',
          headers: [
            { en: 'Criteria', ar: 'المعيار' },
            { en: 'Lexical Scope (Python, C, Java)', ar: 'النطاق المعجمي (Python, C, Java)' },
            { en: 'Dynamic Scope (Bash, early Lisp)', ar: 'النطاق الديناميكي (Bash, early Lisp)' },
          ],
          rows: [
            [
              { en: 'Decided by', ar: 'يُحدد بواسطة' },
              { en: 'Source code textual nesting', ar: 'تركيب وتداخل الكود المصدري' },
              { en: 'Active runtime call chain', ar: 'سلسلة استدعاء الدوال وقت التشغيل' },
            ],
            [
              { en: 'IDE / Tool Resolution', ar: 'قدرة الأدوات على التحليل' },
              { en: 'Usually resolvable statically', ar: 'يمكن حله بسهولة قبل التشغيل' },
              { en: 'Often hard to determine', ar: 'يصعب تتبعه قبل التشغيل' },
            ],
            [
              { en: 'Predictability & Refactoring', ar: 'التنبؤ وإعادة الهيكلة' },
              { en: 'High predictability, strong refactoring', ar: 'تنبؤ عالٍ وسهولة في الصيانة' },
              { en: 'Lower predictability, harder refactoring', ar: 'تنبؤ أقل وصعوبة في الصيانة' },
            ],
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'Strong vs. Weak & Static vs. Dynamic Typing Matrix',
            ar: 'مصفوفة التصنيف القوي/الضعيف والثابت/الديناميكي',
          },
          headers: [
            { en: 'Discipline', ar: 'الصرامة' },
            { en: 'Statically Typed', ar: 'مفحوص قبل التشغيل (Static)' },
            { en: 'Dynamically Typed', ar: 'مفحوص وقت التشغيل (Dynamic)' },
          ],
          rows: [
            [
              { en: '**Strongly Typed** (No silent coercion)', ar: '**قوي (Strong)** يمنع التحويل الضمني الخاطئ' },
              { en: 'Java, Rust, Haskell', ar: 'Java, Rust, Haskell' },
              { en: '**Python, Ruby** (`"5" + 2` $\\rightarrow$ `TypeError`)' , ar: '**Python, Ruby** (`"5" + 2` $\\rightarrow$ `TypeError`)' },
            ],
            [
              { en: '**Weakly Typed** (Implicit coercion)', ar: '**ضعيف (Weak)** يسمح بالتحويل الضمني' },
              { en: 'C, C++', ar: 'C, C++' },
              { en: '**JavaScript, PHP, Perl** (`"5" + 2` $\\rightarrow$ `"52"`)' , ar: '**JavaScript, PHP, Perl** (`"5" + 2` $\\rightarrow$ `"52"`)' },
            ],
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: '3.3 Polymorphism, Duck Typing, Nominal vs. Structural & Metaclasses',
            ar: '٣.٣ تعدد الأشكال و Duck Typing والـ Metaclasses',
          },
        },
        {
          type: 'image',
          src: '/assets/dl_nominal_structural.png',
          alt: {
            en: 'Nominal vs Structural and Duck Typing comparison',
            ar: 'مقارنة بين Nominal Typing و Structural / Duck Typing',
          },
          caption: {
            en: 'Ch 3 (p.21): Nominal asks "What are you called?" (Java inheritance); Structural/Duck asks "What can you do?" (Python behavior).',
            ar: 'الفصل ٣ (ص ٢١): النوع الاسمي (Nominal) يسأل "ما اسم فئتك؟"؛ والبنيوي (Structural/Duck) يسأل "ماذا تستطيع أن تفعل؟".',
          },
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'Dynamic Dispatch (`Dog`/`Cat`) & Duck Typing (`execute(device)`)',
            ar: 'الاستدعاء الديناميكي و Duck Typing (الفصل ٣ ص ١٥ و٢٢)',
          },
          examTag: 'on-exam',
          examSource: 'Ch 3 p.15 & 22',
          code: `# Dynamic Dispatch / Polymorphism
class Dog:
    def speak(self): return "Bark"
class Cat:
    def speak(self): return "Meow"
for animal in [Dog(), Cat()]:
    print(animal.speak())        # Object runtime type selects method

# Duck Typing: depends on behavior, NOT declared inheritance
class Printer:
    def process(self): return "Printing"
class Scanner:
    def process(self): return "Scanning"
def execute(device):
    print(device.process())      # Works for any object with .process()`,
        },
        {
          type: 'bullets',
          items: [
            {
              text: {
                en: '**Protocols vs. Interfaces & Type Inference**: Dynamic languages rely on **protocols** (e.g., file-like object has `read()` and `close()`). **Gradual Typing** annotations (`def add(x: int, y: int) -> int:`) help tools like `mypy`, but Python remains dynamic at runtime.',
                ar: '**البروتوكولات مقابل الواجهات واستنتاج الأنواع**: تعتمد بايثون على **البروتوكولات** (السلوك المطلوب). التلميحات الاختيارية (**Gradual Typing**) تساعد أدوات التحليل فقط ولا تجعل بايثون لغة ثابتة.',
              },
            },
            {
              text: {
                en: '**MRO (Method Resolution Order)**: Ordered search path (C3 Linearization, `ClassName.__mro__`) resolving multiple inheritance ambiguities.',
                ar: '**ترتيب البحث عن الدوال (MRO)**: مسار البحث المرتب لحل التعارضات في الوراثة المتعددة (`ClassName.__mro__`).',
              },
            },
            {
              text: {
                en: '**Everything is an Object & Metaclasses**: Numbers, strings, functions, classes, and modules are objects. 3-Level Chain: `Object s` (created by `Class Student`) $\\rightarrow$ `Class Student` (created by `Metaclass` / `type`) $\\rightarrow$ `Metaclass` (created by `Language Runtime`). `s.name = "Ali"` modifies objects dynamically at runtime.',
                ar: '**كل شيء كائن والـ Metaclasses**: الأرقام والنصوص والدوال والفئات كلها كائنات. سلسلة التجريد الثلاثية: **الكائن** `s` (من `Student`) $\\rightarrow$ **الفئة** `Student` (من `Metaclass`) $\\rightarrow$ **الـ** `Metaclass` (من بيئة التشغيل).',
              },
              examTag: 'on-exam',
              examSource: 'Ch 3 p.26–27',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/dl_metaclasses.png',
          alt: {
            en: 'Three-level chain: Object -> Class -> Metaclass',
            ar: 'السلسلة الثلاثية: الكائن -> الفئة -> Metaclass',
          },
          caption: {
            en: 'Ch 3 (p.26): Object s -> Class Student -> Metaclass -> Language Runtime.',
            ar: 'الفصل ٣ (ص ٢٦): الكائن s ينتمي إلى Student التي تُنشأ بواسطة Metaclass داخل بيئة التشغيل.',
          },
        },
        {
          type: 'math',
          caption: {
            en: 'Software Reliability Formula in Dynamic Systems (Ch 3 p.29)',
            ar: 'معادلة موثوقية البرمجيات في الأنظمة الديناميكية (الفصل ٣ ص ٢٩)',
          },
          isFormula: true,
          latex: String.raw`\text{Dynamic Flexibility} + \text{Static Analysis Tools} + \text{Testing} = \text{Reliable Software}`,
        },
      ],
    },

    // =========================================================================
    // SECTION 4: MIDTERM GOLDEN CORE
    // =========================================================================
    {
      id: 'dl-python-core',
      numberLabel: { en: 'Midterm Core', ar: 'لب الميدترم' },
      title: {
        en: 'Python Syntax, Identifiers, Data Structures & Control Flow',
        ar: 'قواعد بايثون، المعرّفات، هياكل البيانات، وحلقات التكرار',
      },
      subtitle: {
        en: 'Every recurring MCQ, output trace, and official answer-key trap from Midterms 21/22, 22/23 & Sheet 1.',
        ar: 'كل أسئلة الاختياري وتتبع المخرجات وفخاخ مفاتيح التصحيح من ميدترم ٢١/٢٢ و٢٢/٢٣ وشيت ١.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Identifiers, Comments, Docstrings & `pass`',
            ar: 'المعرّفات والتعليقات والـ Docstrings وكلمة `pass`',
          },
          isExamQuestion: true,
          items: [
            {
              text: {
                en: '**Identifiers**: **Unlimited length**; **case-sensitive** (`Age != age`). Letters, digits, `_` only; cannot start with a digit (`doit` valid, `do it` invalid, `a b c = 1000 2000 3000` invalid). Reserved keywords like `in` cannot be variables (`__init__` is valid!).',
                ar: '**المعرّفات (Identifiers)**: **طول غير محدود** و**حساسة لحالة الأحرف**. لا تبدأ برقم ولا تحتوي مسافات (`doit` صحيح، `do it` و `a b c = 1000 2000 3000` خطأ). الكلمات المحجوزة مثل `in` ممنوعة (بينما `__init__` مسموح).',
              },
              examTag: 'repeated',
              examSource: 'Midterms 21–23',
            },
            {
              text: {
                en: '**Comments & Docstrings**: `#` starts a comment; Python has **NO specific multiline comment syntax** (False if claimed). **Docstrings** are NOT ignored — they stay in memory and are accessed via `__doc__` or `help()`.',
                ar: '**التعليقات والـ Docstrings**: يبدأ التعليق بـ `#` و**لا يوجد صيغة مخصصة للتعليق متعدد الأسطر** (عبارة وجودها خطأ False). أما **Docstrings** فتُحفظ في الذاكرة وتُقرأ عبر `__doc__` أو `help()`.',
              },
              examTag: 'repeated',
              examSource: 'Sheet 1 & Mid',
            },
            {
              text: {
                en: '**Keyword Trap** (`pass`): `pass` signals that **no action is required** (null placeholder). Watch negated phrasing in Midterm 22/23 ("does NOT signal..." $\\rightarrow$ read carefully!).',
                ar: '**فخ كلمة** `pass`: تعني أن **لا إجراء مطلوب (No action is required)**. انتبه للنفي في صياغة ميدترم ٢٢/٢٣!',
              },
              examTag: 'trap',
              examSource: 'Mid 22/23',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'Python Data Structures & Exam Operations',
            ar: 'ملخص هياكل البيانات في بايثون وأشهر أسئلة الامتحان',
          },
          examTag: 'repeated',
          examSource: 'Midterms & Finals',
          headers: [
            { en: 'Type & Syntax', ar: 'النوع والصيغة' },
            { en: 'Mutable?', ar: 'قابل للتعديل؟' },
            { en: 'Ordered / Unique', ar: 'مرتب / فريد' },
            { en: 'Key Exam Operations', ar: 'أشهر العمليات بالامتحان' },
          ],
          rows: [
            [
              { en: '**List** `[1, 2]`', ar: '**قائمة List** `[1, 2]`' },
              { en: '**Yes**', ar: '**نعم**' },
              { en: 'Ordered / Duplicates OK', ar: 'مرتب / يسمح بالتكرار' },
              { en: '`remove()`, `l * 2`, `sum()`, `min()`, `max()`, `bikes[-1]` vs `bikes[:-1]`', ar: '`remove()`، `l * 2`، `sum()`، `min()`، `max()`، `bikes[-1]` مقابل `bikes[:-1]`' },
            ],
            [
              { en: '**Tuple** `(1, 2)`', ar: '**صف Tuple** `(1, 2)`' },
              { en: '**No** (Immutable)', ar: '**لا** (ثابت)' },
              { en: 'Ordered / Duplicates OK', ar: 'مرتب / يسمح بالتكرار' },
              { en: '`2 * (1, 2)` $\\rightarrow$ `(1, 2, 1, 2)`, slicing `t[1:3]`', ar: '`2 * (1, 2)` $\\rightarrow$ `(1, 2, 1, 2)`، والتقطيع `t[1:3]`' },
            ],
            [
              { en: '**Set** `{5, 6, 7}`', ar: '**مجموعة Set** `{5, 6, 7}`' },
              { en: '**Yes**', ar: '**نعم**' },
              { en: 'Unordered / **Unique only**', ar: 'غير مرتب / **فريد فقط**' },
              { en: '`{5, 6, 7}.add(5)` stays `{5, 6, 7}`; no indexing `s[0]`', ar: '`{5, 6, 7}.add(5)` تبقى `{5, 6, 7}`؛ بدون فهرسة' },
            ],
            [
              { en: '**Frozenset**', ar: '**Frozenset**' },
              { en: '**No** (Immutable)', ar: '**لا** (ثابت)' },
              { en: 'Unordered / **Unique only**', ar: 'غير مرتب / **فريد فقط**' },
              { en: 'Calling `.add()` raises `AttributeError`', ar: 'استدعاء `.add()` يرفع خطأ `AttributeError`' },
            ],
            [
              { en: '**Dict** `{"a": 1}`', ar: '**قاموس Dict** `{"a": 1}`' },
              { en: '**Yes**', ar: '**نعم**' },
              { en: 'Ordered (3.7+) / Unique keys', ar: 'مرتب (3.7+) / مفاتيح فريدة' },
              { en: '`for i in d:` yields **keys**; `del a` deletes dict', ar: '`for i in d:` يمر على **المفاتيح**؛ `del a` يحذفه' },
            ],
            [
              { en: '**String** `"abcd"`', ar: '**نص String** `"abcd"`' },
              { en: '**No** (Immutable)', ar: '**لا** (ثابت)' },
              { en: 'Ordered / Duplicates OK', ar: 'مرتب / يسمح بالتكرار' },
              { en: '`"cppbuzz chicago"[3:5]` $\\rightarrow$ `"bu"`, `"abcd"[2:]` $\\rightarrow$ `"cd"`, `"hello"[:2]` $\\rightarrow$ `"he"`, `.split()`', ar: '`"cppbuzz chicago"[3:5]` $\\rightarrow$ `"bu"`، `"abcd"[2:]` $\\rightarrow$ `"cd"`، `"hello"[:2]` $\\rightarrow$ `"he"`، و `.split()`' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'CRITICAL EXAM KEY TRAP: `list1.insert(2, 5)` vs. `list1.insert(3, 5)`',
            ar: 'فخ مفتاح التصحيح الحرج: `list1.insert(2, 5)` مقابل `list1.insert(3, 5)`',
          },
          body: {
            en: 'For the question "To insert 5 to the **third position** in list1": in real 0-based Python, the 3rd position is index `2` (`list1.insert(2, 5)`). **HOWEVER**, the official key in **Sheet 1, Midterm 21/22 & Final 22/23** marks `list1.insert(3, 5)`! Know Python’s true 0-based index AND be ready for this exact legacy key.',
            ar: 'في سؤال "لإضافة 5 في الموضع الثالث (third position) داخل `list1`": برمجياً في بايثون الفهرس الصحيح هو `2` (`list1.insert(2, 5)`). **ولكن** مفتاح التصحيح الرسمي في **شيت ١ وميدترم ٢١/٢٢ وفاينال ٢٢/٢٣** يختار `list1.insert(3, 5)`! احفظ القاعدتين معاً.',
          },
          examSource: 'Sheet 1, Mid 21/22 & Final 22/23',
          isExamQuestion: true,
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: 'High-Yield Slicing, Loops & Trace Outputs',
            ar: 'أمثلة التقطيع والحلقات المتكررة في الميدترم',
          },
          examTag: 'repeated',
          examSource: 'Midterms 21–23',
          isExamQuestion: true,
          code: `bikes = ['trek', 'redline', 'giant']
print(bikes[-1])                 # 'giant' (last item)
print(bikes[:-1])                # ['trek', 'redline'] (all except last)

print("cppbuzz chicago"[3:5])    # 'bu'
print("abcd"[2:])                # 'cd'
print("hello"[:2])               # 'he'

for i in range(5, 0, -2):
    print(i, end=" ")            # 5 3 1

for i in 'abcd':
    print(i.upper(), end=" ")    # A B C D

i = 1
while True:
    if i % 3 == 0: break
    print(i, end=" ")            # 1 2
    i += 1`,
        },
      ],
    },

    // =========================================================================
    // SECTION 5: FUNCTIONS, GLOBAL SCOPE, LAMBDA & OOP
    // =========================================================================
    {
      id: 'dl-funcs-oop',
      numberLabel: { en: 'Finals Core 1', ar: 'لب الفاينال ١' },
      title: {
        en: 'Functions, `global` Scope, Lambda & Object-Oriented Programming',
        ar: 'الدوال، نطاق `global`، دوال `lambda`، والبرمجة الكائنية OOP',
      },
      subtitle: {
        en: 'Function signatures, `*args`/`**kwargs`, recursion, `global` traps, `lambda`, `__init__`, inheritance, and relationship traps.',
        ar: 'توقيع الدوال، `*args`/`**kwargs`، الاستدعاء الذاتي، فخاخ `global` و `lambda`، والوراثة وفخاخ العلاقات.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 9,
      blocks: [
        {
          type: 'bullets',
          title: {
            en: 'Functions, Arguments, Recursion & `lambda`',
            ar: 'الدوال والمعاملات والاستدعاء الذاتي و `lambda`',
          },
          isExamQuestion: true,
          items: [
            {
              text: {
                en: '**Built-in vs. User-Defined**: Header starts with `def` (function **name + parameters**). A function with no `return` statement implicitly returns `None`.',
                ar: '**الدوال المدمجة مقابل المعرفة**: رأس الدالة يحتوي على **الاسم + المعاملات**. الدالة بدون `return` تُرجع `None` تلقائياً.',
              },
              examTag: 'repeated',
              examSource: 'SheetFunction',
            },
            {
              text: {
                en: '**Arguments**: Default args use `=` (`def f(x=1):`); `*args` collects positional args into a **tuple**; `**kwargs` collects keyword args into a **dictionary**. **Recursion** requires a **base case** to avoid `RecursionError`.',
                ar: '**المعاملات**: الافتراضية تستخدم `=`؛ و `*args` تجمع المعاملات الموضعية في **Tuple**؛ و `**kwargs` تجمع المعاملات المسماة في **Dictionary**. الاستدعاء الذاتي يحتاج **شرط توقف (Base Case)**.',
              },
            },
            {
              text: {
                en: '**Lambda Rules & Trap**: Inline anonymous function (`lambda args: expr`). **Does NOT contain** `return` (watch positive vs. negative phrasing in Finals!), is **NOT a statement**, and **cannot contain a block of statements**.',
                ar: '**قواعد وفخ** `lambda`: دالة مجهولة مختصرة (`lambda args: expr`). **لا تحتوي على** `return` (انتبه للإثبات والنفي في أسئلة الفاينال!)، وليست جملة برمجية، ولا تقبل كتلة أوامر متعددة الأسطر.',
              },
              examTag: 'trap',
              examSource: 'Finals & SheetFunction',
            },
          ],
        },
        {
          type: 'code',
          language: 'python',
          caption: {
            en: '`global` Scope Traps & `lambda` Exam Traces',
            ar: 'فخاخ نطاق `global` وتتبع أمثلة `lambda` في الامتحانات',
          },
          examTag: 'repeated',
          examSource: 'SheetFunction & Finals',
          isExamQuestion: true,
          code: `# 1. Local variable does NOT modify global x
x = 1
def cg():
    x = 2
cg()
print(x)                # Output: 1

# 2. Parameter + global with same name -> SyntaxError!
# def f1(x):
#     global x          # SyntaxError: name 'x' is parameter and global

# 3. Uncalled function + printing string "x"
def f1():
    global x
    x = 2
print("x")              # Output: x

# 4. f(p, q, r) with global s
p, q, r, s = 10, 20, 30, 40
def f(p, q, r):
    global s
    print(p, q, r, s)
f(10, 20, 30)           # Output: 10 20 30 40

# 5. Lambda exam traces
exp = lambda x: x ** 3
print(exp(2))           # Output: 8
lamb = lambda x: x ** 3
print(lamb(5))          # Output: 125`,
        },
        {
          type: 'heading',
          level: 3,
          text: {
            en: 'OOP in Python: Constructors, Inheritance & Encapsulation',
            ar: 'البرمجة الكائنية في بايثون: البناء، الوراثة، والتغليف',
          },
        },
        {
          type: 'bullets',
          isExamQuestion: true,
          items: [
            {
              text: {
                en: '**Constructor** `__init__()`: Automatically initializes new object instances; **must be public**. Base class constructor is invoked via `A.__init__(self)` or `super().__init__()`.',
                ar: '**المُنشئ** `__init__()`: يُستدعى تلقائياً عند إنشاء الكائن و**يجب أن يكون عاماً (Public)**. استدعاء مُنشئ الأب يتم بـ `A.__init__(self)` أو `super().__init__()`.',
              },
              examTag: 'repeated',
              examSource: 'SheetOOP & Final 25/26',
            },
            {
              text: {
                en: '**4 Inheritance Types**: **Single** `B(A)`, **Multiple** `C(A, B)`, **Multilevel** `A -> B -> C`, and **Hierarchical** `B(A)` & `C(A)`.',
                ar: '**أنواع الوراثة الأربعة**: **Single** و **Multiple** و **Multilevel** و **Hierarchical**.',
              },
            },
            {
              text: {
                en: '**Private Members & Overriding**: Private attributes (`__x`) are **NOT inherited / accessed directly** (name-mangled). Non-private parent methods can be **overridden** in child classes. Use `getattr()` / `setattr()` for dynamic attribute access.',
                ar: '**الأعضاء الخاصة (Private) وإعادة التعريف**: المتغيرات الخاصة (`__x`) لا تُورّث ولا يُصل لها مباشرة؛ بينما الدوال غير الخاصة يمكن **إعادة تعريفها (Overriding)** في الابن.',
              },
              examTag: 'on-exam',
              examSource: 'SheetOOP',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'CRITICAL EXAM KEY TRAP: `University & Professor` Relationship',
            ar: 'فخ مفتاح التصحيح الحرج: العلاقة بين `University` و `Professor`',
          },
          body: {
            en: '`Employee & Person` = **Inheritance** (IS-A); `House & Door` = **Composition** (PART-OF); `Course & Faculty` = **Association**. For `University & Professor`: technically in Software Engineering it is **Aggregation / Association** (professors exist independently), **HOWEVER** `SheetOOP` Q10 and Finals 21–22 / 22–23 official answer key marks `Composition`! Always keep this official-key discrepancy in mind.',
            ar: '`Employee & Person` = **Inheritance**؛ `House & Door` = **Composition**؛ `Course & Faculty` = **Association**. أما `University & Professor`: هندسياً هي **Aggregation / Association** لأن الأستاذ يوجد بشكل مستقل، **ولكن** مفتاح التصحيح الرسمي في `SheetOOP` سؤال ١٠ وفاينال ٢١/٢٢ و٢٢/٢٣ يختار `Composition`! انتبه لهذا الفخ جيداً.',
          },
          examSource: 'SheetOOP Q10 & Finals 21–23',
          isExamQuestion: true,
        },
      ],
    },

    // =========================================================================
    // SECTION 6: DATA ANALYSIS & VISUALIZATION
    // =========================================================================
    {
      id: 'dl-data-viz',
      numberLabel: { en: 'Finals Core 2', ar: 'لب الفاينال ٢' },
      title: {
        en: 'Data Analysis & Visualization (NumPy, Pandas, Matplotlib & Seaborn)',
        ar: 'تحليل البيانات والتمثيل المرئي (NumPy و Pandas و Matplotlib و Seaborn)',
      },
      subtitle: {
        en: 'Heavily tested in Final 2025–2026: NumPy slicing, Pandas Series vs. DataFrame, mutability, Seaborn, and Line Graphs.',
        ar: 'موضوعات ثقيلة في فاينال ٢٠٢٥–٢٠٢٦: تقطيع NumPy، مقارنة Series و DataFrame، مكتبة Seaborn، والـ Line Graph.',
      },
      sectionType: 'lecture',
      estimatedReadMinutes: 7,
      blocks: [
        {
          type: 'bullets',
          isExamQuestion: true,
          items: [
            {
              text: {
                en: '**NumPy** (`Numerical Python`): High-performance N-dimensional array (`ndarray`). Purpose of indexing: **to access array elements**. `array[:, 1]` selects all rows of column index `1` (2nd column); `array[1:4]` selects indices `1, 2, 3`.',
                ar: '**مكتبة NumPy** (`Numerical Python`): مصفوفات سريعة متعددة الأبعاد. هدف الفهرسة: **الوصول لعناصر المصفوفة**. التعبير `array[:, 1]` يختار العمود الثاني كاملاً، و `array[1:4]` يختار الفهارس `1, 2, 3`.',
              },
              examTag: 'repeated',
              examSource: 'ML Sheet & Finals',
            },
            {
              text: {
                en: '**Pandas Foundations**: Imported via `import pandas as pd`. Built on top of **NumPy** (library most similar to Pandas = **NumPy**). **Seaborn** is built on top of **Pandas & Matplotlib**.',
                ar: '**أساسيات Pandas**: تُستورد عبر `import pandas as pd`. أقرب مكتبة لها هي **NumPy**. ومكتبة **Seaborn** مبنية على **Pandas و Matplotlib**.',
              },
              examTag: 'repeated',
              examSource: 'Final 25/26',
            },
            {
              text: {
                en: '**Mutability & Traps** (`DataFrame`): Claiming "DataFrame can ONLY be created from NumPy arrays" is **FALSE!** (Also works with dicts of lists, lists of dicts, CSVs). `DataFrame` is **mutable**. New columns (`df["new"] = ...`) are added at the **Last / Right Side**. Column values can be replaced directly.',
                ar: '**فخاخ وقابلية تعديل** `DataFrame`: الادعاء بأن "DataFrame يُنشأ فقط من مصفوفات NumPy" **خطأ (False)!** (يُنشأ أيضاً من القواميس والقوائم). الـ `DataFrame` **قابل للتعديل (Mutable)**، وأي عمود جديد يُضاف في **الجهة اليمنى / الأخيرة**. ويمكن استبدال قيم العمود مباشرة.',
              },
              examTag: 'trap',
              examSource: 'ML Sheet & Final 25/26',
            },
            {
              text: {
                en: '**Visualization — Histogram vs. Line Graph**: **Histogram** shows frequency distribution across bins. **Line Graph** represents **data points connected by straight line segments** (Final 22/23 & 25/26!).',
                ar: '**التمثيل المرئي**: **Histogram** يعرض توزيع التكرارات على فترات؛ بينما **Line Graph** يربط **نقاط البيانات بقطع مستقيمة** (فاينال ٢٢/٢٣ و٢٥/٢٦!).',
              },
              examTag: 'repeated',
              examSource: 'Finals 22/23 & 25/26',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            en: 'Pandas `Series` vs. `DataFrame` (Final 2025–2026 Essay Q1)',
            ar: 'مقارنة `Series` و `DataFrame` في Pandas (سؤال مقالي فاينال ٢٠٢٥–٢٠٢٦)',
          },
          examTag: 'repeated',
          examSource: 'Final 25/26 Essay Q1',
          isExamQuestion: true,
          headers: [
            { en: 'Aspect', ar: 'وجه المقارنة' },
            { en: '`pd.Series`', ar: '`pd.Series`' },
            { en: '`pd.DataFrame`', ar: '`pd.DataFrame`' },
          ],
          rows: [
            [
              { en: 'Dimensions', ar: 'الأبعاد' },
              { en: '**1-Dimensional** labeled array', ar: 'مصفوفة **أحادية البُعد (1D)** مفهرسة' },
              { en: '**2-Dimensional** labeled table (rows & columns)', ar: 'جدول **ثنائي الأبعاد (2D)** بصفوف وأعمدة' },
            ],
            [
              { en: 'Data Types', ar: 'أنواع البيانات' },
              { en: 'Single column / single data type', ar: 'عمود واحد / نوع بيانات موحد' },
              { en: 'Heterogeneous columns (different types per column)', ar: 'أعمدة متعددة بأنواع بيانات مختلفة' },
            ],
            [
              { en: 'Analogy', ar: 'التشبيه' },
              { en: 'A single column in Excel', ar: 'عمود واحد في Excel' },
              { en: 'Full spreadsheet or SQL table', ar: 'جدول Excel أو SQL كامل' },
            ],
          ],
        },
      ],
    },

    // =========================================================================
    // SECTION 7: FINAL 2025-2026 ESSAY & SCAN CORRECTIONS
    // =========================================================================
    {
      id: 'dl-final-25-26',
      numberLabel: { en: 'Final 25/26 & Key', ar: 'فاينال ٢٥/٢٦ والمراجعة' },
      title: {
        en: 'Final 2025–2026 Essay Solutions & Scan Corrections',
        ar: 'حلول مقالي فاينال ٢٠٢٥–٢٠٢٦ وتصحيح الأخطاء الشائعة',
      },
      subtitle: {
        en: 'Complete model answers for Final 2025–2026 essay questions plus a checklist of common scan mistakes.',
        ar: 'الإجابات النموذجية لأسئلة المقال في فاينال ٢٠٢٥–٢٠٢٦ وقائمة بأشهر أخطاء الحل الشائعة.',
      },
      sectionType: 'worked-problems',
      estimatedReadMinutes: 6,
      blocks: [
        {
          type: 'callout',
          variant: 'on-exam',
          title: {
            en: 'Final 2025–2026 Essay Questions (Q1, Q2, Q3)',
            ar: 'أسئلة المقال في فاينال ٢٠٢٥–٢٠٢٦ (س١، س٢، س٣)',
          },
          body: {
            en: 'Three guaranteed-style essay answers from `DL Final 2025-2026.pdf`:',
            ar: 'الإجابات النموذجية للأسئلة المقالية الثلاثة في امتحان فاينال ٢٠٢٥–٢٠٢٦:',
          },
          examSource: 'DL Final 2025-2026',
          isExamQuestion: true,
          items: [
            {
              en: '**Essay Q1** (`Series` vs. `DataFrame`): `Series` is a 1D labeled array (single column); `DataFrame` is a 2D mutable labeled table with row/column indices and potentially different column types.',
              ar: '**س١** (`Series` مقابل `DataFrame`): الـ `Series` مصفوفة أحادية البُعد مفهرسة (عمود واحد)؛ والـ `DataFrame` جدول ثنائي الأبعاد قابل للتعديل بصفوف وأعمدة متنوعة.',
            },
            {
              en: '**Essay Q2** (`__init__()` Method): Special constructor/initializer method in Python OOP, called automatically upon object creation to set instance attributes (`self.attr = val`). Must be **public** and takes `self` as its first parameter.',
              ar: '**س٢** (دالة `__init__()`): مُنشئ الكائنات في بايثون، يُستدعى تلقائياً عند إنشاء الكائن لتهيئة خصائصه (`self.attr = val`). يجب أن يكون **Public** ويستقبل `self` كأول معامل.',
            },
            {
              en: '**Essay Q3** (`lambda` + Example): Small anonymous inline function using `lambda args: expr`; evaluates one expression and returns its result without `return` or multi-line blocks (e.g., `cube = lambda x: x ** 3` $\\rightarrow$ `cube(2) = 8`).',
              ar: '**س٣** (دالة `lambda` مع مثال): دالة مجهولة مختصرة بصيغة `lambda args: expr`؛ تقيم تعبيراً واحداً وتُرجعه دون كلمة `return` (مثال: `cube = lambda x: x ** 3` $\\rightarrow$ `cube(2) = 8`).',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-trap',
          title: {
            en: 'Common Scan Mistakes Flagged — Do Not Lose These Marks!',
            ar: 'تنبيه أخطاء شائعة في أوراق المراجعة — لا تضيع هذه الدرجات!',
          },
          body: {
            en: 'Double-check these exact 5 items before circling your bubble sheet:',
            ar: 'راجع هذه النقاط الخمس قبل التظليل في البابل شيت:',
          },
          examSource: 'Final 25/26 Scan Audit',
          isExamQuestion: true,
          items: [
            {
              en: '**Python is interpreted** $\\rightarrow$ **TRUE** (do not mark False!).',
              ar: '**بايثون لغة مفسَّرة (Interpreted)** $\\rightarrow$ **صواب (True)**!',
            },
            {
              en: '`t = (1, 2); 2 * t` $\\rightarrow$ `(1, 2, 1, 2)` (repetition, NOT `(2, 4)`!).',
              ar: '`t = (1, 2); 2 * t` $\\rightarrow$ الناتج `(1, 2, 1, 2)` (تكرار وليس ضرباً حسابياً!).',
            },
            {
              en: '**Visualization built on Pandas & Matplotlib** $\\rightarrow$ `Seaborn`.',
              ar: '**مكتبة التمثيل المرئي المبنية على Pandas و Matplotlib** $\\rightarrow$ `Seaborn`.',
            },
            {
              en: '**Object vs. Class**: Class is the blueprint; **Object** is the concrete runtime instance with identity, state, and behavior.',
              ar: '**الكائن مقابل الفئة**: الـ **Class** هو القالب، والـ **Object** هو النسخة الفعلية وقت التشغيل.',
            },
            {
              en: '`f(p, q, r)` with `global s` $\\rightarrow$ prints `10 20 30 40` (verify global lookup carefully).',
              ar: '`f(p, q, r)` مع `global s` $\\rightarrow$ يطبع `10 20 30 40`.',
            },
          ],
        },
      ],
    },
  ],
};
